// THE BROWSER PLAYTEST — the game as a SCREEN, not as a sandbox.  node tests/browse.js
//
// Every other instrument in this folder boots the game inside a vm with a Proxy
// standing in for the DOM, which is exactly why none of them can see the thing
// Sean sees first: a control row running off the right edge of his phone, a
// card whose text is clipped, a console red with an error nobody reads. This one
// opens the real page in a real (headless) Chromium at phone width and at
// desktop width and plays the first few minutes a new captain plays — the title,
// the Standing Orders, LOOK, PING, the chart, every panel, a dive — and after
// every step it takes a screenshot, measures the layout, and reads the log.
//
// Usage:
//   node tests/browse.js                              phone + desktop, seed 20261026
//   node tests/browse.js --devices phone,landscape,desktop
//   node tests/browse.js --devices small                 360x640, the short phone (D12 item 3)
//   node tests/browse.js --devices sideways              869x285, Sean's phone on its side in a browser tab
//   node tests/browse.js --seed 7 --out tests/out --quick
//
// It writes tests/out/browse.json (everything), tests/out/browse.md (the summary
// a reader wants, also printed), and tests/out/<device>/NN-<step>.png.
//
// Exit codes: 0 ran; 2 the game did not boot (that IS a finding, read the
// report); 3 SKIPPED because Playwright or its Chromium is not installed — run
// `npm install` and then `npx playwright install chromium`. A skip is printed
// loudly. A skip is never a pass.
//
// WHAT IT IS NOT. It is not a bot and it is not a judge. It does not sail
// anywhere (playtest.js does that, ten thousand times faster) and it does not
// know good from bad. It MEASURES: a control past the viewport edge is a number,
// a console error is a line, a tip's text is a string. Reading the measurements
// is the job of whoever runs it — see .claude/skills/fathom-playtest/SKILL.md.
//
// REPRODUCIBLE BY DEFAULT. `restart()` draws the world seed from Date.now(), so
// two runs would show two oceans and no screenshot could be compared with
// yesterday's. The run therefore taps Dive the way a player does, then re-rolls
// the sea under a pinned clock so the seed is the one asked for. `--seed random`
// gives you a different ocean each run, if that is what you want.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SKIP = Symbol('skip');

// ---- arguments ---------------------------------------------------------------
const argv = process.argv.slice(2);
const opt = (name, dflt) => { const i = argv.indexOf('--' + name); return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : dflt; };
const flag = (name) => argv.includes('--' + name);
const DEVICE_NAMES = opt('devices', 'phone,desktop').split(',').map(s => s.trim()).filter(Boolean);
const SEED_ARG = opt('seed', '20261026');
const SEED = SEED_ARG === 'random' ? null : (parseInt(SEED_ARG, 10) >>> 0);
const OUT = path.resolve(ROOT, opt('out', 'tests/out'));
const QUICK = flag('quick');

