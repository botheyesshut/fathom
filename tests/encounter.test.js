// THE ENCOUNTER, IN CARDS. `node tests/encounter.test.js`
//
// Sean, 2026-10-02: "We'll have pop-up cards like Pirates! used ... make the
// decisions 'approach the vessel' and 'slip away.' If user approaches, have a
// slightly different animation suitable to match the new information gained,
// which will include the apparent faction of the craft, its likely armaments,
// and the user's current relationship to that faction ... If the faction is
// angry at the user, the captain should be informed that the NPC ship is
// 'coming about, sir.' The user should get one more chance to evade, this one
// somewhat diminished, before combat ensues."
//
// The cards are a front end on rules that were already here — a sighting that
// does not name her, colours read by closing, a hunter that comes for you, an
// attack with return fire — so what this file holds is the FLOW, and the three
// numbers it added:
//
//   1. A sail sighted on the surface puts a card on the table, with the bare
//      hull on it and two choices. Under water it does not.
//   2. Slipping away always works on a hull that means no harm or has not seen
//      you; three times in four on one that has.
//   3. A hunter does not turn before the card is answered, and when she turns
//      the Mate says "coming about, sir".
//   4. Breaking away after that works two times in five — the thinner chance.
//   5. Approach is a chase on the chart, and ends in her colours: whose she is,
//      her guns, your standing, and the Mate's arithmetic.
//   6. The action is the old attack, a round at a time, and diving out of it
//      costs one salvo.
//   7. Every hull a fleet can sail has both pictures.
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');

function mk() { const fn = function () { return s }; const s = new Proxy(fn, { get(t, p) {
  if (p === Symbol.toPrimitive) return () => 0; if (p === Symbol.iterator) return function* () {};
  if (p === 'length') return 0; if (['firstChild','lastChild','nextSibling','parentNode'].includes(p)) return null;
  if (p === 'classList') return { add(){}, remove(){}, contains(){return false}, toggle(){return false} };
  if (p === 'style') return {}; return s; }, apply(){return s}, set(){return true}, has(){return true}, construct(){return s} }); return s; }
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, '..', 'fathom-chart.html'), 'utf8');
const script = src.match(/<script>([\s\S]*?)<\/script>/)[1];
const pingEl = { value: '3', max: '5', addEventListener: () => {}, disabled: false, textContent: '' };
const doc = new Proxy({}, { get(t, p) {
  if (['createElementNS','createElement','querySelector','querySelectorAll'].includes(p)) return () => mk();
  if (p === 'getElementById') return id => id === 'ping-power' ? pingEl : mk();
  if (p === 'addEventListener') return () => {}; return mk(); } });
// MONOTONIC, NOT FROZEN — see save.test.js for why a stopped clock is wrong here.
let clock = 1754265600000; const mem = {}; const L = [];
const FrozenDate = new Proxy(Date, { get(t, p) { return p === 'now' ? () => (clock += 1000) : t[p]; } });
const sb = { console: { log(){}, warn(){}, error(){} }, Math, JSON, Date: FrozenDate, Array, Object, Map, Set, String, Number, Boolean, Symbol, parseInt, parseFloat, isNaN, isFinite,
  setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {}, requestAnimationFrame: () => 0, cancelAnimationFrame: () => {},
  performance: { now: () => (clock += 1000) }, document: doc, navigator: { userAgent: 'node' },
  localStorage: { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v) }, removeItem: k => { delete mem[k] } },
  addEventListener: () => {}, removeEventListener: () => {}, location: { href: '', protocol: 'http:', hostname: 'node', reload: () => {} },
  matchMedia: () => ({ matches: false, addEventListener: () => {}, addListener: () => {} }), alert: () => {} };
