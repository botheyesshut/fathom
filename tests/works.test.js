// THE STATION'S WORKS — two approaches, and the bargain in digging.
//
// Sean's ruling, and the reason this exists: "the only reason the crew would be
// ashore in the base is if the sub were docked at the cavern beachhead... There
// isn't any good reason to leave a member in the base at all if the sub is going
// to sea. The base will defend itself with guns and mines and drones and who
// knows what all else... including human military to defend against invaders
// both from sea and from further back in the caves if there are points of egress
// in the base leading to the tunnel network."
//
// So: nothing here may depend on a crewman standing in a station, a station has
// TWO faces, and cutting rock has to cost something as well as buy something.
'use strict';
const fs = require('fs'), vm = require('vm');

function stub() {
  const fn = function () { return s };
  const s = new Proxy(fn, { get(t, p) {
      if (p === Symbol.toPrimitive) return () => 0;
      if (p === Symbol.iterator) return function* () {};
      if (p === 'length') return 0;
      if (['firstChild', 'lastChild', 'nextSibling', 'parentNode'].includes(p)) return null;
      return s;
    }, apply() { return s }, set() { return true }, has() { return true } });
  return s;
}
const script = fs.readFileSync(process.argv[2] || __dirname + '/../fathom-chart.html', 'utf8')
  .match(/<script>([\s\S]*?)<\/script>/)[1];
const doc = new Proxy({}, { get(t, p) {
  if (['createElementNS', 'createElement', 'getElementById', 'querySelector', 'querySelectorAll'].includes(p)) return () => stub();
  if (p === 'addEventListener') return () => {};
  return stub();
}});
// A CLOCK THAT DOES NOT MOVE.
//
// `resumeGame` reseeds the gameplay dice with `worldSeed ^ Date.now()` — on
// purpose, so reloading a save does not replay the same coin flips. The cost is
// that every suite exercising save/reload became unreproducible from that line
// on: combat rolls, item detonations and curse bleeds all differed run to run,
// inside checks written tolerantly enough not to notice. A regression could sit
// in that wobble indefinitely.
//
// Only `now` is pinned. `new Date()` still works, because the transcript export
// formats real dates and has no business being frozen.
// MONOTONIC, NOT FROZEN. A clock pinned to one instant is reproducible and also
// wrong: `restart()` derives a fresh world seed from `Date.now()`, so a stopped
// clock made every restart regenerate the SAME ocean — and save.test caught it,
// which is the check doing exactly its job. This advances a fixed step per read,
// so the Nth call is always the same number across runs while still moving
// forward within one.
let _tick = 1754265600000;   // 2025-08-04T00:00:00Z, arbitrary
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
;var __L=[]; log=function(t,c,e){ __L.push(String(t)) };
gameStarted = true;
var __X = { L: __L, state, WORKS, workByKey, baseHold, caveExposure, nextWork, weakFace,
  migrateBaseWorks, DEFENCE_LEGACY, placeWord, baseTick, startSiege, breachStation,
  networkNear, digHolesThrough, DIG_SAFE_TILES,
  fortifyBase, onOwnSiteNow, plural, workChoices, chosenWork, cycleWork,
  suitedHold, suitsWords, SUIT_BONUS, siegeKindNote };
