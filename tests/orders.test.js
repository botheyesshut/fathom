// THE BRIEFINGS. `node tests/orders.test.js`
//
// Sean, on what the tutorial has to do: "it does need to tell me what I should
// be trying to do the first time I find myself at each stage of playing the
// game... These should be pop up windows I can dismiss without much trouble."
//
// This replaced the suite that tested the old seven-line log thread. The
// property that matters most is the one this project gets wrong most often:
// EVERY BRIEFING MUST BE REACHABLE. A card that exists in the source and never
// fires in a game is not a tutorial, it is a document nobody is handed — so each
// one is driven to its own trigger below and has to actually appear.
'use strict';
const fs = require('fs'), vm = require('vm');

function stub() {
  const fn = function () { return s };
  const s = new Proxy(fn, { get(t, p) {
      if (p === Symbol.toPrimitive) return () => 0;
      if (p === Symbol.iterator) return function* () {};
      if (p === 'length') return 0;
      if (['firstChild', 'lastChild', 'nextSibling', 'parentNode'].includes(p)) return null;
      if (p === 'classList') return { add() {}, remove() {}, contains() { return false; }, toggle() { return false; } };
      if (p === 'style') return {};
      return s;
    }, apply() { return s }, set() { return true }, has() { return true } });
  return s;
}
const script = fs.readFileSync(process.env.FATHOM_HTML || (__dirname + '/../fathom-chart.html'), 'utf8')
  .match(/<script>([\s\S]*?)<\/script>/)[1];
const doc = new Proxy({}, { get(t, p) {
  if (['createElementNS', 'createElement', 'getElementById', 'querySelector', 'querySelectorAll'].includes(p)) return () => stub();
  if (p === 'addEventListener') return () => {};
  return stub();
}});