sb.window = sb; sb.globalThis = sb; sb.self = sb; sb.__L = L; vm.createContext(sb);
vm.runInContext(script + [
  ';gameStarted = true; tipsOn = false;',
  'const __log0 = log; log = function (t, c, e) { __L.push({ t: String(t), c: c || "", e: e || "" }); return __log0.apply(this, arguments); };',
  // An ocean, and then a boat alone in the middle of a stretch of it: no harbours
  // to send traffic, nothing in the water, a named Mate, three fish in the racks.
  'function __world(s) { worldSeed = s; interiorSalt = ":" + s; interiorCache.clear(); rng = mulberry32(s); resetWorldCaches(); spawnedChunks.clear(); tileAt(0, 0); }',
  'function __openSea() { for (let k = 14; k < 60; k += 3) for (const [dq, dr] of [[-1,0],[0,-1],[1,-1],[-1,1]]) { const q = dq * k, r = dr * k; let ok = true;',
  '  for (let a = -12; a <= 12 && ok; a++) for (let b = Math.max(-12, -a - 12); b <= Math.min(12, -a + 12); b++) { const t = tileAt(q + a, r + b); if (!t || t.wall || !cells.has(cellKey(q + a, r + b, 0))) { ok = false; break; } }',
  '  if (ok) return { q, r }; } return null; }',
  'function __boat(q, r) {',
  '  revealed.clear(); visited.clear(); ports.clear(); state.creatures = []; state.threats = []; state.ships = []; state.enclaves = []; state.leads = [];',
  '  state.poisFound = []; state.items = {}; state.fits = {}; state.relics = 0; state.foot = null; state.hunt = null; state.travel = null; state.autoTarget = null; state.passage = null;',
  '  state.standing = {}; state.allies = []; state.commission = null; state.hailed = []; state.cargo = 0;',
  '  state.alive = true; state.moves = 100; activeSubKey = "erebus"; state.hull = SUBS.erebus.hull; state.air = SUBS.erebus.air; state.water = 100;',
  '  state.torpedoes = 3; state.armament = "harpoon";',
  '  state.crew = [{ name: "Osei", role: "ear", xp: 2, conditions: [], nerve: 70 }, { name: "Ito", role: "hand", xp: 0, conditions: [], nerve: 70 }];',
  '  state.q = q; state.r = r; state.currentDepth = 0; cardNow = null; cardHold = false; introduced.clear();',
  '  for (let a = -3; a <= 3; a++) for (let b = Math.max(-3, -a - 3); b <= Math.min(3, -a + 3); b++) revealAt(q + a, r + b, 0);',
  '}',
  // A hull put on the water by hand, off the boat\'s own quarter, bound away across her bows.
  'function __ship(hull, culture, dist, id, away) { const st = shipStats(culture, hull);',
  '  const sh = { id: id || ("t" + Math.random()), hull: hull, culture: culture, q: state.q + (away ? dist : -dist), r: state.r, toQ: state.q + 60, toR: state.r - 30,',
  '    fromName: "Somewhere", toName: "Elsewhere", hp: st.hull, prog: 0, seen: false, followed: false };',
  '  state.ships.push(sh); ports.clear(); return sh; }',
  'function __card() { return cardNow; }',
  'const __rand0 = rand; function __rand(v) { rand = v == null ? __rand0 : (() => v); }',
  'function __signalButton() { sailTap(); }',
  'function __floor(q, r) { const run = cellRun(q, r, 0); return run ? run.floor : null; }',
  'function __stack(q, r) { return (cellPois.get(hexKey(q, r)) || []).map(p => ({ d: p.d, type: p.type, sunk: !!p.sunk })); }',
  'function __interior(q, r, d) { const ch = interiorAt(q, r, d, "hull"); return { crates: [...ch.tiles.values()].filter(t => t.loot === "crate").length, dweller: !!ch.dweller }; }',
  'function __followRec() { return followRec; }',
  'function __followDeep(w, safe) { const s0 = safeDepthNow; safeDepthNow = () => safe; followRec = w; followIdx = 0; let n = 0; while (followRec && n++ < 100) followStep(); safeDepthNow = s0; return state.currentDepth; }',
  'function __saveKey() { return SAVE_KEY; }',
  'function __reloadLays(w) { resetWorldCaches(); state.sunk = []; resumeGame(loadSave()); tileAt(w.q, w.r); return { sunk: state.sunk.length, laid: (cellPois.get(hexKey(w.q, w.r)) || []).some(p => p.d === w.d && p.sunk) }; }',
  'function __tips(v) { tipsOn = v; }',
  'function __briefOpen() { return briefOpen; }',
  'function __eyeStep(g) { return eyeStep({ q: g.q, r: g.r }); }',
  'function __storm(n) { const r0 = rainHere; rainHere = () => true; const h0 = state.hull; let whole = true; for (let i = 0; i < n; i++) { state.moves++; stormTick(); whole = whole && Number.isInteger(state.hull); } rainHere = r0; return { from: h0, to: state.hull, whole: whole }; }',
  'function __still(n) { const r0 = rainHere; rainHere = () => false; state.still = true; state.water = 10; const a0 = state.air; let whole = true; for (let i = 0; i < n; i++) { state.moves++; waterTick(); whole = whole && Number.isInteger(state.air); } rainHere = r0; state.still = false; return { from: a0, to: state.air, whole: whole }; }',
  'function __labels() { return cardNow ? cardNow.choices.map(c => c.label) : []; }',
  'function __pick(label) { const i = cardNow ? cardNow.choices.findIndex(c => c.label === label) : -1; if (i < 0) return false; cardPick(i); return true; }',
  'function __body() { return cardNow ? cardNow.body.join(" ").replace(/<[^>]+>/g, " ") : ""; }',
  'function __turn() { ports.clear(); state.moves++; shipsTick(); }',
  'function __chase() { let n = 0; while (state.travel && n++ < 60) { ports.clear(); travelStep(); } return n; }',
  'function __pairs() { const out = []; for (const cu in FLEETS) for (const h in FLEETS[cu].mix) out.push([cu, h]); return out; }',
  'var __X = { state, shipsTick, shipHunting, shipMeansHarm, shipStats, shipScenes, vpPaint, hexDistance, standingBand, nudgeStanding, attackFromButton, closeOnShip,',
  '  VP_SCENES, CULT_MARK, HULLS, CULTURES, SLIP_ODDS, BREAK_ODDS, WEAPONS, changeDepth, activeSub, gunsSeen, spawnCreature, rivalInReach, rivalHostileNow: rivalHostile, wait, pingPower, DC_REACH: typeof DC_REACH === \'undefined\' ? 0 : DC_REACH, dcReach: typeof dcReach === \'undefined\' ? (() => -1) : dcReach };',
].join('\n'), sb, { timeout: 600000 });
const X = sb.__X, S = X.state;

let ok = 0, fail = 0;
const check = (c, what, d) => {
  if (c) { ok++; console.log('  PASS  ' + what + (d ? '  — ' + d : '')); }
  else { fail++; console.log('  FAIL  ' + what + (d ? '  — ' + d : '')); }
};
const said = () => L.map(l => l.t);
const dist = (sh) => X.hexDistance(sh, { q: S.q, r: S.r });
const kind = () => (sb.__card() || {}).kind || null;

console.log('THE ENCOUNTER, IN CARDS — a front end on the sea that was already there\n');

sb.__world(20261002 + 9173);
const sea = sb.__openSea();
if (!sea) { console.log('  FAIL  no stretch of open sea in this world to stage it on'); process.exit(1); }
const fresh = () => { sb.__boat(sea.q, sea.r); L.length = 0; };