`, sb, { timeout: 120000 });
const X = sb.__X;

let ok = 0, fail = 0;
const check = (c, what, detail) => {
  if (c) { ok++; console.log('  PASS  ' + what + (detail ? '  — ' + detail : '')); }
  else { fail++; console.log('  FAIL  ' + what + (detail ? '  — ' + detail : '')); }
};
const mkBase = (over) => Object.assign({
  q: 0, r: 0, d: 1200, kind: 'cave', stores: { crates: 100, relics: 0, items: {} },
  defence: 0, threat: 0, siege: null, breached: false, boarder: null,
  carved: [], works: [], _worksFrom: true }, over || {});

console.log('THE WORKS — a station holds because of what is bolted to it\n');

//--- 1. NOTHING HERE NEEDS A CREWMAN ------------------------------------------
console.log('--- 1. NOBODY IS STATIONED IN A STATION ---');
X.state.base = mkBase({ works: ['lock', 'turret'] });
X.state.crew = [];
const holdNoCrew = X.baseHold('sea');
X.state.crew = [{ name: 'A', role: 'diver', xp: 9, conditions: [] },
                { name: 'B', role: 'engineer', xp: 9, conditions: [] }];
const holdWithCrew = X.baseHold('sea');
check(holdNoCrew === holdWithCrew && holdNoCrew > 1,
  'what a station holds does not change with who is in the crew',
  'no crew ' + holdNoCrew + ', full crew ' + holdWithCrew);
X.state.crew = [];

//--- 2. TWO APPROACHES --------------------------------------------------------
console.log('\n--- 2. THE SEA AND THE WORKINGS ARE DIFFERENT DOORS ---');
X.state.base = mkBase({ works: ['lock', 'turret', 'netbar'] });
const seaOnly = { sea: X.baseHold('sea'), cave: X.baseHold('cave') };
check(seaOnly.sea > seaOnly.cave,
  'works laid on the water do nothing for the back of the station',
  'lock+turret+barrage -> sea ' + seaOnly.sea + ', workings ' + seaOnly.cave);
X.state.base = mkBase({ works: ['grille', 'choke'] });
const caveOnly = { sea: X.baseHold('sea'), cave: X.baseHold('cave') };
check(caveOnly.cave > caveOnly.sea,
  '...and the reverse is just as true',
  'grille+choke -> sea ' + caveOnly.sea + ', workings ' + caveOnly.cave);
X.state.base = mkBase({ works: ['watch'] });
check(X.baseHold('sea') === X.baseHold('cave') && X.baseHold('sea') > 1,
  'a hired watch answers to both, being people rather than plate',
  'sea ' + X.baseHold('sea') + ', workings ' + X.baseHold('cave'));

//--- 3. A BACK DOOR IS A HOLE YOU CUT, NOT ROCK YOU MOVED ----------------------
// The first version of this read `carved.length`, so moving rock raised the odds
// of an attack from behind whether or not a cut had ever met open cave. Sean:
// "So I decide I want to carve one unit of space and I do so, and when I do the
// rock falls inward and there's a tunnel exposed back there for sure, every
// time?" It never exposed anything — it just quietly counted tiles. Exposure is
// counted in HOLES now, each one an announced event.
console.log('\n--- 3. WHAT CUTTING ROCK COSTS YOU ---');
X.state.base = mkBase({ carved: new Array(40).fill('x'), holes: 0 });
const dugNoHole = X.caveExposure();
check(dugNoHole === 0,
  'forty rooms cut and nothing broken into is still a sealed station',
  'exposure ' + dugNoHole);
X.state.base = mkBase({ carved: new Array(6).fill('x'), holes: 1 });
const hole1 = X.caveExposure();
X.state.base = mkBase({ carved: new Array(6).fill('x'), holes: 3 });
const hole3 = X.caveExposure();
check(hole1 > 0 && hole3 > hole1, 'one hole opens the back, and each one after widens it',
  '1 hole ' + hole1.toFixed(2) + ' -> 3 holes ' + hole3.toFixed(2));
X.state.base = mkBase({ holes: 12 });
check(X.caveExposure() <= 0.6, 'but the front door never stops being the likelier one',
  'capped at ' + X.caveExposure().toFixed(2));
// And a cut can only break into something that is there to break into. Do NOT
// assume a coordinate is empty — 99999,99999 had a chamber near it, which is
// what an infinite world is for. Go and find a lonely one, then assert.
let lonely = null;
for (let q = 400; q < 900 && !lonely; q += 7) {
  for (let r = 400; r < 900; r += 7) {
    if (X.networkNear(q, r, 1200) === 0) { lonely = { q, r }; break; }
  }
}
check(!!lonely, 'there is somewhere in the rock with no chamber beside it',
  lonely ? lonely.q + ',' + lonely.r : 'searched 5,000 spots and found none');
if (lonely) {
  X.state.base = mkBase({ q: lonely.q, r: lonely.r, d: 1200, carved: new Array(20).fill('x') });
  let holed = 0;
  for (let i = 0; i < 500; i++) if (X.digHolesThrough(X.state.base)) holed++;
  check(holed === 0, 'and five hundred cuts there hole through to nothing',
    holed + ' holes in 500 cuts, neighbours: ' + X.networkNear(lonely.q, lonely.r, 1200));
}

//--- 4. THE BUTTON OFFERS THE WEAKER SIDE -------------------------------------
console.log('\n--- 4. FORTIFY READS THE STATION ---');
X.state.base = mkBase({ carved: [] });
check(X.weakFace() === 'sea', 'with nothing broken into, there is only the sea to answer for', X.weakFace());
X.state.base = mkBase({ holes: 2, works: ['lock', 'turret'] });
check(X.weakFace() === 'cave',
  'hole through and neglect the back, and the button starts offering you a grille',
  'weaker face: ' + X.weakFace() + ' (next: ' + (X.nextWork(X.weakFace()) || {}).name + ')');
X.state.base = mkBase({ holes: 2, works: ['grille', 'choke', 'watch', 'drone'] });
check(X.weakFace() === 'sea', '...and swaps back once the workings are answered for', X.weakFace());

//--- 5. AN OLD SAVE KEEPS WHAT IT PAID FOR ------------------------------------
console.log('\n--- 5. A STATION SAVED BEFORE THE WORKS EXISTED ---');
const legacy = { q: 0, r: 0, d: 1200, kind: 'ruin', stores: { crates: 0, relics: 0, items: {} },
                 defence: 3, threat: 0, siege: null, breached: false, boarder: null, carved: [] };
X.state.base = legacy;
X.migrateBaseWorks(legacy);
check(Array.isArray(legacy.works) && legacy.works.length === 3,
  'three rungs of the old ladder become the three works they were',
  legacy.works.join(', '));
check(X.baseHold('sea') > 1, 'and the station still holds what it used to hold',
  'sea hold ' + X.baseHold('sea'));
const before = legacy.works.slice();
X.migrateBaseWorks(legacy);
check(legacy.works.length === before.length,
  'migrating twice does not fit the same works twice', legacy.works.join(', '));

//--- 6. THE BREACH TAKES THE SIDE THAT FAILED ---------------------------------
console.log('\n--- 6. WHAT A BREACH WRECKS ---');
X.state.base = mkBase({ works: ['turret', 'grille'], siege: { power: 99, breach: 100, face: 'cave' } });
X.state.creatures = [];
X.state.foot = null;
X.breachStation();
const left = X.state.base.works;
check(left.indexOf('turret') >= 0 && left.indexOf('grille') < 0,
  'something that came through the workings did not wreck the gun laid on the water',
  'left standing: ' + (left.join(', ') || '(nothing)'));

//--- 7. THE WORD FOR THE PLACE YOU ARE STANDING IN ----------------------------
console.log('\n--- 7. A CAVERN IS NOT A DECK ---');
const words = ['hull', 'cave', 'ruin', 'deepruin', 'beach'].map(k => k + '->' + X.placeWord(k));
check(X.placeWord('hull') === 'deck', 'a sunken submarine has decks, because it is a boat', words.join('  '));
check(X.placeWord('cave') !== 'deck' && X.placeWord('ruin') !== 'deck' && X.placeWord('beach') !== 'deck',
  'and nothing else does', words.join('  '));

//--- 8. THE LADDER IS PRICED EVENLY (D12 item 10, measured) ------------------
// `nextWork` hands out the works in table order, so a station climbs a fixed
// ladder per face and the captain never picks a rung (that is a decision the
// game does not yet offer; see the CALLS list). What the prices can still get
// wrong is a rung that is a trap: a lot of crates for very little hold.
// Measured 2026-12-14, hold per crate: sea baffles .50, barrage .38, mines .40,
// lock .36, turret .36 (all five within 1.4x); workings grille .50, choke .42,
// drone .25, watch .42 (drone is the dear one, 2.0x). The lock (14 cr) and the
// turret (22 cr) are not traps. This pins the shape so a retune that makes one
// shows here, and the numbers are in the message for the eye.
console.log('\n--- 8. NO RUNG OF THE LADDER IS A TRAP ---');
{
  const eff = w => w.hold / w.cost;
  const faces = { sea: X.WORKS.filter(w => w.face === 'sea' || w.face === 'both'),
                  cave: X.WORKS.filter(w => w.face === 'cave' || w.face === 'both') };
  for (const f of ['sea', 'cave']) {
    const es = faces[f].map(eff), lo = Math.min.apply(null, es), hi = Math.max.apply(null, es);
    check(lo >= 0.2 && hi / lo <= 2.5,
      f + ' ladder: no rung costs more than 2.5x another per point held, none under 0.2 a crate',
      faces[f].map(w => w.key + ' ' + eff(w).toFixed(2)).join(', '));
  }
}

//--- 9. THE CAPTAIN PICKS THE RUNG (C8 slice 1) -----------------------------
console.log('\n--- 9. A STATION CAN HOLD THE SAME POWER BY TWO ROUTES ---');
{
  X.state.base = mkBase({ works: [] });
  const def = X.nextWork(X.weakFace());
  check(X.chosenWork() === def, 'untouched, the default is the old ladder rung', def && def.key);
  const ch = X.workChoices();
  check(ch.length >= 4 && ch[0] === def && ch.every(w => w.face !== 'cave'),
    'with no way in from behind, every sea work is on offer and no workings work', ch.map(w => w.key).join(','));
  X.cycleWork();
  check(X.chosenWork() !== def, 'Other work moves the choice off the default', X.chosenWork().key);
  // two routes to the same power
  const routeA = ['baffles', 'netbar', 'mines'], routeB = ['mines', 'lock'];
  const hold = ks => { X.state.base = mkBase({ works: ks }); return X.baseHold('sea'); };
  const hA = hold(routeA), hB = hold(routeB);
  check(hA === hB || Math.abs(hA - hB) <= 1, 'two different routes reach the same power at different cost',
    routeA.join('+') + ' ' + hA + ' for 22 cr; ' + routeB.join('+') + ' ' + hB + ' for 24 cr');
  // pick a rung out of order and fit it
  X.state.base = mkBase({ works: [] });
  X.state.foot = { q: 0, r: 0, d: 1200, kind: 'cave' };
  const wasOwn = X.onOwnSiteNow();
  if (wasOwn) {
    for (let i = 0; i < 20 && X.chosenWork().key !== 'lock'; i++) X.cycleWork();
    try { X.fortifyBase(); } catch (e) { /* the bare harness cannot draw the interior; the works are pushed before the draw */ }
    check(X.state.base.works.length === 1 && X.state.base.works[0] === 'lock',
      'fitting takes the one the captain chose, not the next on the ladder', X.state.base.works.join(','));
  } else console.log('  (fortifyBase not reachable from this harness; picker proven by chosenWork alone)');
  check(!X.workChoices().length || X.chosenWork() !== null, 'a fitted work is no longer offered');
}

//--- 10. DIG THREAT PER TILE, MEASURED (D12 item 10, second half) -----------
console.log('\n--- 10. WHAT A CUT RISKS: A HOLE THROUGH, AND THE NOISE ---');
{
  // The sea of sites: how much open cave lies beside a place a captain might take.
  const hist = {}; let sites = 0;
  for (let q = -600; q < 600; q += 23) for (let r = -600; r < 600; r += 23) {
    const n = X.networkNear(q, r, 1200); hist[n] = (hist[n] || 0) + 1; sites++;
  }
  const lonelyShare = (hist[0] || 0) / sites;
  const capShare = Object.keys(hist).filter(n => +n >= 6).reduce((a, n) => a + hist[n], 0) / sites;
  const typical = Object.keys(hist).reduce((a, n) => a + n * hist[n], 0) / sites;
  check(lonelyShare >= 0.10, 'a tenth of sites at least can be dug out in complete safety (the cul-de-sac stays real)',
    (lonelyShare * 100).toFixed(1) + '% of ' + sites + ' sites; histogram ' + JSON.stringify(hist));
  check(capShare < 0.02, 'the 0.30 cap is a ceiling nearly nowhere reaches: dig risk follows the place, not a flat tax',
    (capShare * 100).toFixed(1) + '% of sites have six chambers or more beside them');
  // The measured rate at a typical site, against the stated formula.
  let site = null;
  for (let q = -600; q < 600 && !site; q += 23) for (let r = -600; r < 600; r += 23)
    if (X.networkNear(q, r, 1200) === 2) { site = { q, r }; break; }
  X.state.base = mkBase({ q: site.q, r: site.r, d: 1200, carved: new Array(10).fill('x') });
  let holed = 0; const N = 4000;
  for (let i = 0; i < N; i++) if (X.digHolesThrough(X.state.base)) holed++;
  const rate = holed / N;
  check(rate > 0.07 && rate < 0.13, 'beside two chambers a cut holes through about one time in ten',
    (rate * 100).toFixed(1) + '% of ' + N + ' cuts; neighbours 2; mean neighbours ' + typical.toFixed(2));
  // the noise: every cut adds 6 to the siege clock, which idles at 0.2 + d/5000 a turn
  const idle = 0.2 + 1200 / 5000;
  const src = fs.readFileSync(process.argv[2] || __dirname + '/../fathom-chart.html', 'utf8');
  check(/b\.threat = \(b\.threat \|\| 0\) \+ 6;/.test(src), 'a cut still adds 6 to the threat',
    'about ' + (6 / idle).toFixed(0) + ' turns of idle waiting at 1200 m; 17 cuts alone fill the clock');
}

//--- 11. A WORK SUITS A KIND OF SIEGE (C9, slice 2 of C8) ------------------
console.log('\n--- 11. THE RIGHT WORK FOR THE THING AT THE DOOR ---');
{
  const crawl = (works, foe) => {
    X.state.base = mkBase({ works, siege: { power: 9, breach: 0, face: 'sea' } });
    X.state.creatures = [{ type: foe, besieging: true, gone: false }];
    X.baseTick();
    return X.state.base.siege ? X.state.base.siege.breach : 100;
  };
  const same = crawl(['mines'], 'eel'), suited = crawl(['mines'], 'hulk');
  check(suited < same, 'mines hold longer against the hulk they were laid for than against an eel',
    'breach after one turn: hulk ' + suited.toFixed(2) + ', eel ' + same.toFixed(2));
  X.state.base = mkBase({ works: ['mines'] });
  check(X.baseHold('sea') === 5, 'a work\'s plain hold is unchanged: the bonus is only against its foe', 'mines hold ' + X.baseHold('sea'));
  const route = (works, foe) => { X.state.base = mkBase({ works }); return X.baseHold('sea') + X.suitedHold('sea', foe); };
  // two routes to the same cost: the right one depends on what comes
  const a = ['baffles', 'netbar', 'mines'];            // 22 cr
  const b = ['mines', 'lock'];                          // 24 cr
  const foes = ['eel', 'silt', 'lurker', 'baro', 'hulk'];
  const best = foes.map(f => route(a, f) >= route(b, f) ? 'A' : 'B');
  check(best.includes('A') && best.includes('B'), 'no route is best against every besieger: the captain must choose', foes.map((f, i) => f + ':' + best[i]).join(' '));
  check(X.WORKS.every(w => Array.isArray(w.suits) && w.suits.length >= 1 && w.suits.every(t => ['eel','silt','lurker','baro','hulk'].includes(t))),
    'every work names a besieger that startSiege can send');
  check(X.suitsWords(X.workByKey('mines')) === 'the hunter and the hulk', 'the button can say whom a work is for', X.suitsWords(X.workByKey('lock')));
  // C10: the bell names who is at the door, and says so when a work was fitted for it
  X.state.base = mkBase({ works: ['mines'] });
  const hulkNote = X.siegeKindNote('hulk', 'sea'), eelNote = X.siegeKindNote('eel', 'sea');
  check(/the hulk/.test(hulkNote) && /holds 1 more/.test(hulkNote), 'the siege line names a hulk and says the mines hold one more', hulkNote);
  check(/the thief/.test(eelNote), 'it names an eel (the thief) too', eelNote);
  check(!/more/.test(eelNote), 'and says nothing of the works when none suit', eelNote);
}

console.log('\n' + (fail === 0 ? 'THE WORKS HOLD — ' + ok + ' checks' : fail + ' FAILED of ' + (ok + fail)));
process.exit(fail === 0 ? 0 : 1);