const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36';
const DEVICES = {
  // 375×812 is the width PLAYTEST_FINDINGS.md measured the control row at, and
  // the one Sean's remarks keep coming from. Scale 2 keeps a screenshot readable
  // without making it a megabyte.
  phone:     { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: ANDROID_UA },
  landscape: { viewport: { width: 812, height: 375 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: ANDROID_UA },
  desktop:   { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
  // D12 item 3 (M8): a short, narrow phone. 360x640 is the common small Android;
  // the chrome around the map takes a bigger share of it than at 812.
  small:     { viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: ANDROID_UA },
  // SEAN'S OWN PHONE ON ITS SIDE (measured from his screenshot, 2026-12-01): the game
  // opens in a Chrome tab whose toolbar takes height, so landscape is 869x285, far
  // shorter than the 812x375 above. The Constitution (II.A) is judged on his screen.
  sideways:  { viewport: { width: 869, height: 285 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: ANDROID_UA },
};
for (const d of DEVICE_NAMES) if (!DEVICES[d]) { console.error('unknown device ' + d + '; have ' + Object.keys(DEVICES).join(', ')); process.exit(1); }

function skip(why) { console.log('BROWSE SKIPPED: ' + why); process.exit(3); }
let pw;
try { pw = require('playwright'); }
catch (e) { skip('playwright is not installed. Run `npm install` and then `npx playwright install chromium`.'); }

// ---- a static server, because the game registers a service worker over http
//      and file:// is not how anyone plays it ------------------------------------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8' };
function serve() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p;
      try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (e) { res.writeHead(400); res.end(); return; }
      if (p === '/') p = '/fathom-chart.html';
      const file = path.normalize(path.join(ROOT, p));
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(file).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

// ---- the layout audit, run INSIDE the page after every step -------------------
// Everything here is a measurement a phone would make. Nothing is a verdict.
function auditInPage() {
  const W = window.innerWidth, H = window.innerHeight;
  const seen = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    }
    return true;
  };
  const name = (el) => {
    if (el.id) return '#' + el.id;
    const cls = el.className && String(el.className).trim() ? '.' + String(el.className).trim().split(/\s+/).join('.') : el.tagName.toLowerCase();
    const t = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 18);
    return cls + (t ? '[' + t + ']' : '');
  };
  const controls = Array.from(document.querySelectorAll('button, .btn, input, select, [role="button"]')).filter(seen);
  // A control below the fold inside a panel that SCROLLS is reachable by a
  // thumb; one below the fold with nothing to scroll is not. The two are
  // different findings, so the record says which.
  const scrolls = (el) => {
    for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && a.scrollHeight > a.clientHeight + 2) return name(a);
    }
    return null;
  };
  const offRight = [], offBottom = [], small = [], clipped = [], cutOff = [];
  for (const el of controls) {
    const r = el.getBoundingClientRect();
    if (r.right > W + 1) offRight.push({ el: name(el), right: Math.round(r.right), viewport: W });
    // Part-way over the bottom edge with nothing to scroll: a control the thumb can
    // see and cannot press. (The title's DIVE sat 11 px under the edge on its side.)
    if (r.bottom > H + 1 && r.top < H && !scrolls(el)) cutOff.push({ el: name(el), by: Math.round(r.bottom - H) });
    if (r.bottom > H + 1) offBottom.push({ el: name(el), bottom: Math.round(r.bottom), viewport: H, wholly: r.top >= H, scrollsIn: scrolls(el) });
    // 44 px is the floor the findings used (Apple's and Android's guidance
    // agree on it). Listed, not judged: the dive arrows are small by design and
    // the reader decides whether a given one is a problem.
    if (r.width < 44 || r.height < 44) small.push({ el: name(el), w: Math.round(r.width), h: Math.round(r.height) });
  }
  for (const el of Array.from(document.querySelectorAll('button, .btn, #hud *, #card *, #brief-card *, #dive-controls *')).filter(seen)) {
    const cs = getComputedStyle(el);
    if ((cs.overflowX === 'hidden' || cs.overflowX === 'clip') && el.scrollWidth > el.clientWidth + 2) clipped.push({ el: name(el), scroll: el.scrollWidth, client: el.clientWidth });
  }
  // B6: with a card up, its buttons and the top of its box must be on screen as it opens.
  const cardEl = document.getElementById('card');
  const cardUp = !!(cardEl && seen(cardEl));
  const cardOff = cardUp ? Array.from(document.querySelectorAll('#card-choices button')).filter(b => { const r = b.getBoundingClientRect(); return r.bottom > H + 1 || r.top < 0; }).map(b => name(b)) : [];
  const cardScrollTop = cardUp ? Math.round(document.getElementById('card-box').scrollTop) : 0;
  // C13: a log message that runs past its box must carry the scroll cue (a background), or a sentence just stops.
  const logEl = document.getElementById('log');
  const logCued = !!(logEl && seen(logEl) && logEl.scrollHeight > logEl.clientHeight + 2 && /gradient/.test(getComputedStyle(logEl).backgroundImage));
  const logRuns = !!(logEl && seen(logEl) && logEl.scrollHeight > logEl.clientHeight + 2);
  const panelIds = ['brief', 'card', 'chart', 'inventory', 'muster', 'port', 'options', 'bestiary', 'trade', 'transcript', 'gameover'];
  const panelsOpen = panelIds.filter(id => { const e = document.getElementById(id); return e && seen(e); });
  const chartEl = document.getElementById('chart-container');
  const chartRect = chartEl && seen(chartEl) ? chartEl.getBoundingClientRect() : null;
  const row = document.getElementById('controls-row');
  const rowRect = row ? row.getBoundingClientRect() : null;
  return {
    viewport: { w: W, h: H },
    pageOverflowX: document.documentElement.scrollWidth - W,
    pageOverflowY: document.documentElement.scrollHeight - H,
    controlsSeen: controls.length,
    logRuns, logCued,
    offRight, offBottom, small, clipped, cutOff, panelsOpen, cardUp, cardOff, cardScrollTop,
    chartH: chartRect ? Math.round(chartRect.height) : null,
    // D12 item 2: the sea chart's own sheet and its two button rows, for a rotation with it open.
    sheet: (() => { const c = document.getElementById('chart-canvas'); const p = document.getElementById('seachart');
      if (!c || !p || !p.classList.contains('show')) return null;
      const r = c.getBoundingClientRect(), f = document.getElementById('chart-foot'), h = document.getElementById('chart-head');
      const fb = f ? f.getBoundingClientRect().bottom : 0, ht = h ? h.getBoundingClientRect().top : 0;
      return { w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right), bottom: Math.round(r.bottom), bitmapW: c.width, footBottom: Math.round(fb), headTop: Math.round(ht) }; })(),
    controlsRow: rowRect ? { top: Math.round(rowRect.top), bottom: Math.round(rowRect.bottom), right: Math.round(rowRect.right), buttons: row.querySelectorAll('button').length } : null,
  };
}