//--- 1. SAIL HO ---------------------------------------------------------------
console.log('--- 1. A SAIL SIGHTED PUTS A CARD ON THE TABLE ---');
fresh();
let sh = sb.__ship('merchant', 'mariners', 6);
X.shipsTick();
let c = sb.__card();
check(kind() === 'sail', 'a sail sighted on the surface opens a card', c ? c.title : 'no card');
check(!!c && c.scene === 'shipmerchant' && !c.flag, 'with the bare hull on it — her class by her lines, nobody’s colours', c ? c.scene + ', flag ' + c.flag : '');
check(sb.__labels().join(' | ') === 'Approach the vessel | Slip away', 'and the two decisions he asked for by name', sb.__labels().join(' | '));
check(/Sail ho, sir/.test(sb.__body()) && !/Mariner|carrying trade/i.test(sb.__body()), 'the Mate reports it, and the card does not say whose she is', sb.__body().slice(0, 80));
fresh();
X.changeDepth(X.activeSub().diveStep);
sh = sb.__ship('merchant', 'mariners', 3);
X.shipsTick();
check(S.currentDepth > 0 && !sb.__card(), 'under water a hull is screws on the sonar, and no card', said().filter(t => /Screws/.test(t))[0] || 'nothing heard');

//--- 2. SLIP AWAY ---------------------------------------------------------------
console.log('\n--- 2. SLIP AWAY: THE FIRST CHANCE, AND THE GOOD ONE ---');
fresh();
sh = sb.__ship('merchant', 'mariners', 6);
X.shipsTick();
sb.__pick('Slip away');
check(sh.evaded === true && !sb.__card(), 'a hull that means no harm is simply left behind', 'card closed');

const angry = () => { S.standing = { libertines: -80 }; };
// A Con-Fed warship that hunts you, sighted at nine (she steps in from ten as she is sighted): outside her lookouts (eight).
let got = 0;
for (let i = 0; i < 40; i++) { fresh(); angry(); sh = sb.__ship('naval', 'libertines', 10); X.shipsTick(); sb.__pick('Slip away'); if (sh.evaded && !sh.chasing) got++; }
check(got === 40, 'from a hunter who has not seen you yet, it cannot fail', got + ' of 40 at nine hexes, her lookouts reaching ' + X.shipStats('libertines', 'naval').ear);
// The same hull at five: she has you in her glass.
let slipped = 0, about = 0; const N = 400;
for (let i = 0; i < N; i++) { fresh(); angry(); sh = sb.__ship('naval', 'libertines', 5); X.shipsTick(); sb.__pick('Slip away'); if (sh.evaded) slipped++; else if (kind() === 'about' && sh.chasing) about++; }
check(Math.abs(slipped / N - X.SLIP_ODDS) < 0.07 && slipped + about === N, 'inside her lookouts it works three times in four, and the fourth time she turns',
  slipped + ' slipped, ' + about + ' came about, of ' + N + ' (' + Math.round(100 * slipped / N) + '% against ' + Math.round(100 * X.SLIP_ODDS) + '%)');

//--- 3. COMING ABOUT ------------------------------------------------------------
console.log('\n--- 3. "SHE IS COMING ABOUT, SIR" ---');
fresh(); angry();
sh = sb.__ship('naval', 'libertines', 5);
X.shipsTick();
check(kind() === 'sail' && !sh.chasing, 'a hunter does not turn on the tick she is sighted: the captain gets the card first', 'chasing: ' + !!sh.chasing);
// The card is never answered and a turn goes by: now she may.
sb.cardNow = null; L.length = 0;
sb.__turn();
check(sh.chasing === true && kind() === 'about', 'left alone, she comes about on the next turn', kind());
check(said().some(t => /coming about, sir/.test(t)), 'and the Mate says it in the words asked for', said().filter(t => /coming about/.test(t))[0]);
check(/No colours yet/.test(sb.__body()) && !/Con-Fed/i.test(sb.__body()), 'at five hexes there are no colours to read, and the card names nobody', sb.__body().slice(0, 100));
check(sb.__labels().join(' | ') === 'Stand and fight | Break away', 'two answers: stand, or one more chance', sb.__labels().join(' | '));
fresh(); angry(); S.torpedoes = 0; S.armament = null;
sh = sb.__ship('naval', 'libertines', 5); X.shipsTick(); sb.cardNow = null; sb.__turn();
check(sb.__labels().join(' | ') === 'Break away', 'a boat with nothing to shoot is not offered a fight', sb.__labels().join(' | '));

//--- 4. BREAK AWAY ----------------------------------------------------------------
console.log('\n--- 4. BREAK AWAY: THE SECOND CHANCE, AND THE THIN ONE ---');
let broke = 0, caught = 0, hurt = 0;
for (let i = 0; i < N; i++) {
  fresh(); angry();
  sh = sb.__ship('naval', 'libertines', 5); X.shipsTick(); sb.cardNow = null; sb.__turn();
  const hull0 = S.hull;
  sb.__pick('Break away');
  if (sh.evaded && kind() === 'result') broke++;
  else if (kind() === 'action') { caught++; if (S.hull < hull0 && dist(sh) <= 1) hurt++; }
}
check(Math.abs(broke / N - X.BREAK_ODDS) < 0.07 && broke + caught === N, 'it works two times in five — a thinner chance than the first',
  broke + ' broke away, ' + caught + ' caught, of ' + N + ' (' + Math.round(100 * broke / N) + '% against ' + Math.round(100 * X.BREAK_ODDS) + '%)');
check(caught > 0 && hurt === caught, 'and caught means she is alongside with her first salvo already in the hull', hurt + ' of ' + caught);
check(X.BREAK_ODDS < X.SLIP_ODDS, 'the second chance is the smaller one', X.BREAK_ODDS + ' against ' + X.SLIP_ODDS);