let _tick = 1754265600000;
const FrozenDate = new Proxy(Date, { get(t, p) { return p === 'now' ? () => (_tick += 1000) : t[p]; } });
const sb = { console, Math, JSON, Date: FrozenDate, Array, Object, Map, Set, String, Number, Boolean, Symbol,
  parseInt, parseFloat, isNaN, isFinite, setTimeout: () => 0, clearTimeout: () => {},
  setInterval: () => 0, clearInterval: () => {}, requestAnimationFrame: () => 0,
  performance: { now: () => Date.now() }, document: doc, navigator: { userAgent: 'node' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  addEventListener: () => {}, location: { href: '', reload: () => {} },
  matchMedia: () => ({ matches: false, addEventListener: () => {}, addListener: () => {} }), alert: () => {} };
sb.window = sb; sb.globalThis = sb; sb.self = sb;
vm.createContext(sb);
vm.runInContext(script + `
;var __L=[]; log=function(t,c,e){ __L.push({t:String(t), e:String(e||'')}) };
gameStarted = true;
// The card is a DOM stub here, so what it SHOWS cannot be read back off the
// element. Capture it at the door instead — the same information the player
// gets, taken one function earlier.
var __shown = [];
var __origShow = showBrief;
showBrief = function (b) { __shown.push(b.id); __origShow(b); };
var __X = {
  L: __L, shown: __shown, state, BRIEFS, ITEMS, setSub: k => { activeSubKey = k; }, nextBoatGoal, boatGoalClause, CLAIM_COST, activeSub, closeBrief, homeDock: homeDock, huntStart: huntStart,
  tileAt: tileAt, reveal(q,r){ revealed.set(hexKey(q,r), new Set([0])); },   // Map<hexKey, Set<depth>>
  setTips(v){ tipsOn = v; },
  tick(){ ordersTick(); },
  reset(){
    state.ordersSaid = []; state.ordersAt = null; state.moves = 0;
    state.berth = null; state.ticket = 0; state.cargo = 0; state.base = null;
    state.foot = null; state.creatures = []; state.ships = []; state.currentDepth = 0;
    state.armament = STARTING_ARMAMENT;
    state.crew = startingCrew();
    for (const m of state.crew) { m.conditions = []; m.wounded = false; }
    __shown.length = 0; __L.length = 0; closeBrief();
  },
  // A turn: the tick, then the captain dismisses whatever came up.
  turn(){ state.moves++; ordersTick(); closeBrief(); },
};
`, sb, { timeout: 120000 });
const X = sb.__X;

let ok = 0, fail = 0;
const check = (c, what, d) => {
  if (c) { ok++; console.log('  PASS  ' + what + (d ? '  — ' + d : '')); }
  else { fail++; console.log('  FAIL  ' + what + (d ? '  — ' + d : '')); }
};

console.log('THE BRIEFINGS — ' + X.BRIEFS.length + ' cards\n');

//--- 1. SHAPE ----------------------------------------------------------------
console.log('--- 1. EVERY CARD IS A CARD ---');
const ids = X.BRIEFS.map(b => b.id);
check(new Set(ids).size === ids.length, 'every briefing has its own id', ids.join(' -> '));
check(X.BRIEFS.every(b => b.title && b.title.length > 2 && b.title.length < 30),
  'and a short title to head the card', X.BRIEFS.map(b => b.title).join(' | '));
check(X.BRIEFS.every(b => typeof b.when === 'function'),
  'and a situation it fires on', 'all ' + X.BRIEFS.length + ' have when()');
const text = (b) => String(b.body).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const longest = Math.max(...X.BRIEFS.map(b => text(b).length));
check(longest <= 640, 'and none of them is a wall of text', 'longest ' + longest + ' chars');
// Sean's actual requirement: say what to TRY, not only what a thing is.
const noVerb = X.BRIEFS.filter(b => !/\b(tap|take|steer|go|walk|claim|check|come|drop|open|put)\b/i.test(text(b)));
check(noVerb.length === 0, 'and every one names something to actually do',
  noVerb.length ? noVerb.map(b => b.id).join(', ') : 'all ' + X.BRIEFS.length + ' name an action');

//--- 2. TURN ONE -------------------------------------------------------------
console.log('\n--- 2. THE FIRST THING A NEW CAPTAIN SEES ---');
X.setTips(true); X.reset();
X.turn();
check(X.shown.length === 1, 'one card on the first turn, not a stack', X.shown.length + ' shown');
check(X.shown[0] === 'helm', 'and it is the one about the boat', X.shown[0] || '(none)');
X.turn(); X.turn(); X.turn();
check(X.shown.length <= 4, 'and never more than one per turn after that',
  X.shown.length + ' cards over 4 turns: ' + X.shown.join(', '));

//--- 3. THE DOCK, WHICH SEAN ASKED FOR BY NAME ------------------------------
console.log('\n--- 3. ALONGSIDE THE DOCK ---');
X.setTips(true); X.reset();
const hd = X.homeDock();
X.state.q = hd.q; X.state.r = hd.r; X.state.currentDepth = 0;
for (let i = 0; i < 6 && X.shown.indexOf('harbour') < 0; i++) X.turn();
check(X.shown.indexOf('harbour') >= 0, 'tying up at the dock explains the dock',
  X.shown.join(', ') || '(nothing fired)');
const harbour = X.BRIEFS.find(b => b.id === 'harbour');
const ht = harbour ? text(harbour) : '';
check(/DOCK/.test(ht), 'and names the control that opens it',
  /DOCK/.test(ht) ? 'names the DOCK button' : 'NEVER NAMES THE BUTTON');
check(/ledger|bank/i.test(ht), 'and says what a dock is FOR', 'the ledger');
check(/yet|for now|grows|later/i.test(ht),
  'and that there is little in it now but more later', 'sets the expectation Sean asked for');

//--- 4. EVERY CARD CAN ACTUALLY BE REACHED ----------------------------------
// This project's signature bug is content wired at both ends with nothing in
// the middle. A briefing nobody can trigger is exactly that.
console.log('\n--- 4. NO CARD IS UNREACHABLE ---');
const ashoreAt = () => ({ kind: 'ruin', q: X.state.q, r: X.state.r, d: 300, x: 4, y: 4,
  crates: 0, relics: 0, steps: 0, tick: 0, seen: [], took: [], water: [], closed: [],
  dweller: null, dead: [] });
const scenarios = {
  helm:     () => {},
  harbour:  () => { const d = X.homeDock(); X.state.q = d.q; X.state.r = d.r; X.state.currentDepth = 0; },
  posting:  () => { X.state.berth = { q: 3, r: 3, d: 300, found: false }; },
  air:      () => { X.state.currentDepth = 240; },
  // C4: the first hull's wall, met at 600 m.
  rating:   () => { X.state.currentDepth = 600; },
  // C20: a hull rated past the first wall, nearing the deep.
  lid:      () => { X.setSub('charon'); X.state.currentDepth = 1800; },
  // C6: goods a people buys, deep enough, no enclave charted.
  buyers:   () => { X.state.currentDepth = 240; X.state.enclaves = []; X.state.items = { idol: 1, ingot: 1, scrimshaw: 1, lens: 1, chime: 1 }; },
  collect:  () => { X.state.cargo = 2; },
  ashore:   () => { X.state.foot = ashoreAt(); },
  keep:     () => { X.state.foot = ashoreAt(); X.state.base = null; },
  contact:  () => { X.state.creatures = [{ type: 'lurker', q: X.state.q + 1, r: X.state.r,
                                           depth: X.state.currentDepth, awake: true, gone: false }]; },
  // The Erebus sails with a harpoon now, so the card that explains it needs
  // something ALONGSIDE — one hex, awake, in the same water.
  teeth:    () => { X.state.armament = 'harpoon';
                    X.state.creatures = [{ type: 'shoal', q: X.state.q + 1, r: X.state.r,
                                           depth: X.state.currentDepth, awake: true, gone: false }]; },
  // The hunt card wants hands actually in the water, so it is driven by starting
  // a real one in real sunlit water rather than by faking `state.hunt`.
  // The strike card fires on the same situation the hunt card does — a live
  // hunt — so it is driven by the same scenario.
  strike:   () => { scenarios.hunt(); },
  hunt:     () => { X.state.currentDepth = 0; X.state.foot = null; X.state.fished = {};
                    // The boat starts at the home dock, which is walled in — a drive
                    // needs open water two hexes off, so put her out to sea first.
                    const q0 = X.state.q, r0 = X.state.r;
                    for (let ring = 1; ring <= 12 && !X.state.hunt; ring++) {
                      for (const [dq, dr] of [[ring, -ring], [ring, 0], [0, ring],
                                              [-ring, ring], [-ring, 0], [0, -ring]]) {
                        X.state.q = q0 + dq; X.state.r = r0 + dr;
                        X.huntStart();
                        if (X.state.hunt) break;
                      }
                    } },
  hurt:     () => { X.state.crew[0].conditions = ['bruised']; X.state.crew[0].wounded = true; },
  // A16: the first sail in sight on the surface, which is when a captain first needs
  // to hear that a submarine fights from under the water.
  below:    () => { X.state.currentDepth = 0; X.state.ships = [{ id: 'o1', hull: 'merchant', culture: 'mariners',
                    q: X.state.q + 5, r: X.state.r, toQ: X.state.q + 40, toR: X.state.r, seen: true, gone: false }]; },
  // `floor` needs a real sinkhole on the chart, so it is driven against the
  // world below rather than by faking a flag.
  floor:    null,
};
const unreachable = [];
for (const b of X.BRIEFS) {
  if (!(b.id in scenarios)) { unreachable.push(b.id + ' (no scenario written)'); continue; }
  if (scenarios[b.id] === null) continue;
  X.setTips(true); X.reset();
  scenarios[b.id]();
  let fired = false;
  for (let i = 0; i < 8 && !fired; i++) { X.turn(); fired = X.shown.indexOf(b.id) >= 0; }
  if (!fired) unreachable.push(b.id);
}
check(unreachable.length === 0, 'every scripted briefing fires in its own situation',
  unreachable.length ? 'UNREACHABLE: ' + unreachable.join(', ') : (X.BRIEFS.length - 1) + ' reached');

// C4: the rating card names the boat the yard really sells, at the price the yard really asks.
{
  const rc = X.BRIEFS.find(b => b.id === 'rating');
  const ok = rc && /Charon/.test(text(rc)) && new RegExp('\\b20 crates').test(text(rc));
  check(!!ok, 'the rating card names the deeper boat and her price', rc ? text(rc).slice(0, 120) : '(no card)');
}

// C20: the lid card waits for a hull rated past the first wall, and names the hull she is in.
{
  const lc = X.BRIEFS.find(b => b.id === 'lid');
  X.setSub('erebus'); X.state.currentDepth = 1800; X.state.foot = null;
  const quiet = lc && !lc.when();
  X.setSub('charon');
  check(!!quiet && lc.when() && /Charon/.test(text(lc)), 'the lid card is silent for the Erebus and names the Charon',
    lc ? 'erebus quiet ' + quiet : '(no card)');
  X.setSub('erebus');
}

// C21: the lid card says the dearest things are found down there. That must be true: the
// most a find is worth anywhere in the table is reached by something found at 1800 m or more.
{
  const lc = X.BRIEFS.find(b => b.id === 'lid');
  X.setSub('charon');
  const all = Object.values(X.ITEMS), top = Math.max(...all.map(i => i.val || 0));
  const deepTop = Math.max(...all.filter(i => (i.depth || 0) >= 1800).map(i => i.val || 0));
  check(/dearest/.test(text(lc)) && deepTop === top && !/buys more/.test(text(lc)),
    'the lid card promises only what the table keeps: the dearest finds lie deep',
    'top ' + top + ' deep top ' + deepTop);
  X.setSub('erebus');
}

// C6: the buyers card must NOT fire for an empty hold, nor once an enclave is charted.
{
  const bc = X.BRIEFS.find(b => b.id === 'buyers');
  X.reset(); scenarios.buyers(); X.state.items = {};
  check(!!bc && !bc.when(), 'no buyers card for an empty hold');
  scenarios.buyers(); X.state.enclaves = [{ id: 'e', q: X.state.q, r: X.state.r, culture: 'confluence' }]; X.reveal(X.state.q, X.state.r);
  check(!bc.when(), 'no buyers card once an enclave is on the chart');
}

// C7: the "An address" card names the real claim price and the captain's own crates.
{
  const kc = X.BRIEFS.find(b => b.id === 'keep');
  X.reset(); X.state.cargo = 2; X.state.cargoBanked = 5;
  const t = text(kc);
  check(new RegExp('\\b' + X.CLAIM_COST + ' crates').test(t) && /2 aboard/.test(t) && /5 banked/.test(t), 'the address card says the price and what you hold', t.slice(0, 200));
}

// C5: the harbour ledger shows crates held against the next hull's price, read from the yard's own table.
{
  X.reset();
  X.state.cargoBanked = 3;
  const g = X.nextBoatGoal();
  check(/Charon/.test(g) && /20 crates/.test(g) && /17 to go/.test(g), 'the harbour ledger counts the crates to the next boat', JSON.stringify(g));
  X.state.cargoBanked = 25;
  check(/buy her now/.test(X.nextBoatGoal()), 'and says so when the crates are enough', JSON.stringify(X.nextBoatGoal()));
}

// C16: the dock line itself names the distance to the next boat.
{
  X.reset();
  X.state.cargoBanked = 3;
  const c = X.boatGoalClause();
  check(/Charon is 17 crates off/.test(c), 'the dockhands say how far the next boat is', JSON.stringify(c));
  X.state.cargoBanked = 19;
  check(/Charon is 1 crate off/.test(X.boatGoalClause()), 'and say one crate, not crates', JSON.stringify(X.boatGoalClause()));
  X.state.cargoBanked = 20;
  check(/Charon now, rated to 2400 m\./.test(X.boatGoalClause()) && /rated 2400 m/.test(X.nextBoatGoal()), 'both lines say how deep she is rated (C19)', JSON.stringify([X.boatGoalClause(), X.nextBoatGoal()]));
  check(/sell you the Charon now/.test(X.boatGoalClause()), 'and say when the yard will sell', JSON.stringify(X.boatGoalClause()));
}

// The sinkhole card, driven against the actual world rather than a faked flag.
X.setTips(true); X.reset();
let stoodOnOne = false;
outer:
for (let q = -14; q <= 14; q++) for (let r = -14; r <= 14; r++) {
  const t = X.tileAt(q, r);
  if (!t || t.poi !== 'opening') continue;
  X.state.q = q; X.state.r = r; X.state.currentDepth = 0;
  X.reveal(q, r);
  for (let i = 0; i < 6; i++) { X.turn(); if (X.shown.indexOf('floor') >= 0) { stoodOnOne = true; break outer; } }
}
check(stoodOnOne, 'and the sinkhole card fires over a real sinkhole in a real world',
  stoodOnOne ? 'found one and it fired' : 'NEVER FIRED — no opening in range, or the trigger is wrong');

//--- 5. ONCE, EVER -----------------------------------------------------------
console.log('\n--- 5. SAID ONCE AND NEVER AGAIN ---');
X.setTips(true); X.reset();
X.state.cargo = 3; X.state.berth = { q: 2, r: 2, d: 300, found: false }; X.state.currentDepth = 300;
for (let i = 0; i < 40; i++) X.turn();
const counts = {};
for (const id of X.shown) counts[id] = (counts[id] || 0) + 1;
const repeated = Object.keys(counts).filter(k => counts[k] > 1);
check(repeated.length === 0, 'forty turns and nothing repeats',
  repeated.length ? 'REPEATED: ' + repeated.join(', ') : X.shown.length + ' distinct cards');

//--- 6. THE SWITCH -----------------------------------------------------------
console.log('\n--- 6. THE SWITCH IN OPTIONS ---');
X.setTips(false); X.reset();
for (let i = 0; i < 12; i++) X.turn();
check(X.shown.length === 0, 'off means not one card', X.shown.length + ' shown with it off');
X.setTips(true); X.reset();
X.turn();
check(X.shown.length === 1, 'and on means it speaks again', X.shown.length + ' card');

//--- 7. IT DOES NOT TALK OVER ITSELF ----------------------------------------
console.log('\n--- 7. ONE THING ON SCREEN AT A TIME ---');
X.setTips(true); X.reset();
X.state.moves++; X.tick();          // a card is up and NOT dismissed
const upNow = X.shown.length;
X.state.moves++; X.tick();          // another turn while it is still up
check(X.shown.length === upNow, 'a second card never opens over the first',
  upNow + ' up, still ' + X.shown.length + ' after another turn');
X.closeBrief();

//--- 8. THE HOLD'S TIP COMES WITH THE FIRST CRATES, FROM ANYWHERE (C18) ----
console.log('\n--- 8. THE HOLD SPEAKS WHEN IT FIRST HOLDS SOMETHING ---');
X.setTips(true); X.reset(); X.state.tipsSeen = []; X.state.cargo = 0;
for (let i = 0; i < 4; i++) X.turn();
check(X.shown.indexOf('tip:port') < 0, 'an empty hold says nothing of the bank');
X.state.cargo = 2;
for (let i = 0; i < 6; i++) X.turn();
check(X.shown.indexOf('tip:port') >= 0, 'crates from no wreck at all bring the hold tip', X.shown.join(','));
X.state.cargo = 0; X.state.cargo = 4;
const before = X.shown.filter(i => i === 'tip:port').length;
for (let i = 0; i < 6; i++) X.turn();
check(X.shown.filter(i => i === 'tip:port').length === before, 'and it is said once');

console.log('\n' + (fail === 0 ? 'THE BRIEFINGS HOLD — ' + ok + ' checks' : fail + ' FAILED of ' + (ok + fail)));
process.exit(fail === 0 ? 0 : 1);