// ---- one device, one session ------------------------------------------------
async function runDevice(browser, devName, base, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (/^\d\d-.*\.png$/.test(f)) fs.unlinkSync(path.join(outDir, f));   // only our own earlier shots

  const ctx = await browser.newContext(DEVICES[devName]);
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  const consoleLines = [], failed = [];
  page.on('console', m => { const t = m.type(); if (t === 'error' || t === 'warning') consoleLines.push({ type: t, text: m.text().slice(0, 300) }); });
  page.on('pageerror', e => consoleLines.push({ type: 'pageerror', text: String(e && e.message || e).slice(0, 300) }));
  page.on('requestfailed', r => failed.push({ url: r.url().replace(base, ''), why: (r.failure() || {}).errorText || 'failed' }));
  page.on('response', r => { if (r.status() >= 400) failed.push({ url: r.url().replace(base, ''), why: 'HTTP ' + r.status() }); });

  const rec = { device: devName, viewport: DEVICES[devName].viewport, booted: false, steps: [], console: consoleLines, failed };
  let n = 0, logSeen = 0;
  const pad = (k) => String(k).padStart(2, '0');
  const shot = async (label) => {
    const file = path.join(outDir, label + '.png');
    await page.screenshot({ path: file });
    return path.relative(ROOT, file).split(path.sep).join('/');
  };
  const briefOpen = () => page.evaluate(() => { const b = document.getElementById('brief'); return !!(b && b.classList.contains('show')); });
  const readLog = () => page.evaluate(() => Array.from(document.querySelectorAll('#log > *')).map(e => (e.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean));

  // Press a control the way a thumb would. A control that is not on screen, or
  // is disabled, is recorded as such — the record is the point.
  const press = (sel) => async () => {
    const el = await page.$(sel);
    if (!el || !(await el.isVisible())) return { skipped: sel + ' is not on screen' };
    if (!(await el.isEnabled())) return { skipped: sel + ' is disabled' + (await el.getAttribute('title') ? ' — ' + (await el.getAttribute('title')).slice(0, 120) : '') };
    await el.click();
    return null;
  };

  const step = async (label, act) => {
    const entry = { n: n++, step: label, briefs: [], log: [] };
    try {
      if (act) { const r = await act(); if (r && r.skipped) entry.skipped = r.skipped; }
    } catch (e) { entry.error = String(e && e.message || e).split('\n')[0].slice(0, 300); }
    await page.waitForTimeout(450);
    // The Standing Orders. A card that opens is read, photographed, and
    // dismissed with Understood, like a player would; its text goes in the record.
    for (let i = 0; i < 12 && await briefOpen(); i++) {
      const b = await page.evaluate(() => ({
        title: (document.getElementById('brief-title').textContent || '').trim(),
        body: (document.getElementById('brief-body').textContent || '').replace(/\s+/g, ' ').trim() }));
      b.png = await shot(pad(entry.n) + '-' + label + '-orders' + (i ? '-' + (i + 1) : ''));
      b.audit = await page.evaluate(auditInPage);
      entry.briefs.push(b);
      await page.click('#brief-ok');
      await page.waitForTimeout(300);
    }
    entry.png = await shot(pad(entry.n) + '-' + label);
    entry.audit = await page.evaluate(auditInPage);
    const lines = await readLog();
    entry.log = lines.slice(logSeen); logSeen = lines.length;
    entry.hud = await page.evaluate(() => {
      const t = (id) => { const e = document.getElementById(id); return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : null; };
      return { depth: t('dive-depth-readout'), band: t('dive-depth-band'), hud: (t('hud') || '').slice(0, 240) };
    });
    rec.steps.push(entry);
    return entry;
  };

  await page.goto(base + 'fathom-chart.html', { waitUntil: 'load', timeout: 20000 });
  await step('title');
  await step('dive', async () => {
    if (SEED !== null) {
      // Pin the clock for the one tap that rolls the world. `restart()` takes
      // `Date.now() & 0xffffffff` as the seed, so the pinned value is a REAL
      // timestamp from the current 49-day window whose low 32 bits are the seed
      // — not the bare seed, which would read as January 1970 to every timer
      // that looks at the clock during boot.
      await page.evaluate((s) => {
        const real = Date.now;
        const t = Math.floor(real() / 4294967296) * 4294967296 + s;
        window.__browseRealNow = real;
        Date.now = () => t;
      }, SEED);
    }
    await page.click('#dive');
    await page.waitForSelector('#title.gone', { timeout: 8000 });
    if (SEED !== null) await page.evaluate(() => { if (window.__browseRealNow) { Date.now = window.__browseRealNow; delete window.__browseRealNow; } });
    rec.booted = true;
  });
  if (!rec.booted) { await ctx.close(); return rec; }
  rec.seed = await page.evaluate(() => (typeof worldSeed === 'number' ? worldSeed : null));

  await step('look', press('#btn-look'));
  await step('ping', press('#btn-ping'));
  await step('chart', press('#btn-chart'));
  // D12 item 2: a real rotation with the chart open. The viewport is swapped under a page
  // that has the sheet up (as a phone turned in the hand does), and the sheet must redraw to
  // fit the new shape: inside the screen, its head and foot on screen. Then turned back.
  await step('chart-rot', async () => {
    const v = page.viewportSize();
    await page.setViewportSize({ width: v.height, height: v.width });
    await page.waitForTimeout(500);
  });
  await step('chart-rot-back', async () => {
    const v = page.viewportSize();
    await page.setViewportSize({ width: v.height, height: v.width });
    await page.waitForTimeout(500);
  });
  await step('chart-close', press('#chart-close'));
  if (!QUICK) {
    await step('more', press('#btn-more'));
    await step('hold', press('#btn-hold'));
    await step('hold-close', press('#inv-close'));
    // D12 item 7: the Hold shuts on a tap outside the card, and on Escape. A step that errors fails the run's report.
    const holdShown = () => page.evaluate(() => document.getElementById('inventory').classList.contains('show'));
    await step('hold-backdrop', async () => {
      await page.click('#btn-hold'); await page.waitForTimeout(200);
      if (!(await holdShown())) return { skipped: 'the Hold did not open' };
      await page.mouse.click(3, 3); await page.waitForTimeout(200);
      if (await holdShown()) throw new Error('the Hold stayed open after a tap on its backdrop');
    });
    await step('hold-escape', async () => {
      await page.click('#btn-hold'); await page.waitForTimeout(200);
      if (!(await holdShown())) return { skipped: 'the Hold did not open' };
      await page.keyboard.press('Escape'); await page.waitForTimeout(200);
      if (await holdShown()) throw new Error('the Hold stayed open after Escape');
    });
    // D12 item 9: Trade's "They will take" fold, driven. A city of the mariners is opened with goods aboard
    // (a plant, like the boat's); the sell section and its first Sell button must be reachable by scrolling
    // #trade-scroll, and on screen once scrolled. A step that errors fails the run's report.
    await step('trade', async () => {
      const r = await page.evaluate(() => {
        try {
          state.items = Object.assign({}, state.items, { airflask: 2, logbook: 1 });
          openTrade({ id: 'browse-city', culture: 'mariners', q: state.q, r: state.r, depth: 0, city: true, name: 'Kittiwake Reach' });
          return null;
        } catch (e) { return 'threw: ' + String(e && e.message || e).slice(0, 120); }
      });
      if (r) return { skipped: 'trade not opened: ' + r };
    });
    await step('trade-fold', async () => {
      const m = await page.evaluate(() => {
        const sc = document.getElementById('trade-scroll'), vp = { w: innerWidth, h: innerHeight };
        const head = Array.from(sc.querySelectorAll('.trade-sect')).find(e => /They will take/.test(e.textContent));
        if (!head) return { err: 'no "They will take" heading' };
        const btn = sc.querySelector('[data-sell], [data-sellrelic], [data-sellbody]');
        const before = head.getBoundingClientRect().top;
        head.scrollIntoView({ block: 'start' });
        const sr = sc.getBoundingClientRect(), hr = head.getBoundingClientRect(), br = btn ? btn.getBoundingClientRect() : null;
        return { vp, before: Math.round(before), scrollable: sc.scrollHeight > sc.clientHeight, scrollerH: Math.round(sr.height),
          headInside: hr.top >= sr.top - 1 && hr.bottom <= sr.bottom + 1,
          btn: br ? { h: Math.round(br.height), inside: br.top >= 0 && br.bottom <= vp.h && br.right <= vp.w } : null,
          closeOn: (() => { const c = document.getElementById('trade-close').getBoundingClientRect(); return c.top >= 0 && c.bottom <= vp.h; })() };
      });
      if (m.err) throw new Error(m.err);
      if (!m.headInside) throw new Error('"They will take" cannot be scrolled into view: ' + JSON.stringify(m));
      if (!m.btn) throw new Error('nothing to sell was drawn under "They will take": ' + JSON.stringify(m));
      if (!m.btn.inside) throw new Error('the Sell button is off screen after scrolling to it: ' + JSON.stringify(m));
      if (!m.closeOn) throw new Error('Cast Off is off screen with Trade open: ' + JSON.stringify(m));
      console.log('  trade fold (' + m.vp.w + 'x' + m.vp.h + '): scroller ' + m.scrollerH + ' px, sells ' + (m.scrollable ? 'below the fold, reachable by scrolling' : 'on screen without scrolling') + ', Sell button ' + m.btn.h + ' px');
    });
    await step('trade-close', press('#trade-close'));
    await step('muster', press('#btn-muster'));
    await step('muster-close', press('#muster-close'));
    await step('options', press('#btn-options'));
    await step('options-close', press('#options-close'));
    await step('bestiary', press('#btn-bestiary'));
    await step('bestiary-close', press('#bestiary-close'));
    await step('more-close', press('#btn-more'));
    // C14: every Standing Order and tip, put up on this screen, one after another. Most are
    // fired by a depth or a deed the walk never reaches (the rating at 600 m, the buyers,
    // the keep ashore), so until now only six were ever seen at any width. Each is shown the
    // way showBrief shows it; the Understood button, the card and the footer must be on screen.
    rec.orderFit = await page.evaluate(() => {
      const out = [], H = innerHeight, W = innerWidth;
      const inside = (e) => { if (!e) return true; const r = e.getBoundingClientRect(); return r.top >= -1 && r.bottom <= H + 1 && r.left >= -1 && r.right <= W + 1; };
      for (const b of BRIEFS) {
        let body; try { body = b.body; } catch (e) { out.push({ id: b.id, error: String(e.message || e) }); continue; }
        showBrief({ id: b.id, title: b.title, body });
        const ok = document.getElementById('brief-ok'), card = document.getElementById('brief-card'), off = document.getElementById('brief-off');
        const bd = document.getElementById('brief-body');
        out.push({ id: b.id, okIn: inside(ok), cardIn: inside(card), offIn: !off || off.offsetParent === null || inside(off), scrolls: bd.scrollHeight > bd.clientHeight + 2 });
        closeBrief();
      }
      return out;
    });
    await step('descend', press('#btn-descend'));
    await step('descend-2', press('#btn-descend'));
    await step('ascend', press('#btn-ascend'));
    // D12 item 1: the boat under water, seen by a browser. A rival is planted alongside, a
    // deck down, the way encounter.test section 8 does it, and the Signal button is pressed
    // as a thumb would: her card, the signal, her card again. It is a plant, not a sail.
    const planted = await page.evaluate(() => {
      try {
        if (!state.alive) return 'the boat is not alive';
        if (state.foot) return 'the captain is ashore';
        changeDepth(activeSub().diveStep);
        if (!(state.currentDepth > 0)) return 'could not go under (depth ' + state.currentDepth + ')';
        spawnCreature('rival', state.q + 1, state.r, state.currentDepth);
        const rv = state.creatures[state.creatures.length - 1];
        rv.culture = 'mariners'; rv.boat = 'Kittiwake'; rv.revealTurns = 3;
        if (typeof updateHUD === 'function') updateHUD();
        return rivalInReach() === rv ? null : 'the planted boat is not in reach';
      } catch (e) { return 'threw: ' + String(e && e.message || e).slice(0, 120); }
    });
    await step('boat-plant', async () => (planted ? { skipped: 'boat not planted: ' + planted } : null));
    if (!planted) {
      await step('boat-card', press('#btn-sail'));
      await step('boat-signal', async () => { await page.click('#card-choices button:has-text("Signal her")'); });
      await step('boat-result', async () => { await page.click('#card-choices button:has-text("Carry on")'); });
      await step('boat-card-again', press('#btn-sail'));
      await step('boat-card-close', async () => { await page.click('#card-choices button:has-text("Leave her be")'); });
    }
    // A16: a ship fought from below. A merchant is planted on the surface two hexes off,
    // the boat held at the first step down with three fish, and the Attack button pressed
    // as a thumb would: her card, one fish, her card again, let her go. A plant, not a sail.
    const shipPlanted = await page.evaluate(() => {
      try {
        if (!state.alive) return 'the boat is not alive';
        if (state.foot) return 'the captain is ashore';
        for (let i = 0; i < 6 && state.currentDepth > DEPTH_GRID; i++) changeDepth(-activeSub().diveStep);
        if (state.currentDepth < DEPTH_GRID) changeDepth(activeSub().diveStep);
        if (state.currentDepth !== DEPTH_GRID) return 'could not hold the first step down (depth ' + state.currentDepth + ')';
        let at = null;
        for (const [dq, dr] of [[2, 0], [-2, 0], [0, 2], [0, -2], [2, -2], [-2, 2]]) {
          const t = tileAt(state.q + dq, state.r + dr);
          if (t && !t.wall) { at = { q: state.q + dq, r: state.r + dr }; break; }
        }
        if (!at) return 'no open water two hexes off';
        const st = shipStats('mariners', 'merchant');
        const sh = { id: 'browse-below', hull: 'merchant', culture: 'mariners', q: at.q, r: at.r, toQ: at.q + 60, toR: at.r,
          fromName: 'Somewhere', toName: 'Elsewhere', hp: st.hull, prog: 0, seen: true, followed: false };
        state.ships.push(sh);
        state.torpedoes = Math.max(state.torpedoes || 0, 3);
        if (typeof updateHUD === 'function') updateHUD();
        return shipBelowReach() === sh ? null : 'the planted ship is not in reach of the tubes (the Ear hears ' + passiveContactR(0, sh.q, sh.r) + ' hexes)';
      } catch (e) { return 'threw: ' + String(e && e.message || e).slice(0, 120); }
    });
    await step('below-plant', async () => (shipPlanted ? { skipped: 'ship not planted: ' + shipPlanted } : null));
    if (!shipPlanted) {
      await step('below-card', press('#btn-attack'));
      await step('below-fire', async () => { await page.click('#card-choices button:has-text("Fire a torpedo")'); });
      await step('below-let-go', async () => { await page.click('#card-choices button:has-text("Let her go")'); });
    }
  }
  await ctx.close();
  return rec;
}

// ---- the summary a reader wants ---------------------------------------------
function summarise(report) {
  const L = [];
  L.push('# browse.js — ' + report.when + ' — build ' + report.commit + (report.seed === null ? ' — random seed' : ' — seed ' + report.seed));
  L.push('');
  L.push('Chromium: ' + report.chromium);
  L.push('');
  for (const [dev, r] of Object.entries(report.devices)) {
    L.push('## ' + dev + ' ' + r.viewport.width + '×' + r.viewport.height + (r.booted ? ' — world seed ' + r.seed : ' — DID NOT BOOT'));
    const steps = r.steps;
    const briefs = steps.reduce((a, s) => a + s.briefs.length, 0);
    const skipped = steps.filter(s => s.skipped), errored = steps.filter(s => s.error);
    L.push('- steps ' + steps.length + ', screenshots ' + (steps.length + briefs) + ', Standing Orders shown ' + briefs);
    const hits = (key) => { const m = new Map(); for (const s of steps) for (const a of [s.audit, ...s.briefs.map(b => b.audit)]) if (a) for (const h of a[key]) { const k = h.el; if (!m.has(k)) m.set(k, { ...h, steps: [] }); m.get(k).steps.push(s.step); } return [...m.values()]; };
    const offR = hits('offRight'), offB = hits('offBottom').filter(h => h.wholly), clipped = hits('clipped'), small = hits('small');
    const overflowX = steps.filter(s => s.audit && s.audit.pageOverflowX > 0).map(s => s.step + ':' + s.audit.pageOverflowX);
    L.push('- controls past the RIGHT edge: ' + (offR.length ? offR.map(h => h.el + ' (right ' + h.right + ' > ' + h.viewport + ', at ' + h.steps.slice(0, 3).join('/') + ')').join('; ') : 'none'));
    L.push('- controls wholly BELOW the viewport: ' + (offB.length ? offB.map(h => h.el + ' (at ' + h.steps.slice(0, 3).join('/') + (h.scrollsIn ? ', reachable: ' + h.scrollsIn + ' scrolls' : ', NOTHING SCROLLS') + ')').join('; ') : 'none'));
    const cut = hits('cutOff');
    L.push('- controls CUT OFF by the bottom edge, nothing to scroll: ' + (cut.length ? cut.map(h => h.el + ' (' + h.by + ' px, at ' + h.steps.slice(0, 3).join('/') + ')').join('; ') : 'none'));
    const rot = steps.filter(s => /^chart-rot/.test(s.step) && s.audit);
    if (rot.length) {
      const badR = rot.filter(s => { const a = s.audit, c = a.sheet; return !c || c.right > a.viewport.w + 1 || c.bottom > a.viewport.h + 1 || c.footBottom > a.viewport.h + 1 || c.headTop < -1 || a.pageOverflowX > 0; });
      L.push('- rotation with the chart open: ' + rot.map(s => s.step + ' ' + s.audit.viewport.w + 'x' + s.audit.viewport.h + (s.audit.sheet ? ' sheet ' + s.audit.sheet.w + 'x' + s.audit.sheet.h : ' NO SHEET')).join('; ') + ' — ' + (badR.length ? 'SHEET OFF SCREEN at ' + badR.map(s => s.step).join(', ') : 'sheet and its buttons inside the screen every time'));
    }
    const cardSteps = steps.filter(s => s.audit && s.audit.cardUp);
    if (cardSteps.length) { const bad = cardSteps.filter(s => s.audit.cardOff.length || s.audit.cardScrollTop > 0); L.push('- cards: ' + cardSteps.length + ' seen; ' + (bad.length ? 'BUTTONS OFF SCREEN OR BOX SCROLLED at ' + bad.map(s => s.step + (s.audit.cardOff.length ? ' [' + s.audit.cardOff.join(', ') + ']' : '') + (s.audit.cardScrollTop ? ' scrollTop ' + s.audit.cardScrollTop : '')).join('; ') : 'every button on screen, box at its top')); }
    const chartHs = steps.filter(s => s.audit && s.audit.chartH !== null && !s.audit.panelsOpen.length).map(s => s.audit.chartH);
    if (chartHs.length) { const lo = Math.min(...chartHs); L.push('- the map on the main screen, smallest height: ' + lo + ' px of ' + r.viewport.height + ' (' + Math.round(100 * lo / r.viewport.height) + '%)' + (lo < r.viewport.height / 3 ? ' — UNDER A THIRD' : '')); }
    const logRun = steps.filter(s => s.audit && s.audit.logRuns), logBare = logRun.filter(s => !s.audit.logCued);
    if (r.orderFit) { const bad = r.orderFit.filter(o => o.error || !o.okIn || !o.cardIn || !o.offIn); L.push('- every Standing Order put up on this screen: ' + r.orderFit.length + ' shown, ' + r.orderFit.filter(o => o.scrolls).length + ' read by scrolling its words; ' + (bad.length ? 'NOT ON SCREEN: ' + bad.map(o => o.id + (o.error ? ' (' + o.error + ')' : '')).join(', ') : 'Understood and the card on screen every time')); }
    L.push('- log message longer than its box: seen at ' + logRun.length + ' step(s); ' + (logBare.length ? 'NO SCROLL CUE at ' + logBare.slice(0, 4).map(s => s.step).join(', ') : 'the scroll cue is on every time'));
    L.push('- page wider than the viewport: ' + (overflowX.length ? overflowX.join(', ') + ' px' : 'never'));
    L.push('- clipped text: ' + (clipped.length ? clipped.map(h => h.el + ' ' + h.scroll + '>' + h.client).join('; ') : 'none'));
    // C12: the chart-rot step turns the phone on its side under the open chart, where the
    // short-landscape block keeps its chart buttons at 36 px on purpose (B1-B3, C11). Seen
    // only there, they are counted apart so a real 44 px miss is not buried under seven
    // known ones. Seen at any other step, they stay in the list.
    const byDesign = small.filter(h => h.el.startsWith('#chart-') && h.steps.every(x => x === 'chart-rot'));
    const smallReal = small.filter(h => !byDesign.includes(h));
    L.push('- controls under 44 px: ' + smallReal.length + (smallReal.length ? ' — ' + smallReal.slice(0, 8).map(h => h.el + ' ' + h.w + '×' + h.h).join(', ') + (smallReal.length > 8 ? ', …' : '') : '') + (byDesign.length ? ' (plus ' + byDesign.length + ' chart buttons at 36 px by design, only when turned on its side)' : ''));
    L.push('- console errors/warnings: ' + r.console.length + (r.console.length ? ' — ' + r.console.slice(0, 3).map(c => c.type + ': ' + c.text.slice(0, 90)).join(' | ') : ''));
    L.push('- failed requests: ' + r.failed.length + (r.failed.length ? ' — ' + r.failed.slice(0, 4).map(f => f.url + ' ' + f.why).join(', ') : ''));
    if (skipped.length) L.push('- steps that could not be taken: ' + skipped.map(s => s.step + ' (' + s.skipped + ')').join('; '));
    if (errored.length) L.push('- steps that THREW: ' + errored.map(s => s.step + ' (' + s.error + ')').join('; '));
    const orders = steps.flatMap(s => s.briefs.map(b => b.title)).filter(Boolean);
    if (orders.length) L.push('- Standing Orders, in order: ' + orders.join(' → '));
    const logN = steps.reduce((a, s) => a + s.log.length, 0);
    L.push('- log lines written: ' + logN);
    L.push('');
  }
  L.push('Screenshots and the full record: tests/out/<device>/NN-step.png, tests/out/browse.json');
  return L.join('\n') + '\n';
}

// ---- finding a Chromium when Playwright's own is not there -------------------
// The cloud sandbox the nightly run lives in blocks cdn.playwright.dev, so
// `npx playwright install` fails there — but the box already carries a
// Chromium under PLAYWRIGHT_BROWSERS_PATH (/opt/pw-browsers), one revision off
// the one this Playwright asks for. The first night's run found it by hand
// and wrapped `launch` to use it. This is that, done once, in the right place:
// FATHOM_CHROME names an executable outright; otherwise the browsers folder is
// searched for a headless shell or a chrome, newest folder first.
const EXE_NAMES = ['chrome-headless-shell', 'chrome-headless-shell.exe', 'headless_shell', 'headless_shell.exe', 'chrome', 'chrome.exe', 'chromium'];
function findChromium() {
  if (process.env.FATHOM_CHROME && fs.existsSync(process.env.FATHOM_CHROME)) return process.env.FATHOM_CHROME;
  const roots = [process.env.PLAYWRIGHT_BROWSERS_PATH, '/opt/pw-browsers',
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'ms-playwright'),
    process.env.HOME && path.join(process.env.HOME, '.cache', 'ms-playwright'),
    process.env.HOME && path.join(process.env.HOME, 'Library', 'Caches', 'ms-playwright')].filter(Boolean);
  const walk = (dir, depth) => {
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return null; }
    for (const ent of entries) if (ent.isFile() && EXE_NAMES.includes(ent.name)) return path.join(dir, ent.name);
    if (depth === 0) return null;
    for (const ent of entries) if (ent.isDirectory()) { const hit = walk(path.join(dir, ent.name), depth - 1); if (hit) return hit; }
    return null;
  };
  for (const root of roots) {
    let dirs = [];
    try { dirs = fs.readdirSync(root).filter(d => /^chromium/.test(d)).sort().reverse(); } catch (e) { continue; }
    // headless shells first — they are what Playwright itself prefers for headless runs
    dirs.sort((a, b) => (/headless/.test(b) - /headless/.test(a)));
    for (const d of dirs) { const hit = walk(path.join(root, d), 3); if (hit) return hit; }
  }
  return null;
}