//--- 5. APPROACH, AND HER COLOURS ---------------------------------------------------
console.log('\n--- 5. APPROACH: A CHASE ON THE CHART, AND THEN HER COLOURS ---');
fresh();
sh = sb.__ship('merchant', 'confluence', 6, 'liner1');
X.shipsTick();
const moves0 = S.moves, at0 = S.q + ',' + S.r;
sb.__pick('Approach the vessel');
check(!sb.__card() && S.travel && S.travel.chase === 'liner1', 'approaching puts the card away and the helm on her', 'course is a chase: ' + !!(S.travel && S.travel.chase));
sb.__chase();
c = sb.__card();
check(kind() === 'colours' && dist(sh) <= 2 && S.moves > moves0 && (S.q + ',' + S.r) !== at0, 'she is run down a hex and a turn at a time, and the card comes up in reach',
  'at ' + dist(sh) + ' hexes after ' + (S.moves - moves0) + ' turns');
check(!!c && c.scene === 'lineMerchant' && c.flag === 'confluence', 'and now it is HER picture: the same hull in her owner’s paint', c ? c.scene + ', flying ' + c.flag : '');
const body = sb.__body();
check(/Long Line/.test(body), 'the apparent faction', (body.match(/Her colours\s+([^.]*\.?)/) || [])[0]);
check(/Her passage\s+Out of Somewhere, bound for Elsewhere\./.test(body), 'A7: HER COLOURS names where she sailed from and where she is bound', (body.match(/Her passage[^.]*\./) || ['absent'])[0]);
check(body.indexOf(X.gunsSeen(X.shipStats('confluence', 'merchant'))) >= 0, 'her likely armament, as a lookout would say it', X.gunsSeen(X.shipStats('confluence', 'merchant')));
check(/Standing\s+Nobody to them/.test(body), 'and how you stand with her people', (body.match(/Standing\s+[^.]*\./) || [])[0]);
check(/fish would sink her; we carry 3/.test(body) && /of our hull a salvo/.test(body), 'with the Mate’s arithmetic, for a captain who has never fought one', (body.match(/Osei:[^”]*”/) || [])[0]);
check(sb.__labels().join(' | ') === 'Hail her | Attack her | Leave her be', 'three things to do about a hull that means no harm', sb.__labels().join(' | '));
const st0 = X.standingBand('confluence').key;
sb.__pick('Hail her');
check(kind() === 'result' && (S.hailed || []).includes('liner1') && sb.__labels().join() === 'Carry on', 'hailing her gives the news on a card, once', sb.__card().title);
sb.__pick('Carry on');
X.closeOnShip();
check(kind() === 'colours' && sb.__labels().indexOf('Hail her') < 0, 'and the Close button is the same door: her colours again, with nothing left to ask her', sb.__labels().join(' | '));
// A courier cannot be caught.
fresh();
sh = sb.__ship('courier', 'mariners', 5, 'fast', true);            // already past, and going away
X.shipsTick(); L.length = 0;
sb.__pick('Approach the vessel'); sb.__chase();
check(!sb.__card() && !S.travel && said().some(t => /legs of you|out of sight/.test(t)), 'a faster hull is not run down: the chase ends and says why', said().filter(t => /legs|sight/.test(t))[0]);

//--- 6. THE ACTION ------------------------------------------------------------------
console.log('\n--- 6. THE ACTION: THE OLD ATTACK, A ROUND AT A TIME ---');
fresh();
sh = sb.__ship('merchant', 'confluence', 2, 'prize');
X.shipsTick(); sb.__pick('Approach the vessel');
check(kind() === 'colours', 'in reach already, approaching is just reading her colours');
const hp0 = sh.hp, stand0 = (S.standing.confluence || 0);
sb.__pick('Attack her');
check(kind() === 'action' && sh.hp === hp0 && (S.standing.confluence || 0) === stand0, 'choosing to attack opens the action and fires nothing yet', 'her hull ' + sh.hp + ', standing ' + (S.standing.confluence || 0));
check(sb.__labels()[0] === 'Fire a torpedo' && sb.__labels()[1] === 'Dive out from under her', 'fire, or leave', sb.__labels().join(' | '));
const fish0 = S.torpedoes, hull0 = S.hull;
sb.__pick('Fire a torpedo');
check(sh.hp < hp0 && S.torpedoes === fish0 - 1 && (S.standing.confluence || 0) === stand0 - 35, 'one round: the fish goes, it hurts her, and her people are told', 'her hull ' + hp0 + ' -> ' + sh.hp + ', standing ' + (S.standing.confluence || 0));
check(S.hull < hull0 && kind() === 'action', 'she is armed and still afloat, so she answers', 'our hull ' + hull0 + ' -> ' + S.hull);
const hull1 = S.hull, depth0 = S.currentDepth;
sb.__pick('Dive out from under her');
check(kind() === 'result' && sh.evaded && S.hull < hull1, 'diving out of it costs one salvo', 'hull ' + hull1 + ' -> ' + S.hull);
check(S.currentDepth > depth0 && !X.shipHunting(sh), 'and then the boat is under, and she has lost it', S.currentDepth + ' m');
// To the end.
fresh(); S.torpedoes = 9;
sh = sb.__ship('merchant', 'mariners', 2, 'fat');
X.shipsTick(); sb.__pick('Approach the vessel'); sb.__pick('Attack her');
let rounds = 0;
while (kind() === 'action' && rounds++ < 12) sb.__pick('Fire a torpedo');
check(kind() === 'result' && sb.__card().title === 'She is gone' && S.cargo > 0 && !S.ships.includes(sh), 'fired on until she sinks, her hold comes aboard and the card says she is gone',
  rounds + ' fish, ' + S.cargo + ' crates');
// The Attack button is the same door.
fresh();
sh = sb.__ship('merchant', 'mariners', 2, 'btn'); sh.known = true; sh.seen = true;
const hpB = sh.hp;
X.attackFromButton();
check(kind() === 'action' && sh.hp === hpB, 'the Attack button opens the action; it no longer fires the first shot by itself', 'her hull still ' + sh.hp);
// Stand and fight: she comes to you, and the first shot is yours.
fresh(); angry();
sh = sb.__ship('destroyer', 'libertines', 6, 'dd'); X.shipsTick(); sb.cardNow = null; sb.__turn();
const m0 = S.moves;
sb.__pick('Stand and fight');
check(kind() === 'action' && dist(sh) <= 2 && S.moves > m0, 'standing to fight, the sea is wound on until she is in reach', 'at ' + dist(sh) + ' after ' + (S.moves - m0) + ' turns');
// An evaded hull stays evaded.
fresh(); angry();
sh = sb.__ship('naval', 'libertines', 4); sh.evaded = true; X.shipsTick(); sb.cardNow = null;
let turned = false;
for (let i = 0; i < 25; i++) { sb.__turn(); if (sh.chasing) turned = true; }
check(!turned, 'a hull that has lost you has lost you: twenty-five turns in her water and she never turns');

//--- 7. THE PICTURES ----------------------------------------------------------------
console.log('\n--- 7. EVERY HULL A FLEET CAN SAIL HAS BOTH PICTURES ---');
const pairs = sb.__pairs();
const missing = pairs.filter(([cu, h]) => { const sc = X.shipScenes({ culture: cu, hull: h }); return !X.VP_SCENES[sc.far] || !X.VP_SCENES[sc.near]; });
check(pairs.length >= 8 && missing.length === 0, 'the bare hull at a distance and the owner’s own up close, for all ' + pairs.length, missing.map(p => p.join(' ')).join(', ') || 'none missing');
const sc = X.shipScenes({ culture: 'libertines', hull: 'destroyer' });
const far = X.vpPaint(sc.far, null), near = X.vpPaint(sc.near, 'libertines');
check(far !== near && near.indexOf(X.CULT_MARK.libertines) >= 0, 'and they are different pictures: up close she flies her people’s device',
  'the Con-Fed’s ' + X.CULT_MARK.libertines + ' at the masthead');


//--- 8. ANOTHER BOAT, UNDER WATER ---------------------------------------------------
console.log('\n--- 8. THE SIGNAL BUTTON OPENS A CARD FOR A BOAT UNDER WATER ---');
fresh();
X.changeDepth(X.activeSub().diveStep);
X.spawnCreature('rival', S.q + 1, S.r, S.currentDepth);
const rv = S.creatures[S.creatures.length - 1];
rv.culture = 'mariners'; rv.boat = 'Kittiwake'; rv.revealTurns = 3;
check(X.rivalInReach() === rv, 'a boat alongside is in reach of the Signal button');
sb.__signalButton();
check(kind() === 'rival' && !!sb.__card() && sb.__card().scene === 'rival', 'pressing it puts her card up, with her picture on it', kind() || 'no card');
check(sb.__labels().join(' | ') === 'Signal her | Leave her be', 'and two choices', sb.__labels().join(' | '));
check(S.hailed.indexOf(rv.id) < 0, 'nothing has been signalled until the captain says so');
check(!/Kittiwake|Mariner/i.test(sb.__body()), 'and the card does not name her', sb.__body().slice(0, 70));
sb.__pick('Signal her');
check(kind() === 'result' && S.hailed.indexOf(rv.id) >= 0 && /Lamp to lamp/.test(sb.__body()), 'Signal her is the old hail: her name, her people, on the card', sb.__body().slice(0, 70));
// D2 slice 2: once she has been signalled the picture is hers — her people's ink on the hull.
const rc = sb.__card();
check(rc.scene === 'rivalOwned' && rc.flag === 'mariners', 'and the result card paints her in her own people\'s paint', rc.scene + ' / ' + rc.flag);
const inkOf = (flag) => X.vpPaint('rivalOwned', flag);
check(!!X.VP_SCENES.rivalOwned && inkOf('mariners') !== inkOf('libertines') && inkOf('mariners') !== X.vpPaint('rival', null), 'her paint differs by people, and from the unsignalled boat');
sb.__pick('Carry on');
check(!sb.__card(), 'and Carry on closes it');
sb.__signalButton();
check(sb.__labels().join(' | ') === 'Leave her be', 'a boat already signalled offers only to leave her', sb.__labels().join(' | '));
check(sb.__card().scene === 'rivalOwned' && sb.__card().flag === 'mariners', 'and her card now carries her people\'s paint', sb.__card().scene + ' / ' + sb.__card().flag);