// ---- main ---------------------------------------------------------------------
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { srv, port } = await serve();
  const base = 'http://127.0.0.1:' + port + '/';
  let browser, usedExe = null;
  try { browser = await pw.chromium.launch({ headless: true }); }
  catch (e1) {
    const exe = findChromium();
    if (!exe) { srv.close(); skip('Chromium could not be launched (' + String(e1 && e1.message || e1).split('\n')[0].slice(0, 160) + ') and none was found on this machine. Run `npx playwright install chromium`, or set FATHOM_CHROME to a Chromium executable.'); }
    try { browser = await pw.chromium.launch({ headless: true, executablePath: exe }); usedExe = exe; }
    catch (e2) { srv.close(); skip('Chromium could not be launched: neither Playwright\'s own (' + String(e1 && e1.message || e1).split('\n')[0].slice(0, 120) + ') nor ' + exe + ' (' + String(e2 && e2.message || e2).split('\n')[0].slice(0, 120) + ').'); }
  }
  let commit = '?';
  try { commit = execSync('git rev-parse --short HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) {}
  const report = { when: new Date().toISOString(), commit, seed: SEED, chromium: usedExe || "playwright's own", devices: {} };
  try {
    for (const dev of DEVICE_NAMES) {
      process.stdout.write('browse: ' + dev + ' … ');
      const t0 = Date.now();
      report.devices[dev] = await runDevice(browser, dev, base, path.join(OUT, dev));
      console.log(((Date.now() - t0) / 1000).toFixed(1) + 's' + (report.devices[dev].booted ? '' : ' — DID NOT BOOT'));
    }
  } finally {
    await browser.close();
    srv.close();
  }
  fs.writeFileSync(path.join(OUT, 'browse.json'), JSON.stringify(report, null, 1));
  const md = summarise(report);
  fs.writeFileSync(path.join(OUT, 'browse.md'), md);
  console.log('\n' + md);
  process.exit(Object.values(report.devices).every(d => d.booted) ? 0 : 2);
})().catch((e) => { console.error('browse: ' + (e && e.stack || e)); process.exit(1); });