//--- 9. A HOSTILE BOAT UNDER WATER COMES ABOUT (D5) ---------------------------------
console.log('\n--- 9. SHE IS COMING ABOUT, ONE DECK DOWN ---');
const hostileBoat = () => {
  fresh(); sb.__card() && sb.__pick('Carry on');
  X.changeDepth(X.activeSub().diveStep);
  S.standing = { libertines: -80 };
  X.spawnCreature('rival', S.q + 1, S.r, S.currentDepth);
  const b = S.creatures[S.creatures.length - 1];
  b.culture = 'libertines'; b.boat = 'Marguerite'; b.torps = 3; b.reload = 0; b.hull = 20; b.hostile = false; b.shy = false;
  return b;
};
let hb = hostileBoat();
check(X.rivalInReach() === hb, 'a hostile boat alongside is in reach');
sb.__signalButton(); sb.__pick('Signal her');
check(kind() === 'about', 'signalling a boat that is hostile opens COMING ABOUT, not the result card', kind() || 'no card');
check(sb.__card().title === 'She is coming about' && sb.__card().scene === 'rivalOwned' && sb.__card().flag === 'libertines', 'titled, and drawn in her colours', sb.__card().title + ' / ' + sb.__card().scene + ' / ' + sb.__card().flag);
check(/not talking to you/.test(sb.__body()) && /coming about/.test(sb.__body()) && /four in ten/.test(sb.__body()), 'the body is the hail\u2019s own line, then the Mate, then the odds', sb.__body().slice(0, 80));
check(sb.__labels().join(' | ') === 'Fire first | Break away', 'with fish in the racks: Fire first, Break away', sb.__labels().join(' | '));
check(sb.__card().choices[0].sub.indexOf(S.torpedoes + ' in the racks') === 0, 'Fire first says how many are in the racks', sb.__card().choices[0].sub);
const t0 = S.torpedoes, h0 = hb.hull;
sb.__pick('Fire first');
check(S.torpedoes === t0 - 1 && (hb.hull < h0 || hb.gone), 'Fire first sends a torpedo at her and dents her', 'racks ' + t0 + ' -> ' + S.torpedoes + ', her hull ' + h0 + ' -> ' + hb.hull);
check(kind() === 'result' && /torpedo/i.test(sb.__body()), 'and the result card carries the lines since', sb.__body().slice(0, 60));
sb.__pick('Carry on');
// unarmed: only Break away, and primary
hb = hostileBoat(); S.torpedoes = 0; S.armament = null;
sb.__signalButton(); sb.__pick('Signal her');
check(sb.__labels().join(' | ') === 'Break away' && sb.__card().choices[0].primary, 'with nothing in the racks only Break away is offered', sb.__labels().join(' | '));
sb.__rand(0.0);
sb.__pick('Break away'); sb.__rand(null);
check(kind() === 'result' && sb.__card().title === 'She has lost you' && !X.rivalHostileNow(hb) && hb.alert === 0, 'a break won leaves her no longer hostile, alert gone', 'hostile ' + X.rivalHostileNow(hb) + ', alert ' + hb.alert);
sb.__pick('Carry on');
hb = hostileBoat(); S.torpedoes = 0; S.armament = null;
sb.__signalButton(); sb.__pick('Signal her');
S.threats = [];
sb.__rand(0.99);
sb.__pick('Break away'); sb.__rand(null);
check(kind() === 'result' && sb.__card().title === 'She has you' && S.threats.some(t => t.from === hb.id), 'a break lost puts her torpedo in the water', 'threats from her: ' + S.threats.filter(t => t.from === hb.id).length);
sb.__pick('Carry on');
// a friendly boat still gets the old result card
fresh(); X.changeDepth(X.activeSub().diveStep); S.standing = {};
X.spawnCreature('rival', S.q + 1, S.r, S.currentDepth);
const fb = S.creatures[S.creatures.length - 1]; fb.culture = 'mariners'; fb.boat = 'Kittiwake';
sb.__signalButton(); sb.__pick('Signal her');
check(kind() === 'result', 'a boat with no quarrel with you still gets the plain Signalled card', kind() || 'no card');

//--- D8. A DESTROYER FOLLOWS YOU DOWN, NOT FAR -------------------------------
console.log('\n--- D8. ONE PASS OVERHEAD, AND ONLY SO DEEP ---');
const diveWith = (hull, cu, hostile) => { fresh(); S.standing = {}; const d = sb.__ship(hull, cu, 2); if (hostile) d.hostileTo = true;
  L.length = 0; X.changeDepth(X.activeSub().diveStep); return d; };
const hullTaken = (fn) => { const h0 = S.hull; fn(); return h0 - S.hull; };
sb.__rand(0.5);
let d8 = diveWith('destroyer', 'libertines', true);
check(said().some(t => /Screws overhead/.test(t)), 'a hunting destroyer: a dive from the surface gets the warning', said().filter(t => /Screws/.test(t)).length + ' line');
check(S.hull === X.activeSub().hull, 'the pass has not landed on the dive itself', 'hull ' + S.hull);
S.currentDepth = 100; L.length = 0;
let taken = hullTaken(() => X.wait());
check(taken > 0 && said().some(t => /charges come down/i.test(t)), 'the next move at 100 m takes hull in the band', taken + ' taken');
const t2 = hullTaken(() => X.wait());
check(t2 === 0 && !S.dcPending, 'one pass only: the move after takes nothing', t2 + ' taken');
check(d8.evaded && !d8.chasing, 'she has done with you after the pass', 'evaded ' + d8.evaded);
// silent halves it
sb.__rand(0.5); d8 = diveWith('destroyer', 'libertines', true); S.currentDepth = 100;
const loud = (() => { const r = hullTaken(() => X.wait()); return r; })();
d8 = diveWith('destroyer', 'libertines', true); S.currentDepth = 100; const pp = sb.pingPower; sb.pingPower = () => 0;
const quiet = hullTaken(() => X.wait()); sb.pingPower = pp;
check(quiet > 0 && Math.abs(quiet * 2 - loud) <= 1, 'rigged silent takes about half', 'silent ' + quiet + ', loud ' + loud);
// out of reach
d8 = diveWith('destroyer', 'libertines', true); S.currentDepth = 240; L.length = 0;
taken = hullTaken(() => X.wait());
check(taken === 0 && said().some(t => /She cannot reach this deep/.test(t)), 'at 240 m: no damage, and the out-of-reach line', taken + ' taken');
// a merchant does nothing; a Mariner destroyer (no guns) does nothing; a quiet destroyer does nothing
d8 = diveWith('merchant', 'mariners', true);
check(!said().some(t => /Screws overhead/.test(t)) && !S.dcPending, 'a merchant does nothing', '');
d8 = diveWith('destroyer', 'mariners', true);
check(X.shipStats('mariners', 'destroyer').depthCharge === 0 && !S.dcPending, 'a Mariner destroyer carries no charges and does nothing', '');
d8 = diveWith('destroyer', 'libertines', false);
check(!S.dcPending, 'a destroyer with no quarrel with you does nothing', '');
// up before the pass lands: no pass
d8 = diveWith('destroyer', 'libertines', true); S.currentDepth = 0; L.length = 0;
taken = hullTaken(() => X.wait());
check(taken === 0 && !S.dcPending, 'if the boat surfaces before the pass lands there is no pass', taken + ' taken');
// too far away at the dive
fresh(); S.standing = {}; d8 = sb.__ship('destroyer', 'libertines', 6); d8.hostileTo = true; L.length = 0; X.changeDepth(X.activeSub().diveStep);
check(!S.dcPending, 'a destroyer more than 3 hexes off does not turn', '');
sb.__rand(null);
check(X.DC_REACH === 180 && X.dcReach(60) === 1 && X.dcReach(120) === 0.6 && X.dcReach(180) === 0.3 && X.dcReach(181) === 0, 'the reach bands are 1, 0.6, 0.3, then nothing below 180 m', '');

//--- 10. SEAN ON THE PHONE, 2026-12-01 --------------------------------------------
// "I selected move closer. It took me one hex southwest and stopped to give me a
// tutorial message. After that the boat was gone. When I went again to the ne ...
// I got the same boat alert." / "When you repeatedly hit attack, only the text
// changes." / "the hull reading goes out at least ten decimal points."
console.log('\n--- 10. THE CHASE, THE ORDERS, THE ROUND, THE GAUGES (Sean, 2026-12-01) ---');
sb.__tips(true);
// (a) An order owed this turn does not open over a sail's card, nor the moment it closes.
fresh(); S.ordersSaid = []; S.ordersAt = null; sb.closeBrief();
sh = sb.__ship('merchant', 'mariners', 6);
X.shipsTick(); sb.updateHUD();
check(kind() === 'sail' && !sb.__briefOpen(), 'a Standing Order owed this turn waits while a sail\'s card is up', 'card ' + kind() + ', brief ' + sb.__briefOpen());
sb.__pick('Slip away');
check(!sb.__card() && !sb.__briefOpen(), '...and does not surface the moment the card closes, on the same turn', 'brief ' + sb.__briefOpen());
S.moves++; sb.updateHUD();
check(sb.__briefOpen(), '...it comes on a quiet turn after', 'brief ' + sb.__briefOpen());
sb.closeBrief();
// (b) One already on screen comes down, owed again, when a card opens over it.
fresh(); S.ordersSaid = []; S.ordersAt = null; sb.closeBrief();
sb.updateHUD();
const owed = S.ordersSaid.slice();
sh = sb.__ship('merchant', 'mariners', 6);
X.shipsTick();
check(owed.length === 1 && kind() === 'sail' && !sb.__briefOpen() && S.ordersSaid.indexOf(owed[0]) < 0,
  'an order on screen when a sail\'s card opens is taken down and owed again', 'had ' + owed.join(',') + ', now ' + S.ordersSaid.join(','));
// (c) Under way, no order opens over the moving boat.
fresh(); S.ordersSaid = []; S.ordersAt = null; sb.closeBrief();
S.travel = [{ q: S.q + 3, r: S.r }]; S.moves++; sb.updateHUD();
check(!sb.__briefOpen(), 'nor while the boat is walking a course', 'brief ' + sb.__briefOpen());
S.travel = null;
sb.__tips(false);

// (d) A chase steers round land instead of quitting on its first step.
fresh();
for (let k = -3; k <= 3; k++) sb.setTile(S.q - 1, S.r + k, 'stone', true);   // a wall hard against her bow
sh = sb.__ship('merchant', 'mariners', 5); sh.known = false; sh.seen = true; sh.carded = true; sh.prog = -1e6;
const eyeShut = sb.__eyeStep(sh) === null;
sb.approachShip(sh.id);
const steps = sb.__chase();
check(eyeShut && kind() === 'colours', 'with the land square across her bearing, closing on her goes round it and reads her colours', 'eye step ' + (eyeShut ? 'shut' : 'open') + ', ' + steps + ' steps, card ' + kind());
check(!said().some(t => /way ahead is not open/.test(t)), '...and never says the way ahead is not open', said().filter(t => /Helm is yours|helm back/.test(t))[0] || 'no hand-back');

// (e) The same sail coming back over the horizon is a line, not a second card.
fresh();
sh = sb.__ship('merchant', 'mariners', 6);
X.shipsTick();
sb.__pick('Slip away');
sh.evaded = false;
sh.q -= 10; X.shipsTick();
sh.q += 10; L.length = 0; X.shipsTick();
check(!sb.__card() && said().some(t => /the same/i.test(t)), 'a sail that has had her card, back in sight, is one line and no card', said().filter(t => /same|Sail/.test(t))[0] || 'nothing said');

// (f) A round of the action is an event: what the shot did, what came back.
fresh();
S.torpedoes = 0; S.armament = 'harpoon';
sh = sb.__ship('naval', 'libertines', 1); sh.known = true; sh.seen = true; sh.carded = true;
X.attackFromButton();
const hp9 = sh.hp, hull9 = S.hull;
sb.__rand(0.5);
sb.__pick('Fire the harpoon gun');
sb.__rand(null);
c = sb.__card();
const bt = c && c.beat;
check(!!bt && bt.ours === hp9 - sh.hp && bt.ours > 0 && bt.herFrom === hp9, 'the round\'s card carries what the shot did', bt ? 'ours ' + bt.ours + ' of ' + hp9 : 'no beat');
check(!!bt && bt.hers === hull9 - S.hull && bt.hers > 0, '...and what came back', bt ? 'hers ' + bt.hers + ', hull ' + hull9 + ' -> ' + S.hull : 'no beat');
check(/Hit · \d+ into her/.test(c.body.join(' ')) && /She answers · \d+ off us/.test(c.body.join(' ')) && /class="gauge"/.test(c.body.join(' ')),
  '...as a banner for each, over two gauges', (c.body.join(' ').match(/Hit · \d+ into her|She answers · \d+ off us/g) || []).join(' / '));
sh.hp = 1;
sb.__pick('Fire the harpoon gun');
c = sb.__card();
check(!!c && c.kind === 'result' && c.sinking === true && c.beat && c.beat.sunk, 'and the shot that sinks her opens a card where she goes down out of the picture', c ? c.kind + ', sinking ' + c.sinking : 'no card');

// (g) The gauges read whole numbers. A storm wears 0.22 a turn and the still
// breathes 0.5; both used to land on the hull and the air as they were.
fresh();
const storm = sb.__storm(200);
check(storm.whole && Math.abs((storm.from - storm.to) - 44) <= 1, 'two hundred turns lying in a sea: whole points every turn, the same 0.22 a turn', storm.from + ' -> ' + storm.to);
fresh();
const still = sb.__still(40);
check(still.whole && Math.abs((still.from - still.to) - 20) <= 1, 'forty turns of the still: whole breaths every turn, the same 0.5 a turn', still.from + ' -> ' + still.to);

//--- 11. THE SEA KEEPS WHAT YOU SINK (D13, 2026-12-01) ------------------------------
// Sean: "When a ship goes down, why not add that ship as a wreck to the bottom of
// the sea? Bonus: if the sub could follow the boat down, that would be really cool."
console.log('\n--- 11. A SHIP SUNK IS A WRECK ON THE BOTTOM, AND YOU CAN FOLLOW HER DOWN (D13) ---');
fresh();
S.sunk = [];
S.torpedoes = 0; S.armament = 'harpoon'; S.cargo = 0;
sh = sb.__ship('merchant', 'mariners', 1, 'sunk1', true); sh.known = true; sh.seen = true; sh.carded = true; sh.hp = 1;   // east: section 10 walled the west
const floorHere = sb.__floor(sh.q, sh.r);
const hold = X.shipStats('mariners', 'merchant').cargo;
X.attackFromButton();
sb.__pick('Fire the harpoon gun');
const wk = (S.sunk || [])[0] || null;
check(floorHere >= 60 && !!wk && wk.q === sh.q && wk.r === sh.r && wk.d === floorHere,
  'she goes to the bottom of the hex she sank in', wk ? 'wreck at ' + wk.q + ',' + wk.r + ' in ' + wk.d + ' m; floor ' + floorHere : 'no wreck, floor ' + floorHere);
check(!!wk && wk.crates === Math.floor(hold * 0.5) && S.cargo === hold - wk.crates,
  'half her hold goes down with her, the rest comes aboard', wk ? 'hold ' + hold + ': ' + S.cargo + ' aboard, ' + wk.crates + ' down' : '');
check(said().some(t => /The rest goes down with her/.test(t)) && said().some(t => /She settles on the bottom in \d+ m/.test(t)),
  'and the log says so', said().filter(t => /goes down with her|settles on the bottom/.test(t)).join(' / ').slice(0, 140));
check(!!wk && sb.__stack(wk.q, wk.r).some(p => p.d === wk.d && p.type === 'hull' && p.sunk), 'she is a wrecked boat on the hex\'s prize stack, at her depth', wk ? JSON.stringify(sb.__stack(wk.q, wk.r)) : 'no wreck');
const deckNow = wk ? sb.__interior(wk.q, wk.r, wk.d) : { crates: -1, dweller: null };
check(!!wk && deckNow.crates >= wk.crates && !deckNow.dweller, 'her deck holds her crates, and nothing lives aboard yet', deckNow.crates + ' crates, dweller ' + deckNow.dweller);
check(sb.__labels().join(' | ') === 'Follow her down | Carry on', 'the card where she goes down offers to follow her', sb.__labels().join(' | '));
L.length = 0;
sb.__pick('Follow her down');
let fn = 0;
while (sb.__followRec() && fn++ < 60) sb.followStep();
check(!!wk && !!S.foot && S.currentDepth >= wk.d - 60 && said().some(t => /She is down/.test(t)) && said().some(t => /still ticking as she cools/.test(t)),
  'following her goes down beside her and opens her deck', 'depth ' + S.currentDepth + ', ashore ' + !!S.foot + ', ' + said().filter(t => /down with her|She is down|ticking/.test(t)).length + ' lines');
// The deepest she can be followed: a hull past this boat's rating is left to go on alone.
// (The rating is pinned at 60 m for the check, so any column 120 m deep will do.)
fresh();
let deepHex = null;
for (let a = -6; a <= 6 && !deepHex; a++) for (let b = -6; b <= 6 && !deepHex; b++) { const f = sb.__floor(sea.q + a, sea.r + b); if (f != null && f >= 120) deepHex = { q: sea.q + a, r: sea.r + b }; }
S.q = deepHex.q; S.r = deepHex.r; S.currentDepth = 0; L.length = 0;
const stoppedAt = sb.__followDeep({ q: S.q, r: S.r, d: 99960, hull: 'merchant', culture: 'mariners', crates: 0 }, 60);
check(stoppedAt === 60 && said().some(t => /past where the .* can follow/.test(t)),
  'a hull that settles past the rating is followed only as deep as the boat is rated', 'stopped at ' + stoppedAt + ' m: ' + (said().filter(t => /follow|shuts/.test(t))[0] || 'no stop line'));
// She is remembered: a save carries her, a reload lays her again, a new world forgets her.
fresh();
S.sunk = [{ q: sea.q + 2, r: sea.r, d: 120, hull: 'merchant', culture: 'mariners', crates: 3 }];
sb.doSave(true);
const savedSunk = (JSON.parse(sb.localStorage.getItem(sb.__saveKey())) || {}).sunk;
check(Array.isArray(savedSunk) && savedSunk.length === 1 && savedSunk[0].crates === 3, 'the save carries the hulls you sank', JSON.stringify(savedSunk));
const relaid = sb.__reloadLays(S.sunk[0]);
check(relaid.sunk === 1 && relaid.laid, 'a reload lays her again on her water', JSON.stringify(relaid));
sb.restart();
check(Array.isArray(S.sunk) && S.sunk.length === 0, 'and a new world has none of the old sea\'s wrecks', String(S.sunk && S.sunk.length));

console.log('\n' + (fail === 0 ? 'THE ENCOUNTER HOLDS — ' + ok + ' checks' : fail + ' FAILED of ' + (ok + fail)));
process.exit(fail === 0 ? 0 : 1);
