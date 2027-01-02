# FATHOM — DAILY

The nightly run leaves its report here, newest first. Answer a question by
writing a line under it that starts `SEAN:` — that line is a decision, and
the next night builds on it. What the run does, and what it may not decide,
is in `.claude/skills/fathom-daily/SKILL.md`; what it may build is **THE
BUILD QUEUE** at the top of `FATHOM_NEXT.md`.

## 2027-01-02 — the lid card stops promising what the table does not pay

**Changed**
- "The lid" (the Standing Order at 1800 m in the Charon) no longer says a crate from the deep "buys more than any number of shallow ones". A crate is a crate. It now says the dearest things a hold can carry are found down there, and only a captain who comes back sells them. New build for phones: v61.
- Nothing else in the game moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C21: the lid card's words made true | III.A, VOICE.md; the item table tops at value 6 (idol, black pearl, inertial log) against 3-4 shallow, so the old sentence promised a multiplier that does not exist | revert the last sentence of the `id: 'lid'` entry in `BRIEFS` |

**Broke** — nothing. Battery green on arrival and after; dead 0. `orders.test` 33 checks: the new one fails on the v60 words and passes on v61.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Read "The lid" | Charon, dive past 1800 m | does the new last line still make you want to cross 2400 m? |
| 2 | Bank a haul, see the dock line and the Port ledger | any dock | "rated to 2400 m" still reads as a goal (C19) |
| 3 | Sell a relic to Dagon | any Dagon enclave | 14 crates against 1 at the port: does that feel right? (still open, A3) |

**What the playtest found**
- Browser run (box Chromium; `playwright install --with-deps` refused, cdn blocked, expected): five widths, 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px (7 chart buttons at 36 by design on its side). Map 40% at 375x812, 34% at 360x640 with MORE open. Only the bestiary step "could not be taken": its button is hidden until the boat has met something, by design.
- Screenshots were not opened tonight; the run is measurement only, and no screen changed.
- Bots (40 x 300): 0 deaths on the first hour, 9957 turns, no invariant violated, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, selling to a people, stations; 5 of 36 items ever held. Same income wall (A3).
- `reachable.js`: dead 0.

**Questions for Sean**
- Still open: Dagon pays 14 crates a relic, the port's collectors 1: leave the gap, or narrow it? (A3 is yours.)

**Tomorrow** — C3: what the deep holds for a captain who is down there (the first tunnel), or a reason the Erebus captain banks faster (A3 permitting).

## 2027-01-01 — a card for the captain who has bought the deeper boat

**Changed**
- A captain in the Charon (or any hull rated past the Erebus) who reaches 1800 m gets one Standing Order, "The lid": the shelf is behind you, tunnels open in the walls, ping first, keep air to come back on. Said once. New build for phones: v60.
- Nothing else in the game moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C20: "The lid" Standing Order | I.A, III.A.1; bots reach the deep 0% (40 x 300); the Charon was named as a goal (C4/C16/C19) but nothing said what she is for | delete the `id: 'lid'` entry in `BRIEFS` |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved, 189 held. `orders.test` 32 checks: the new one fails with the trigger broken and passes restored.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Buy the Charon, dive to 1800 m | any sea, a campaign with 20 crates banked | the card appears once; does it make you want to cross 2400 m? |
| 2 | Read "The lid" at 869x285 | same, phone on its side | Understood on screen without scrolling (geometry says yes for every card) |
| 3 | Sell a relic to Dagon | any Dagon enclave | 14 crates against 1 at the port: does that feel right? (still open, A3) |

**What the playtest found**
- Browser run (box Chromium; `playwright install --with-deps` refused, cdn blocked, expected): five widths, 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px (7 chart buttons at 36 by design on its side). Only the bestiary step "could not be taken" (button not on screen at that step), as before.
- Opened the Port at 869x285 and 360x640 (closes last night's open item): the NEXT BOAT line with "rated 2400 m" fits on one line and inside the card.
- Bots (40 x 300): 0 deaths, 9966 turns, no invariant violated, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, selling to a people; 6 of 36 items ever held. Same income wall (A3). First hour: 0 deaths in 40; failure is boredom.
- `reachable.js`: dead 0.

**Questions for Sean**
- Still open: Dagon pays 14 crates a relic, the port's collectors 1: leave the gap, or narrow it? (A3 is yours.)

**Tomorrow** — C3: what the deep holds for a captain who is down there (the first tunnel), or a reason the Erebus captain banks faster (A3 permitting).

## 2026-12-31 — the next boat is named with the depth she opens

**Changed**
- The dock line now reads "The Charon is 17 crates off, rated to 2400 m." and the Port ledger "NEXT BOAT  Charon · 20 crates · rated 2400 m · 17 to go". The goal is a place, not just a price. New build for phones: v59.
- Nothing else in the game moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C19: the next boat is named with her rating | I.A, III.A.3; bots reach the deep 0% (40 x 300); the Erebus is rated 1500 m and the deep begins at 2400 | delete the `rated` term in `boatGoalClause` and `nextBoatGoal` |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved, 189 held. `orders.test`: the new check fails on v58 and passes on v59.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Bank a haul at the dock | surface at the dock | "rated to 2400 m" on the dockhands' line: does it make you want the Charon? |
| 2 | Open the Port on a phone on its side | the dock, 869x285 | the ledger's second line is longer: does it still fit one line? (not seen on a screen tonight) |
| 3 | Sell a relic to Dagon | any Dagon enclave | 14 crates against 1 at the port: does that feel right? |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px (plus 7 chart buttons at 36 px by design). Opened `phone/02-look.png` and `sideways/08-more.png`: nothing wrong. The Port was not screenshotted.
- Bots (40 x 300): invariants held over 9966 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, selling to a people; 4 of 36 items ever held. Same income wall (A3). First hour: 0 deaths in 40; the failure is boredom. `port`, `chart`, `depth` and six more tips never fire in hour one (pace, not a fault).
- `reachable.js`: dead 0.

**Questions for Sean**
- Still open: Dagon pays 14 crates a relic, the port's collectors 1: leave the gap, or narrow it? (A3 is yours.)

**Tomorrow** — C3 again: a reason in front of the captain once the Charon is bought (what the deep holds that the shelf does not), or a screenshot of the Port at 869x285.

## 2026-12-30 — the hold's tip no longer waits for a wreck

**Changed**
- The card that says "the hold is lost with the boat, and goes ashore at the dock" now comes with your first crates from any source (a sunk merchant, a boarded hull, a mission), not only a salvaged wreck. Same card, said once. New build for phones: v58.
- Nothing else in the game moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C18: the `port` tip fires on first crates | I.A, III.A; `firsthour.js`: fires in 0 of 40 runs, its only trigger was a wreck | delete `if (state.cargo > 0) tip('port');` in `ordersTick` |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved, 189 held. `orders.test` 30 checks (3 new); with the line off the new check fails.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Sink or board a merchant, take crates | any sea with traffic | the hold card appears once, after the crates, not before |
| 2 | Bank a haul at the dock | surface at the dock | the "next boat is N crates off" line (C16) |
| 3 | Sell a relic to Dagon | any Dagon enclave | 14 crates against 1 at the port: does that feel right? |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px (plus 7 chart buttons at 36 px by design, on its side). Opened no screenshots tonight: nothing visual changed, so this is geometry only.
- Bots (40 x 300): invariants held over 9966 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, selling to a people. Same income wall (A3), unchanged from yesterday. First hour: 0 deaths in 40, 42% distinct lines; the failure is boredom. Eight tips never fire in hour one; most because the first 25 turns never meet the thing (no crates, no depth), which is pace, not a fault.

**Questions for Sean**
- Still open: Dagon pays 14 crates a relic, the port's collectors 1: leave the gap, or narrow it? (A3 is yours.)

**Tomorrow** — the deep (C3): a reason in front of the captain to go past the Erebus's rating.

## 2026-12-29 — Trade on a phone on its side shows more of the goods

**Changed**
- On Sean's own screen (869x285) the trade card keeps the people's creed to one line, so the goods list is 183 px tall, not 154. New build for phones: v57.
- Nothing else in the game moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C17: a tighter trade header under 320 px tall | II.A; `sideways/13-trade.png` showed one good at a time | delete the `C17` media block in `fathom-chart.html` |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved, 189 held.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Open a people's trade card, phone on its side in a browser tab | any enclave or port | more goods visible; is the one-line creed still readable? |
| 2 | Bank a haul at the dock | surface at the dock | the "next boat is N crates off" line (C16) |
| 3 | Sell a relic to Dagon | any Dagon enclave | 14 crates against 1 at the port: does that feel right? |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px (plus 7 chart buttons at 36 px by design, on its side), all 16 Standing Orders on screen. Opened `sideways/13-trade.png` and `08-more.png`.
- Verified, hurts a little: at 869x285 the trade card showed one good at a time. Fixed tonight (C17).
- Bots (40 x 300): invariants held over 9966 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, selling to a people. Same income wall (A3). First hour: 0 deaths in 40, 42% distinct lines; the failure is boredom. Eight tips never fire in hour one (impact, silent, layer, depth, crush, port, chart, jettison).

**Questions for Sean**
- Still open: Dagon pays 14 crates a relic, the port's collectors 1: leave the gap, or narrow it? (A3 is yours.)

**Tomorrow** — the deep (C3), or the tips that never fire in hour one (the port tip first).

## 2026-12-28 — the dockhands now say how far the next boat is

**Changed**
- When you bank a haul, the dockhands' own line adds "The Charon is 17 crates off." (or "1 crate off", or "The yard will sell you the Charon now."). It is the same line, longer; no new message.
- New build for phones: v56.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C16: the dock line names the next boat | I.A, III.A.1; bots bank a median 3 crates against 20 and 0% buy a boat; C5 showed the goal only inside the Port | `boatGoalClause` returns `''` |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved, 189 held.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Bank a haul | surface at the dock with crates aboard | the dockhands' line ends with the distance to the next boat: does it nudge you down again, or nag? |
| 2 | Bank 20 crates | same | "The yard will sell you the Charon now" before you open the Port |
| 3 | Dive on your phone on its side | any | the longer dock line scrolls in the log with the teal glow (C13), nothing clipped |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px (plus 7 chart buttons at 36 px by design, on its side), all 16 Standing Orders on screen at every size; map 40/34/100/100/52%. Opened `sideways/13-trade.png` and `08-more.png`.
- Verified, cosmetic: at 869x285 the Mariners' trade card shows one good at a time (scroller 154 px; the creed takes two lines). Reachable by scrolling; the D12.9 header already shrank it. Not changed.
- Bots (40 x 300): invariants held over 9966 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, claiming a station, selling to a people; 6 of 36 items held. Same income wall (A3). The first hour: 0 deaths in 40, 42% distinct lines; the failure is boredom.

**Questions for Sean**
- Still open from last night: Dagon pays 14 crates a relic, the port's collectors 1: leave the gap, or narrow it? (A3 is yours.)

**Tomorrow** — the deep (C3), or the forager bringing bodies, keys and stowed items home.

## 2026-12-27 — a quiet night: the forager now sells its relics to a people, and it found how well they pay

**Changed**
- Nothing in the game moved, so no new build for phones (still v55).
- The deck-walking test now sells what it carries out to a Dagon enclave, not only banks it. Before, no walk ever did a sale.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C15: the forager sells relics to a people | I.A, III.A.1; bots 0% for "sold goods to a people"; C6's other end | the `C15` block and `__sellRelics` in `tests/delve.js` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Sell a relic to Dagon, then to the port collectors | any Dagon enclave, then the Port | 14 crates against 1: does that feel right? |
| 2 | Sell goods to a people | any enclave (ping for the glyph) | does a first sale feel worth the trip? |
| 3 | Fortify a station, then Other work | a claimed station | the two buttons fit; the long-press names whom a work suits |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px, all 16 Standing Orders on screen at every size; map 40/34/100/100/52%. Not opened as screenshots tonight.
- Bots (40 x 300): invariants held over 9966 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, claiming a station, selling to a people; 5 of 36 items held. Same income wall (A3).
- New, Verified (`delve.js`, 30 decks): a relic pays 14 crates from Dagon and 1 at the port; 20 relics came off 30 decks against 66 crates, so a deck sold across the table is worth about 9 crates, four times its crates. Not retuned.

**Questions for Sean**
- Dagon pays 14 crates a relic, the port's collectors 1: leave the gap (the reason to go and meet a people), or narrow it? (A3 is yours.)

**Tomorrow** — the deep (C3), or the forager bringing bodies, keys and stowed items home.

## 2026-12-26 — a quiet night: the browser report now puts up all 16 Standing Orders, not 6

**Changed**
- Nothing in the game moved, so no new build for phones (still v55).
- `browse.md` now shows every Standing Order at every size and checks that Understood and the card are on screen. Before, ten of the sixteen were never seen on any screen.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C14: every Standing Order put up at five widths | II.A; C4, C6, C7 ledgers each say "card not measured on a screen" | the `C14` block in `tests/browse.js` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Sell goods to a people | any enclave (ping for the glyph) | does a first sale feel worth the trip? Bots never reach it |
| 2 | Reach 600 m in the Erebus | dive | the "deeper boat" card reads whole on your phone on its side |
| 3 | Fortify a station, then Other work | a claimed station | the two buttons fit; the long-press names whom a work suits |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, 0 controls under 44 px, cards every button on screen. Not opened as screenshots tonight.
- At 869x285, 5 of the 16 Standing Orders need scrolling their words; Understood stays pinned. Fine.
- The bestiary step is skipped at every width: its button is hidden until something is met, by design.
- Bots (40 x 300): invariants held over 9966 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, claiming a station, selling to a people; 5 of 36 items held. Same income wall (A3, yours).

**Questions for Sean** — none.

**Tomorrow** — the forager selling to a people (C6's other end), or the deep (C3).

## 2026-12-25 — a message too long for the log now shows there is more

**Changed**
- On a phone on its side the log used to stop mid-sentence with no sign of more. Now a teal glow on its foot shows while there is text to read, and goes when it is read (v55).
- Nothing in play moved: no number, price, odds or text.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C13: scroll glow on the log | II.A, II.C; the opened 869x285 screenshot showed "...spends air and" cut off; browse.js saw it at 33-35 steps on three sizes | delete the `C13 (2026-12-25)` CSS rule, or set `--c13-cue` to `transparent` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Ping, then read the log on its side | main screen at 869x285 | the glow on the log's foot: noticeable, not loud? |
| 2 | Scroll the log to its end | same | the glow goes; nothing jumps |
| 3 | Sell goods to a people | any enclave | still unseen by the bots; does a first sale feel worth the trip? |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, cards 5 seen with every button on screen; map 40/34/100/100/52%. Opened phone 08-more and sideways 04-chart and 08-more.
- Verified: at 869x285 the log clipped a message mid-sentence with no cue (fixed tonight, C13). Cosmetic.
- Bots (40 x 300): invariants held over 9966 turns, 0 errors, 0 of 40 died; 0% for the deep, abyss, torpedoes, upgrades, a better boat, claiming a station, selling to a people; 6 of 36 items held. Same income wall (A3, yours).
- Dead functions 0.

**Questions for Sean** — none.

**Tomorrow** — the forager selling to a people (C6's other end), or the deep (C3).

## 2026-12-24 — a quiet night: the 44 px line in the browser report stops listing known cases

**Changed**
- Nothing in the game moved, so no new build for phones (still v54).
- `browse.md` no longer lists seven chart buttons as "under 44 px" on every phone: they were measured after turning the phone on its side, where 36 px is on purpose.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C12: the 44 px audit counts the sideways chart buttons apart | II.A; a real miss would be buried among seven known ones | the `byDesign` block in `tests/browse.js` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Chart upright, then turn the phone | CHART | buttons 44 px upright, tighter on its side, map large |
| 2 | Sell goods to a people | any enclave (ping for the glyph) | does a first sale feel worth the trip? Bots never reach it |
| 3 | Fortify "Other work" | a held station | does the choice feel real (C8, C9)? |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, nothing past an edge, cards 5 seen with every button on screen; map 40/34/100/100/52%. Screenshots not opened tonight.
- Bestiary steps "could not be taken": the button stays hidden until something has been met. By design, not a bug.
- Bots (40 x 300): invariants held over 9872 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, claiming a station, selling to a people; 5 of 36 items held. Still the income wall (A3, yours). First hour: 0 of 40 died.
- Dead functions 0.

**Questions for Sean** — none.

**Tomorrow** — the forager selling to a people (C6's other end), or the deep (C3) again.

## 2026-12-23 — the chart's and the Options buttons reach the 44 px thumb floor

**Changed**
- Chart Undo, Clear, Go, Fit, Close and the Options buttons (On/Off/Abandon) are now 44 px tall upright and on a desktop (v54). Nothing in play moved.
- A phone on its side keeps the chart's tighter 36 px buttons, so the map keeps its room.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C11: 44 px touch floor on the chart and Options buttons | II.A; yesterday's and tonight's browse.md listed them at 36-40 px | the three `C11` min-height edits |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Open the chart upright on your phone | CHART | Undo/Clear/Go and Fit/Close still fit one row, nothing crowded off |
| 2 | Options | MORE > Options | the three buttons feel bigger, not clumsy |
| 3 | Chart on its side at 869x285 | CHART | unchanged: map still large |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, every card button on screen, nothing past an edge. Map 40/34/100/100/52%. Screenshots not opened tonight.
- Bots (40 x 300): invariants held over 9966 turns, 0 errors; 0% for the deep, abyss, torpedoes, upgrades, a better boat, claiming a station, selling to a people; 4 of 36 items held. Nothing new; the wall is income (A3, yours).
- Dead functions 0.

**Questions for Sean** — none.

**Tomorrow** — the forager selling to a people, or the deep (C3) from the other end.

## 2026-12-22 — the bell names who is at the door

**Changed**
- When a siege begins, the telegraph line now says what is at the lock ("it is the hulk"), and if a work you fitted suits it, that it holds one more (v53).
- Nothing else in the game moved: no price, odds or hold changed.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C10: the siege line names the besieger and the suited hold | III.A.2; C9 left it; the line said only "something" | `siegeKindNote` returns `''` |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Let a siege start at a station with mines | a held station, wait for the bell | the line names the thing and the "holds 1 more" clause; does it read in the Ear/Mate's world, not as a stat? |
| 2 | Same line at 869x285 | the log | not clipped (not seen on a screen) |
| 3 | Is +1 (C9) the right size? | a siege | does the right work feel like it mattered? |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install` refused: cdn blocked, expected). Five widths: 0 console errors, 0 failed requests, every card button on screen, nothing past an edge. Map 52% desktop; phone/small/landscape numbers as before. Controls under 44 px on desktop: chart undo/clear/go and the Options buttons (40 px). Screenshots not opened tonight.
- Bestiary steps "not on screen": the button is hidden until something is met, by design.
- Bots (40 x 300): 0 deaths, 4 of 36 items ever held, invariants held over 9966 turns; 0% for the deep, abyss, torpedoes, upgrades, a better boat, claiming a station, selling to a people. Nothing new; the wall is income (A3, yours).
- Dead functions 0.

**Questions for Sean** — none.

**Tomorrow** — the Options and chart buttons under 44 px; or the forager selling to a people.

## 2026-12-21 — the works suit the thing at the door: a station's rung is chosen against what comes

**Changed**
- A station's works now each suit a kind of besieger; against that foe a work holds one more (v52). Plain holds are unchanged.
- Fortify's long-press note names whom the work suits. Depth tells you who comes: lurkers, silt and eels above 2400 m; lurkers, the pressure and hulks below.
- Two routes at the same price now differ: baffles+barrage+mines is best against the thief, mines+lock against the hunter. No route wins every siege.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C9: a work suits a kind of siege, +1 hold against it | III.A.2; C8 slice 2; prices were even, so the rung was only "cheapest" | `SUIT_BONUS` to 0 |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Long-press Fortify at a station you hold | a station | the note says "Suits the hunter and the hulk (1 more against them)"; is it clear enough to choose by? |
| 2 | Both Fortify buttons on screen | a station at 869x285 | both visible (still unseen on a screen) |
| 3 | Is +1 the right size? | a siege at a station | does the right work feel like it mattered? Tell me to raise or cut it |

**What the playtest found**
- Browser run used the box's Chromium; `playwright install --with-deps` refused (cdn blocked), expected. Five widths: 0 console errors; every card button on screen. Map 40% phone, 34% at 360x640, 100% landscape, 52% desktop. Controls under 44 px: the chart and Options toggles, as before. Screenshots not opened tonight.
- Bots (40 x 300): 0 deaths, 5 of 36 items ever held, invariants held over 9966 turns; 0% for the deep, abyss, torpedoes, upgrades, a better boat, selling to a people. Nothing new; the wall is income (A3, yours).
- Dead functions 0.

**Questions for Sean** — none.

**Tomorrow** — C9 left: name the besieger's kind when a siege begins; or the forager selling to a people.

## 2026-12-20 — the forager brings the loot home, and the dock must count it

**Changed**
- Nothing a player will notice. No game code touched, so no `sw.js` bump. (D12 item 12, slice 2.)
- The on-foot test's forager now goes home: crates and relics must come aboard exactly as the deck held them, and the dock must bank every crate.
- 30 decks: 66 crates carried out, 66 aboard, 66 banked. A dock that drops a crate now fails the battery (tried: 25 decks mismatched).

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| none that change the game | III.A.1; on foot is 3% of bot runs, and nothing checked the road from deck to bank | delete the `HOME WITH IT` block and `__home` in `tests/delve.js` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Carry loot from a ruin to the dock | any ruin, then surface near home | the log says how many crates were hauled ashore, and the bank agrees |
| 2 | Other work (still unseen on a screen) | a station you hold | both buttons on screen at 869×285 |
| 3 | The leave-the-ruin question | any ruin, loot left behind | the breach line says what is still lying there; clear enough? |

**What the playtest found**
- Browser run used the box's Chromium (not skipped); `playwright install --with-deps` refused (cdn blocked), expected. Five widths: 0 console errors, 0 failed requests, no clipped text, nothing past an edge; cards: every button on screen. Phone map 40%, 360×640 34%. Bestiary step cannot be taken at the surface: expected. Controls under 44 px are the chart and Options toggles, as before. Screenshots not opened tonight.
- Bots (40 × 300): 0 deaths; 6 of 36 items ever held; invariants held over 9966 turns; 0% for torpedoes, deep, abyss, selling to a people, upgrades, stations. Nothing new; the wall is income (A3, yours).
- Dead functions 0.

**Questions for Sean** — none.

**Tomorrow** — C8 slice 2 (a work suited to a kind of siege), or the forager selling to a people.

## 2026-12-19 — a captain who goes ashore for the loot and comes home: the on-foot layer is walked on purpose

**Changed**
- Nothing a player will notice. No game code touched, so no `sw.js` bump. (D12 item 12.)
- The on-foot test now has a forager: it goes for the loot on a deck, walks back to the breach and leaves. 30 of 30 decks it could leave; 66 crates and 20 relics came out (2.2 crates a deck).
- A deck it cannot leave now fails the battery.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| none that change the game | III.A.1; on foot was 3% of bot runs, so unwatched | delete the `THE FORAGER` block in `tests/delve.js` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Other work (still unseen on a screen) | a station you hold | both buttons on screen at 869×285 |
| 2 | The leave-the-ruin question | any ruin, loot left behind | the breach line says what is still lying there; clear enough? |
| 3 | A drowned passage | a ruin with black water | first tap warns, second goes; no surprise |

**What the playtest found**
- Browser run used the box's Chromium (not skipped); `playwright install` refused (cdn blocked), expected. Five widths: 0 console errors, 0 failed requests, no clipped text, nothing past an edge; desktop map 52%. The bestiary step cannot be taken at the surface: expected. Controls under 44 px on desktop are the chart and Options toggles, as before.
- Bots (40 × 300): 0 deaths; 6 of 36 items ever held; invariants held over 9966 turns; 0% for torpedoes, deep, abyss, selling to a people, upgrades. Nothing new; the wall is income (A3, yours).
- On foot (the new forager): a deck pays 2.2 crates and 0.7 relics for 5.7 nerve. Not retuned.

**Questions for Sean** — none.

**Tomorrow** — the forager sells what it carried (item 12's next slice), or C8 slice 2.

## 2026-12-18 — the edge of where you can sail is drawn so you can find it

**Changed**
- The dashed outline round the hexes you can sail into is brighter and a hair thicker (v51). It was 2.0–2.3:1 against the water; it is now 3.7:1. (D12 item 11.)
- Nothing else moved: `moved.js` 0 moved, 189 held.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| Brighter reachable-hex edge | II.A, II.C; measured 2.0:1 in the phone screenshot | set `REACH_STROKE` / `REACH_STROKE_W` back to 'rgba(94,184,154,0.55)' / '0.8' |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | The new outline, in daylight | any dive, phone | can you see at a glance which hexes you can enter; too loud? |
| 2 | Same, sideways (869×285) | any dive | outline not clumsy at the small hex size (not opened by me) |
| 3 | Other work (still unseen) | a station you hold | both buttons on screen at 869×285 |

**What the playtest found**
- Browser run used the box's Chromium (not skipped); `playwright install` refused (cdn blocked), expected. Five widths: 0 console errors, 0 failed requests, no clipped text, nothing past an edge; map 40% phone, 34% at 360×640. Trade, Options and the sideways MORE controls sit below the fold but scroll. The bestiary step cannot be taken (button not on screen at the surface) at every width: expected, nothing new.
- Bots (40 × 300): 0 deaths; median max depth 840 m, deepest 1500 m; 5 of 36 items ever held; invariants held over 9966 turns; nothing new. The wall is income (A3, yours).

**Questions for Sean** — none.

**Tomorrow** — D12 item 12 (the 3% hole: a persona that goes ashore), or C8 slice 2.

## 2026-12-16 — the cost of a cut was measured: where you dig decides how much it risks

**Changed**
- Nothing a player will notice. No game code touched, so no `sw.js` bump. (D12 item 10, the other half: dig threat per tile.)
- A cut into the rock holes through to the tunnels about 5% of the time per chamber nearby (10% beside two), and one site in six has no chamber at all.
- `works.test` §10 pins that, so the dig's risk cannot drift into a flat tax without a check failing.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| none that change the game | III.A.2; the measure says digging is already a choice of place | delete `works.test` §10 |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Other work (still unseen on a screen) | a station you hold, crates stowed | both buttons on screen at 869×285 |
| 2 | Dig beside a ruin and in a lonely pocket | a station with a rig | the two feel different: holes through often in one, never in the other |
| 3 | Standing Order after 600 m | dive an Erebus past 600 m | the "deeper boat" card on screen |

**What the playtest found**
- Browser run used the box's Chromium (not skipped); `playwright install` was refused (cdn blocked), expected. Five widths: 0 console errors, 0 failed requests, no clipped text, nothing past an edge; map 40% phone, 34% at 360×640, 52% desktop. Trade, Options and the sideways MORE controls sit below the fold but scroll (reachable).
- Bots (40 × 300): 0 deaths in the first hour; 0% reach the deep, abyss, a station or buy a boat; invariants held over 9966 turns. Wall is income (A3, yours). Nothing new.

**Questions for Sean** — none.

**Tomorrow** — C8 slice 2 (a work suited to a kind of siege), or D12 item 11.

## 2026-12-15 — a station's captain now chooses which work to bolt on, not just the next rung

**Changed**
- At a station you hold, a new "Other work" button sits beside Fortify and walks every work you could fit; Fortify fits the one shown. (C8 slice 1, v50.)
- Left alone it offers the same rung as before, so no save and no price moved (`moved.js` 0 moved, 189 held).
- Two routes now reach the same sea hold of 10: baffles + barrage + mines (22 cr) or mines + lock (24 cr).

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| "Other work" picker (C8 slice 1) | III.A.2; the works were a fixed ladder (2026-12-14 playtest) | make `workChoices` return only its default, or delete `btn-fortify-other` and `cycleWork` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Other work (new) | a station you hold, with crates stowed | button appears beside Fortify; each tap changes the label and tooltip; Fortify fits that one |
| 2 | Both buttons sideways | same, phone on its side (869×285) | both on screen, neither pushed off (never driven ashore by a browser) |
| 3 | Workings works appear late | dig until a cut meets the caves | grille and spoil-choke join the list only then |

**What the playtest found**
- Browser run used the box's Chromium (not skipped); `playwright install` was refused (cdn blocked), expected. Five widths: 0 console errors, 0 failed requests, no clipped text, nothing past an edge; map 52% desktop, 34% at 360×640. Bestiary step still cannot be taken. Still under 44 px: chart UNDO/CLEAR/GO and option toggles (40): cosmetic.
- Bots (40 × 300): 0% reach the deep or abyss, 0% buy a boat; invariants held over 9966 turns. Wall is income (A3, yours). Nothing new.

**Questions for Sean** — none.

**Tomorrow** — D12 item 10's other half (dig threat per tile), or C8 slice 2.

## 2026-12-14 — the station's prices were measured: no rung of the ladder is a trap, but the captain never picks one

**Changed**
- Nothing a player will notice. No game code touched, so no `sw.js` bump. (D12 item 10, half: the shot-turret and hardened lock prices.)
- `works.test` §8 now pins the price list: hold per crate is within 1.4x across the sea works, and the lock and turret are fair buys.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| none that change the game; one new CALL written, not built (C8, works as a choice) | III.A.2; `nextWork` hands out the works in table order, so the captain never picks a rung | delete `works.test` §8; C8 is only a queue entry |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the base's Fortify button | a station you hold, Fortify | it offers one rung only; would you want to choose between two? (C8) |
| 2 | Standing Order after 600 m | dive an Erebus past 600 m | the "deeper boat" card on screen (never driven by a browser) |
| 3 | the Port ledger's NEXT BOAT line | dock with a few crates | reads sensibly on your phone sideways |

**What the playtest found**
- Browser run used the box's Chromium (not skipped). Five widths: 0 console errors, 0 failed requests, no clipped text, nothing past the right edge; map 40% (375×812), 34% (360×640), 52% desktop. Bestiary step could not be taken (button not on screen at the start; as before).
- **Bots: 0% reach the deep or the abyss; median 3 crates banked in 300 turns; no invariant violated in 9966 turns** — CONSTITUTION (III) — Verified (`playtest.js 40 300`). Wall is income (A3, yours). Deaths: air 15%, hull 3%.
- **Works are a fixed ladder** — CONSTITUTION (III) — Verified (source `nextWork`, `works.test` §8). Impact: hurts (a base level with no decision). Queued as C8.
- Still under 44 px: chart UNDO/CLEAR/GO and zoom (36-40), option toggles (40): cosmetic. Dead functions 0.

**Questions for Sean** — none.

**Tomorrow** — D12 item 10's other half (dig threat per tile), or C8 slice 1.

## 2026-12-13 — Trade on a phone on its side now shows its goods, not just a header

**Changed**
- Trade on your phone sideways (869×285) showed one row of goods at a time: the header ate the window (48 px left). Now 154 px; 812×375 went 122 → 242. The creed keeps two lines there. (D12 item 9, v49.)
- Nothing priced or tuned: `moved.js` 0 moved, 189 held.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| creed clamped to two lines on a short landscape screen | II.A; `tests/out/sideways/13-trade.png` before: header filled the card | delete the `TRADE ON A PHONE ON ITS SIDE (D12.9)` media block in `fathom-chart.html` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Trade sideways (new) | phone on its side, enter a people's place, open Trade | creed, crates, a few rows of goods, Cast Off; scroll reaches "They will take" |
| 2 | Trade upright | same, upright | looks as before |
| 3 | the Port's buttons | dock, open the Port | still 40 px (not changed; say if you want 44) |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` refused: cdn.playwright.dev blocked). Not skipped. Five widths: 0 console errors, 0 failed requests, no clipped text, no control past the right edge; map 40% (375×812), 34% (360×640), 52% desktop.
- **Trade at 869×285 left 48 px for the goods** — MOBILE — Verified. Evidence: `13-trade.png` and the new `trade-fold` step, which threw on v48. Fixed tonight.
- **Bots: 0% reach the deep, buy a boat, fit an upgrade, fire a torpedo or sell to a people; 5 of 36 items ever held** — CONSTITUTION (III) — Verified (`playtest.js 40 300`). Wall is income (A3, yours). No invariant violated in 9962 turns. First hour: 0 deaths in 40, 42% distinct lines. Dead functions 0.
- Still under 44 px: chart UNDO/CLEAR/GO and zoom (36-40), Port buttons (40), option toggles (40) — cosmetic, Verified (`browse.md`).

**Questions for Sean** — none.

**Tomorrow** — D12 item 10 (the shot-turret against the hardened lock, measured), or a CALL on the surface level.

---
## 2026-12-12 — the Hold's and Trade's buttons are now 44 px tall, the touch floor

**Changed**
- Use, Jettison and Buy in the Hold and Trade were 40 px tall; they are 44. Rows grow 4 px. (D12 item 8, v48.)
- Nothing priced or tuned: `moved.js` 0 moved, 189 held.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| 44 px, not larger | II.A; probe at four sizes read 40 px on every `.act` | `--act-h` in `.inv-row .act` (set back to 40px) |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the taller buttons | open the Hold with a few items on your phone | Use and Jettison easy to hit, rows not crowded |
| 2 | Trade the same way | enter a people's place, open Trade | Buy buttons the same height |
| 3 | the harbour Port buttons | dock, open the Port | still 40 px and a little small (not changed; say if you want them 44) |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` was refused: cdn.playwright.dev blocked). Not skipped. Five widths: 0 console errors, 0 failed requests, no clipped text, no control past the right edge; map 40% (375x812), 34% (360x640), 52% desktop. I opened no screenshots tonight, so I claim nothing about how it looks.
- Bestiary button is hidden until you have met something, so browse reports it "not on screen" (by design).
- **Bots: 0% reach the deep, buy a boat, fit an upgrade, fire a torpedo or sell to a people; 5 of 36 items ever held** — CONSTITUTION (III) — Verified. Evidence: `playtest.js 40 300`. Wall is income (A3, yours); no invariant violated in 9966 turns.
- Still under 44 px: the chart's UNDO/CLEAR/GO (36-40), `.prow-b` Port buttons (40), option toggles (40) — cosmetic, Verified (`browse.md`).

**Questions for Sean** — none.

**Tomorrow** — D12 item 9 (Trade's "They will take" fold, driven), or a CALL on the surface level.

---
## 2026-12-11 — the Hold and Trade now shut on a tap outside the card, and on Escape

**Changed**
- Tap the dim area around the Hold or the Trade window and it closes; so does Escape on a keyboard. Before, only the Standing Order card did that. (D12 item 7, v47.)
- Nothing priced or tuned: `moved.js` 0 moved, 189 held.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| Escape closes the topmost one only (Trade over the Hold) | II.A, M3; the old build left both open (the new browse steps threw on v46) | delete `wireHoldTradeExits` in `fathom-chart.html` and the two `hold-` steps in `tests/browse.js` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | backdrop tap (new) | open the Hold, tap the dark margin beside the card | it closes, and the back gesture afterwards still behaves |
| 2 | Trade the same way | enter a people's place, tap the margin | it closes; Cast Off still works |
| 3 | the Hold's note (D12.6) | press Use on a Patch Kit with a whole hull | one italic line under "The Hold" |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` failed here). Not skipped. Five widths: 0 console errors, 0 failed requests, no clipped text; map 40% (375x812), 34% (360x640), 52% desktop. I opened no screenshots tonight, so I make no claim about how it looks.
- Bestiary button is hidden until you have met something, so browse reports it "not on screen" (by design).
- **Bots: 0% reach the deep, buy a boat, fit an upgrade or sell to a people; median 3 crates banked in 300 turns** — CONSTITUTION (III) — Verified. Evidence: `playtest.js 40 300`. Wall is income (A3, yours). Survived 83%.
- First hour: 0 deaths in 40, 42% distinct lines. Dead functions: 0.
- Trade has no browser step (needs an enclave); I checked it with a scratch probe only.

**Questions for Sean** — none.

**Tomorrow** — D12 item 8 (touch targets in the Hold's `.act` column), or a CALL on the surface level.

---
## 2026-12-10 — a refusal in the Hold is now written where you can read it

**Changed**
- Press Use on a kit you cannot use (hull whole, tanks full, no one hurt) and the Hold now says why, in a line under its title. Before, the line was written to the log under the full-screen panel, and the press looked dead. Fitting something uses the same line. (D12 item 6, v46.)
- D12 item 5 measured: Jettison does take two taps ("Over the side?" first). No code touched for that.
- Nothing priced or tuned: `moved.js` 0 moved, 189 held.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| the Hold's own note line (look and place) | II.C, BUTTONS persona; at 375x812 and 869x285 the log under the Hold was covered by the panel (`elementFromPoint` hit the panel) | delete the `inv-note` div and rule, and the `holdNote` lines in `log()`, `renderInventory`, `openInventory` |

**Broke** — nothing. Battery green on arrival and after; dead 0.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the Hold's note (new) | Hold, press Use on a Patch Kit with a whole hull | one italic line under "The Hold", inside the card, on your phone on its side |
| 2 | the address card (C7) | go ashore at an empty deck or ruin | price and your crate count, Understood on screen |
| 3 | the new card (C6) | carry a trade good past 120 m | one card, Understood on screen |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` was refused, cdn.playwright.dev blocked). Not skipped. 0 console errors, 0 failed requests; no control past an edge, no clipped text, every card button on screen; map 40% (375x812), 34% (360x640), 52% desktop. I read `browse.md` and opened only the Hold screenshot.
- **The Hold's refusals were written under the Hold** — BUTTONS — Verified. Evidence: probe at 375x812 and 869x285. Fixed tonight.
- **Bots: 0% reach the deep or abyss, buy a boat, fit an upgrade, claim a station or sell to a people; median 3 crates banked in 300 turns** — CONSTITUTION (III) — Verified. Evidence: `playtest.js 40 300`. Impact: hurts. The wall is income (A3, yours). Survived 83%; deaths 6 air, 1 hull.
- First hour: 0 deaths in 40, 42% distinct lines. Controls under 44 px (chart and option buttons) still true, cosmetic.

**Questions for Sean** — none.

**Tomorrow** — D12 item 7 (backdrop tap and Escape on the Hold and Trade), or a CALL on the surface level.

---
## 2026-12-09 — the Standing Order about keeping a place now says what it costs

**Changed**
- The "An address" Standing Order (ashore, at a place you could claim) now says a station costs 6 crates, from the hold or the dock ledger, and how many you have aboard and banked. (C7, v45.)
- Nothing else changed: no price, income or odds moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C7: the claim price on the "An address" card | I.A, III.A.1; bots: 0% claim a station though 28% go ashore; the card never named the cost | put the literal body back in the `id: 'keep'` entry of `BRIEFS` |

**Broke** — nothing. Battery green on arrival and after; dead 0; `moved.js` 0 moved.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the address card (C7) | go ashore at an empty deck or ruin | price and your crate count, Understood on screen on your phone on its side |
| 2 | the new card (C6) | carry a trade good past 120 m | one card, Understood on screen |
| 3 | the 600 m card (C4) | Erebus past 600 m | one card, Understood on screen |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` failed, so I used the box's). Not skipped. 0 console errors, 0 failed requests at all five sizes; no controls past an edge, no clipped text, every card button on screen; map 40% at 375x812, 34% at 360x640, 52% desktop. Controls under 44 px (chart and option buttons): cosmetic, still true. I read `browse.md` only and opened no screenshots tonight.
- **Bots: 0% reach the deep or abyss, buy a boat, fit an upgrade, fire a torpedo, claim a station, or sell to a people; 5 of 36 items ever held** — CONSTITUTION (III) — Verified
  Evidence: `playtest.js 40 300`   Impact: hurts. The wall is income (A3, yours).
- No invariant broken in 9,966 turns; no errors thrown.

**Questions for Sean** — none.

**Tomorrow** — D12 item 5 (does Jettison take two taps?), or a CALL on the surface level.

---
## 2026-12-08 — the idle list's disabled-button contrast, measured

**Changed**
- Nothing a player would notice: no game code touched, no `sw.js` bump. D12 item 4 (disabled-button contrast) is measured and struck.

**Calls I made** — none. Battery green, no BUG, no `SEAN:` line, every DECIDED item built; D12 (the idle list) said itself.

| call | why (article, evidence) | knob |
|---|---|---|
| none | — | — |

**Broke** — nothing. Battery green on arrival.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the new card (C6) | pick up a trade good, dive past 120 m | one card, Understood on screen on your phone on its side |
| 2 | the 600 m card (C4) | Erebus past 600 m | one card, Understood on screen |
| 3 | the Port ledger (C5) | DOCK, then the Port | NEXT BOAT line, nothing clipped |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` failed). Not skipped. 0 console errors, 0 failed requests, no controls past an edge, nothing cut off; map 40% at 375x812, 34% at 360x640, 52% at desktop; 6 controls under 44 px at desktop (chart and option buttons): cosmetic, still true. Opened phone `08-more` and sideways `04-chart`: both read well.
- **Disabled dive arrows read 2.47:1** — MOBILE — Verified
  Evidence: probe on the page at 375x812 (was 1.69:1 before the 0.45 rule)   Impact: cosmetic, as designed.
- **Bots: 0% reach the deep or abyss, buy a boat, fit an upgrade, fire a torpedo, or sell to a people; 5 of 36 items ever held; 3% meet a people (Confluence only)** — CONSTITUTION (III) — Verified
  Evidence: `playtest.js 40 300`   Impact: hurts. The wall is income (A3, yours).
- No invariant broken in 9,966 turns; no errors thrown. firsthour: deaths 0/40.

**Questions for Sean** — none.

**Tomorrow** — D12 item 5 (does Jettison take two taps?), or a CALL on the surface level, where the bots meet one people only.

---
## 2026-12-07 — a captain with goods aboard is told somebody below will buy them

**Changed**
- A new Standing Order, "Somebody wants it", fires once at 120 m or deeper for a captain holding goods a people would buy who has charted no enclave yet. It says to find a glyph by pinging and steer into it. (C6, v44.)
- Nothing else changed: no price, income or odds moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C6: the "buyers" Standing Order | I.A, III.A.3; bots: 0% sold to a people, 0% met Dagon or Libertines | delete the `id: 'buyers'` entry in `BRIEFS` and `carriesTradeGoods` |

**Broke** — nothing. Battery green on arrival and after; dead functions none; `moved.js` 0 moved.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the new card | pick up a trade good, dive past 120 m | one card, Understood on screen on your phone on its side; do the words help or lecture? |
| 2 | the 600 m card (C4, still unseen) | Erebus past 600 m | one card, Understood on screen |
| 3 | the Port ledger (C5) | DOCK, then the Port | NEXT BOAT line, nothing clipped |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` failed again). Not skipped. No console errors or failed requests; map 34% at 360x640, 40% at 375x812; 6 controls under 44 px at desktop (chart and option buttons): cosmetic, still true. "Bestiary not on screen" is the button hidden until something is met: expected.
- **Bots: 0% reach the deep, buy a boat, fire a torpedo, sell to a people; 5 of 36 items held** — CONSTITUTION (III) — Verified
  Evidence: `playtest.js 40 300`   Impact: hurts. The wall is income (A3, yours).
- No invariant broken in 9,962 turns; no errors thrown.

**Questions for Sean** — none.

**Tomorrow** — read what a human-paced run banks, or open the new card on a screen at 869x285 (browse.js never holds goods at depth).

---
## 2026-12-06 — the harbour ledger says how far the next boat is

**Changed**
- The Port's ledger has a second line: `NEXT BOAT  Charon · 20 crates · 17 to go`, or "you can buy her now". (C5, v43.)
- Nothing else changed: no price, income or odds moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C5: the NEXT BOAT line on the Port ledger | I.A, III.A.1; bots bank a median 3 crates against 20 and nothing showed the gap (C3 slice 3) | make `nextBoatGoal` return `''` |

**Broke** — nothing. Battery green on arrival and after; dead functions none; `moved.js` 0 moved.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the new line | DOCK, then the Port | two lines of ledger, the count right, nothing clipped on your phone on its side |
| 2 | the wording | same | does "N to go" push you to bank? |
| 3 | the 600 m card (from C4, still unseen) | Erebus past 600 m | one card, Understood on screen |

**What the playtest found**
- Browser run used the box's Chromium (`playwright install --with-deps` failed, as before). Not skipped. No controls past an edge, no console errors; map 34% at 360x640, 40% at 375x812; 9 controls under 44 px (chart buttons, option toggles): cosmetic, still true.
- **Bots still never reach the deep, buy a boat or fit an upgrade; 0% on 20 content lines, median 3 crates banked** — CONSTITUTION (III) — Verified
  Evidence: `playtest.js 40 300`   Impact: hurts. The wall is income (A3, yours).
- No invariant broken in 9,966 turns; no errors. firsthour: deaths 0/40; the depth, crush, port, chart and jettison cards never fire in hour one (expected, the bot stays shallow).

**Questions for Sean** — none.

**Tomorrow** — C3 is shown to captains at both ends now; next, read what a human-paced run banks, or deepen the surface level (the bots meet 0 peoples besides Confluence).

---
## 2026-12-05 — a captain at the first hull's wall is told what lies past it

**Changed**
- At 600 m in the Erebus a Standing Order, "A deeper boat", says the deep lies past this hull's rating
  and that the yard builds the Charon for 20 crates. Bank, then DOCK. (C4, v42.)
- Nothing else changed: no price, income or odds moved.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C4: the "rating" Standing Order | I.A, III.A.3; bots stop at the Erebus's 1500 m rating (median 840 m, 0% reach the deep), nothing names the boat that goes past it | delete the `id: 'rating'` entry in `BRIEFS` |

**Broke** — nothing. Battery green on arrival and after; dead functions none; `moved.js` 0 moved.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the new card | new game, dive the Erebus past 600 m | one card, readable, Understood on screen, also on its side |
| 2 | the words | same | is "first thing on the ledger worth saving for" the right push? |
| 3 | the yard | DOCK, with crates | Charon row at 20 crates, as the card says |

**What the playtest found**
- Browser run used the box's Chromium; `playwright install --with-deps` failed, as before. Not skipped. No controls past an edge, no console errors; 9 controls under 44 px at 869x285 (chart buttons, option toggles): cosmetic, still true.
- **Bots stop at the Erebus's 1500 m rating; median max depth 840 m, 0% reach the deep, buy a boat or fit an upgrade; banked median 3 crates against the Charon's 20** — CONSTITUTION (III) — Verified
  Evidence: `playtest.js 40 300`; `rated = min(deepTarget, safeDepth)` in `tests/playtest.js`   Impact: hurts. The wall is income (A3, yours); C4 only makes it a goal.
- 33 of 40 captains survived; no invariant broken in 9,966 turns; no errors.
- The new card was not seen on a screen: `browse.js` never dives to 600 m.

**Questions for Sean** — none.

**Tomorrow** — C3 slice 3: show crates held against the Charon's price on the harbour board.

---

---
## 2026-12-04 — the sea map keeps a third of a short upright phone

**Changed**
- On a 360×640 phone with MORE open the sea map was a thin strip (24%). It is now
  34%. The message box above the controls is shorter there; a long message scrolls
  and a tap still opens the whole log. (C2, v41.)
- Taller phones, landscape, sideways and desktop are unchanged.

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C2: log capped at 3.1rem under 700 px tall, upright | II.A; `browse.js` small: map 153 px of 640 | delete the `C2 (2026-12-04)` CSS block, or raise `--c2-log` |

**Broke** — nothing. Battery green on arrival and after; dead functions none; `moved.js` 0 moved.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the message box | a short upright phone (about 640 tall), dive, ping | is two lines of the message enough, or too cramped? |
| 2 | the sea map with MORE open | same phone | a fair view of the sea |
| 3 | tap the message box | same | the whole log still opens |

**What the playtest found**
- Browser run used the box's Chromium; `playwright install --with-deps` failed, as the skill expects. Not skipped.
- **Sea map under a third at 360×640 with MORE open** — MOBILE — Verified, fixed tonight (C2).
- **Bots: 0% reach the deep or the abyss, a torpedo, a better boat or the upgrade shop; only 5 of 36 items ever held** — CONSTITUTION (III) — Verified
  Evidence: `playtest.js 40 300` output   Impact: hurts (C3 slice 1 next)
- No invariant broken in 9,892 turns; no errors thrown.

**Questions for Sean** — none.

**Tomorrow** — C3 slice 1: why captains never go down.

---


## 2026-12-03 — the Standing Order's button stays on screen on a short phone

**Changed**
- A Standing Order's **Understood** button no longer drops below the fold on
  Sean's own sideways phone (869×285), nor on 812×375 or 360×640. The words
  scroll; the title, button and footer stay put. (C1, v40.)

**Calls I made**

| call | why (article, evidence) | knob |
|---|---|---|
| C1: card as a column, button pinned, tighter type under 520 px tall | II.A; `browse.js` sideways listed `#brief-ok` below the viewport | delete the `C1 (2026-12-03)` CSS block above `#brief-off` |

**Broke** — nothing. Battery green on arrival and after; dead functions none.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | the first Standing Order | phone on its side, new game, tap Dive | Understood fully visible, text scrolls if long |
| 2 | the same, upright | phone portrait | nothing looks different |
| 3 | the sea map with MORE open | a 360×640 phone | still a thin strip (C2, not built) |

**What the playtest found**
- **Sea map is 24% of a 360×640 screen with MORE open** — MOBILE — Verified
  Evidence: `tests/out/browse.md`, small device, "UNDER A THIRD"
  Fix, if obvious: let MORE's panel take less height   Impact: hurts (this is C2)
- **Chart buttons 36–40 px tall; Options toggles 40 px** — MOBILE — Verified
  Evidence: `browse.md` "controls under 44 px"   Impact: cosmetic
- **Bots: 80% survive 300 turns; none reach the deep, abyss, a station, or a torpedo** — CONSTITUTION (III) — Verified
  Evidence: `playtest.js 40 300` NEVER REACHED list   Impact: hurts (C3)
- Browser run ran with the box's Chromium; `playwright install --with-deps` failed, as the skill expects.

**Questions for Sean** — none.

**Tomorrow** — C2 (the short-phone map), then C3 slice 1.

---

## 2026-12-02 (day, Opus, later) — Fathom is on botheyesshut.com, and a standing order: quality first

Sean asked for Fathom on his website, kept current with every build. He chose a
button there, "for now".

**Changed**
- His website, botheyesshut.com, has a **Fathom** button. It is in another repo
  and already deployed.
  - It links to the game on GitHub Pages, so it is always the live build, with
    nothing to sync.
  - It shows only to the people he picks.
- His standing order: *"I'm not insisting the game be inline script. It can be
  anything. Quality first, always. Standing orders."*
  - The skill's standing-rules table has it.
  - Hard line 6 no longer protects the one-file form. It keeps only "nothing
    reaches outside the repo" and "opens with no signal".
  - Changing the form is still a PLAN, because every instrument reads
    `fathom-chart.html`.
  - The routine's prompt says the same.

**Parked:** the game at its own address on his domain. The catch is saves:
- a new address is a new origin, and a campaign lives in the old one's storage;
- so the move needs a carry-over built and shipped first.

It is his to start. It is not a CALL for the night: it reaches outside the repo
and touches saves.

---

## 2026-12-02 (day, Opus) — the Night Shift builds on its own judgment now, held to the Fathom Constitution

Sean: *"I think this is a harmful bottleneck. I'd like to ease that
restriction."* The old guardrail, *"build only what's decided"*, is retired.

**Changed**
- `CONSTITUTION.md` holds Sean's "most important things", in his words: be fun,
  a pragmatic and pretty UI, depth at every level of play.
- The night's order is now: a red battery, a Verified bug, a `SEAN:` line, a
  DECIDED item, then its own **CALL**.
  - Taste is the night's to decide now: balance, tone, layout, art, a new
    mechanic, a name for something new.
  - Each call is written into the queue first, built as its own commit with a
    knob, and listed under **Calls I made**.
- An ASK is now only for the hard lines:
  - his standing rules;
  - undoing what he asked for;
  - the setting's canon;
  - the economy's ceiling;
  - saves;
  - the one-file platform.
- `browse.js` has Sean's own phone on its side as a device: `sideways`, 869×285.
  It already found something: the Standing Order's OK button needs a scroll
  there (call C1).
- The queue has a CALLS section with three to start:
  - C1, that OK button;
  - C2, what gives way on a short phone (last night's question, now the night's
    to answer);
  - C3, why captains never reach the deep.
- The cloud routine's prompt says the same.

**Broke** — nothing. No game code touched; no `sw.js` bump.

**For Sean** — strike or change any call with a `SEAN:` line under it, here or
in the queue. Nothing else waits on you.

---

## 2026-12-02 (night, Sonnet) — D12 item 3: the short phone, 360x640, is now watched every night

Battery green on arrival (after pulling four commits). No game code touched, so no `sw.js` bump.

**Changed**
- `browse.js` has a new device, `small` (360x640). No player-visible change.

**Broke** — nothing.
- Battery: ALL SUITES PASSED. `moved.js` not run, nothing in the game changed.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Open MORE on a 360x640 phone, or any short one | main sea screen | the sea strip is a thin band (153 px); can you still read the water? |
| 2 | Turn the phone sideways with the chart open | chart | sheet refits, both button rows on screen |
| 3 | Fire from below at a merchant (v39) | 60-120 m, near a sail | her card, her run, the radio call |

**What the playtest found**
- **On a 360x640 phone with MORE open the sea map is 153 px of 640, a quarter** — MOBILE — Verified
  Evidence: `tests/out/small/08-more.png` opened; `browse.md` "UNDER A THIRD". 375x812 reads 40%.
  Fix, if obvious: none; what gives way (log, HUD, control rows) is taste.   Impact: hurts
- Landscape: `#ping-power` (the ping slider) is below the viewport with Hold open; reachable by scrolling `#controls`. Still true, cosmetic — MOBILE — Verified (`browse.md`, landscape).
- Phone, landscape, desktop: 0 console errors, 0 failed requests, every card button on screen, nothing past the right edge. Bestiary step skipped (button hidden until met), as before.
- Bots, firsthour, reachable: not run tonight (the night's change touched only the test harness).

**Questions for Sean**
1. On a short phone (360x640) with MORE open, the sea map shrinks to a quarter of the screen. Should the log or the HUD give up height to it, or is that fine?

**Tomorrow** — D12 item 4: the `.btn:disabled` contrast, measured.

---

## 2026-12-01 (day, Opus, later) — ships can be fought from under the water, and each answers as she is built (v39, D14)

Sean said yes to A16: *"Yeah, do everything. Make sure that boats have a way to
fight back that matches their presumable capabilities."* The ledger entry FROM
BELOW in `FATHOM_NEXT.md` has the measurements and my calls.

**Changed**
- From 60 to 120 m down, a ship within three hexes that the Ear can hear can be
  torpedoed.
  - The ways in: the Attack button; FIRE; "Attack from below" on her colours
    card or after diving out of a gun action; "Take her from below" when she is
    coming about.
  - Her card shows her class by her screws, and nobody's colours unless you read
    them on the surface first.
- Each hull answers as she is built:
  - a courier runs and is gone;
  - a merchant cannot touch you, runs slowly and radios for help;
  - a warship cannot touch you either, but zigzags away fast;
  - a destroyer hunts you with depth charges, pass after pass, until you go
    below 180 m or she loses you (rig for silent).
- The first fish always hits. After that she zigzags and may dodge.
- A ship sunk from below takes her whole hold to the bottom, and Follow her down
  is right there.
- The tutorial: a new Standing Order, "Fighting a ship". At the first sail you
  see, it tells you to take torpedoes aboard as soon as you can, and why you
  would still fight on the surface sometimes.

**Broke** — nothing.
- Battery green. `encounter.test` §12 adds 37 checks, and they fail on v38.
- Dead functions 0.
- `browse.js` plants a ship and fights it from below at phone and landscape,
  with every button on screen and 0 console errors.
- Seen in the real page at 869x285 and 375x812.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Buy torpedoes, dive to 60 m near a merchant, tap ATTACK | open sea | her card; she runs and calls for help; she can't hurt you |
| 2 | Try the same on a destroyer | Con-Fed water | she comes over you with charges; Go deep gets you out |
| 3 | Sink one from below, then Follow her down | anywhere | her whole hold is on the wreck |

**Questions for Sean** — none new.

---

## 2026-12-01 (day, Opus, from Sean's phone) — the chase, the orders, the round, the gauges, landscape (v37); sunk ships are wrecks (v38)

Not a night: a day session on Sean's playtest. The ledger entry SEAN'S PHONE,
2026-12-01 in `FATHOM_NEXT.md` has the measurements.

**Changed**
- Approach the vessel steers round the pier and headlands. It used to quit after
  one hex with "the way ahead is not open": 0 of 40 such chases reached the sail
  before, 35 of 37 after.
- A Standing Order or tip never opens over a ship's card, or while the boat is
  under way.
- A sail that has had her card is one line when she comes back into sight, not a
  second card.
- The hull and air gauges read whole numbers. Storm wear and the still now pay in
  whole points, at the same rates.
- The action: a banner for each shot and each reply, two hull gauges that slide,
  the picture jolts, the card shakes, a sinking picture, and the HUD and the phone
  feel every hit (Options: Vibration).
- A phone on its side: the chart takes the whole left side. Card buttons sit
  beside the words; upright, they are pinned to the card's foot. That answers B6's
  question without hiding anything.
- **v38, D13:** a ship that goes down is a wreck on the bottom of her hex. Half
  her hold comes aboard and half goes down in her. On the card where she sinks,
  **Follow her down** dives beside her a step at a time and opens her deck.

**Broke** — nothing. Battery green; `encounter.test` §10 and §11 add 25 checks, and each fails on the build before it; dead functions 0; `browse.js` clean at phone and landscape.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Fire on a ship until she sinks | surface, any hull | something new on every press; then Follow her down |
| 2 | Turn the phone on its side and sail about | main screen | the chart fills the left; nothing hidden |
| 3 | Approach a sail with the pier or land in between | near the dock | she steers round and reads her colours |

**Questions for Sean**
- A16 in the queue: fight ships from under the water? A proposal, with the reasons to still fight on the surface.

---

## 2026-12-01 — D12 item 2 done: turning the phone with the chart open is now watched every night

**Changed**
- Nothing in the game. The browser playtest now turns the phone under an open sea chart and back, at every width, and checks the sheet and its buttons stay on screen.
- No new build; `sw.js` untouched (still v36).

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0. Only `tests/browse.js` changed. The new check failed once with the chart's redraw switched off, then passed.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Open the chart upright, then turn the phone on its side | sea chart | the sheet refills the screen; both button rows still reachable |
| 2 | Turn it back upright with the chart still open | sea chart | the sheet returns to its old shape, nothing cut off |
| 3 | Start a new campaign and read the first ten turns | sea, phone | anything you have to guess at |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install` failed, as the skill expects): phone, landscape, desktop: nothing past the edge, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- Rotation with the chart open holds — MOBILE — Verified
  Evidence: `tests/out/phone/05-chart-rot.png` (opened): sheet 800x250 with head and foot on screen; `browse.md` rotation lines at all three widths
  Fix, if obvious: none needed   Impact: none
- **The long boat card still needs one scroll to reach "Carry on" in landscape** — MOBILE, BUTTONS — still true (B6; waiting on your answer below)
  Evidence: `browse.md` landscape cards line (boat-signal)   Impact: cosmetic
- Bots, 40 x 300: 8 of 40 died (6 air, 2 hull); no invariant broken; median 3 crates banked (the income question, yours); the deep and abyss reached 0%. First hour: 0 of 40 died; collision hull cost 8, explained. Dead functions 0.

**Questions for Sean**
- Still open from yesterday: on a phone on its side, may a long card hide its picture so every button fits without a scroll?

**Tomorrow** — D12 item 3: a 640 px-tall phone (360x640) in `browse.js`.

---

## 2026-11-30 — B6 built: cards on a phone on its side open at the top, with the buttons in reach

**Changed**
- Every card (a sail, a boat, an encounter) now opens at the top of its box. Before, the second card could open already scrolled, with the picture sliced off.
- On a phone on its side the picture is smaller, the box tighter and the text a little smaller, so the first boat card shows picture, the Ear's line and both buttons. New build, v36.
- Upright phone and desktop: unchanged.

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held. The new card check in the browser run failed on the old build first.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Meet a boat under water, press Signal, phone on its side | sea, landscape | the picture small and whole, the buttons easy to reach; is the picture too small now? |
| 2 | Open any long card sideways (the second boat card) | landscape | it opens at the top; "Carry on" still needs one scroll. Acceptable? |
| 3 | Same cards, phone upright | sea, portrait | nothing changed from before |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install` was refused by the network, as expected): phone, landscape, desktop: nothing past the edge, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. Under 44 px unchanged (chart and Options buttons, 36-40 px).
- **The long boat card ("Signalled") still needs one scroll to reach "Carry on" in landscape** — MOBILE, BUTTONS — Verified
  Evidence: `tests/out/landscape/21-boat-signal.png`, `browse.md` cards line
  Fix, if obvious: hide the picture on the second card or shrink the text further; that is a taste call, so a question below   Impact: cosmetic
- Opened `landscape/20-boat-card.png`, `21-boat-signal.png`. Phone and desktop cards read by the audit line only (every button on screen, box at its top), not opened.
- Bots, 40 x 300: 7 of 40 died (6 air, 1 hull); no invariant broken over 9966 turns; 5 of 36 items ever held; median 3 crates banked (the income question, yours). Yesterday's report said 0 deaths for the same run; I did not find why the count differs. First hour: collision hull cost 8, explained. Dead functions 0.

**Questions for Sean**
- On a phone on its side, may a long card hide its picture so every button fits without a scroll?

**Tomorrow** — D12 item 2: a real rotation with the chart open, 375x812 to 812x375.

---

## 2026-11-29 — D12 item 1 done: the boat cards, seen in a browser; landscape cuts them off

**Changed**
- Nothing in the game. The browser playtest can now plant a boat under water and press Signal, so the boat cards are seen every night.
- No new build; `sw.js` untouched.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0. Only `tests/browse.js` changed.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Turn the phone sideways when any card is up (a sail, a boat) | landscape | the picture fills the screen and the buttons are off the bottom; does it feel broken to you? |
| 2 | Meet a boat under water, press Signal | sea, phone upright | the Ear's line, the signal, her colours on the second card |
| 3 | Start a new campaign and read the first ten turns | sea, phone | anything you have to guess at |

**What the playtest found**
- Browser playtest RAN (box Chromium), phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- **A card's picture fills a landscape phone and its buttons are below the fold** — MOBILE, BUTTONS — Verified
  Evidence: `tests/out/landscape/20-boat-card.png` (art only), `21-boat-signal.png` (picture cut off at the top; the box kept its scroll)
  Fix, if obvious: reset the scroll on open; cap the picture by height in landscape   Impact: hurts. Queued as B6.
- Boat cards upright: fine. Opened `phone/20-boat-card.png` and `21-boat-signal.png`. Desktop not opened.
- Opened `04-chart` at phone and landscape: fine. Under 44 px unchanged (chart and Options buttons, 40 px).
- Bots, 40 x 300: 0 deaths, no invariant broken over 9958 turns; 5 of 36 items ever held; nothing reached the deep, a station, or a people (the income question, yours). Dead functions 0. First hour: 0 deaths of 40.

**Questions for Sean**
- Do you play with the phone sideways at all? If not, B6 can wait behind everything else.

**Tomorrow** — B6 (the cards in landscape), then D12 item 2: a real rotation with the chart open.

---

## 2026-11-28 — D11 landed, in part: new worlds make a deep Dagon enclave near home a city

**Changed**
- In a new world, the first deep Dagon enclave within 60 hexes of the dock is a city, unless one already stands that near. New build, v35.
- Saved campaigns are untouched: the rule only runs in worlds made from now on.
- It does not put a city in every world. Only worlds that already have a deep Dagon enclave near home get one (about 22 of 60).

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held. The new check failed on the old build first.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Start a new campaign and chart toward deep water near home | sea, phone | whether a city turns up within reach, or the water is still empty |
| 2 | Load an old save and sail the same water | sea | nothing new: the old world is as it was |
| 3 | Reach a city and open the trade window | a city | the Lights lines and the diplomacy panel read as before |

**What the playtest found**
- Browser playtest RAN (box Chromium). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- I opened two phone screenshots (`04-chart`, `17-descend-2`): the chart sheet is fine; the depth strip shows 0 and 2600, clear of the recenter button. Landscape and desktop screenshots not opened, so nothing is claimed about them.
- Under 44 px, unchanged: chart buttons and Options toggles (36-40 px). Bestiary step skipped (button hidden until met).
- Bots, 40 x 300: 0 deaths of 40, no invariant broken over 9958 turns; 5 of 36 items ever held; nothing reached the deep, a station or a people (the income question, yours, not retuned). Dead functions 0.
- Nothing new.

**Questions for Sean**
- D11 measured fine (a deep place within 60 hexes in 60 of 60 worlds), but the rule as worded only makes a city where a deep Dagon enclave already spawned there. Should I force one into every new world, placed by hand near home? That is a new placement, so I did not build it.

**Tomorrow** — D12, item 1: the underwater boat cards, seen by a browser.

---

## 2026-11-27 — D10 landed: on foot you can see the walls, and the strip has numbers

**Changed**
- On foot, walls, floors and rubble are brighter. A lamplit wall now reads against the dark; the dark comes from what you have not seen.
- A place you have been but cannot see now is remembered at 0.6, not 0.4.
- The depth strip at the right of the sea map shows 0 at the top and its real bottom (for example 2600). It was blank before. New build, v34.

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held. The new check failed on the old build first.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Step ashore into any ruin or cave | on foot, phone | walls, floor and the lamp's edge: bright enough, or did the dark go too far? |
| 2 | Walk away from a room and look back | on foot | the remembered rooms still read as a map |
| 3 | Sail, then dive deep | sea, phone | the numbers on the strip: readable, and clear of the ⊕ button |

**What the playtest found**
- Browser playtest RAN (box Chromium). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- I opened the phone screenshots on foot (before and after) and the sea screen. On foot the room reads clearly now; the strip numbers are small but there and clear of the button. I did not open the landscape or desktop screenshots.
- The map's real background is pure black, not the `#081420` the queue assumed. Built as written; numbers are in the ledger.
- Under 44 px, unchanged: chart buttons and Options toggles (36-40 px). Bestiary step skipped (button hidden until met).
- Bots, 40 x 300: 33 survived, 0 invariants broken over 9966 turns. Median 3 crates banked (max 9); 6 of 36 items ever held. Nothing reached the deep, a station or a people (income question, yours, not retuned). First hour: 0 deaths of 40. Dead functions 0.
- Nothing new.

**Questions for Sean**
- Still open: a won Break away leaves a boat hostile if you shot first. Right, or should a won break calm her too?
- Still open: the edge arrows read faint on dark water. Brighter than 70%, or leave it?

**Tomorrow** — D11, a city within reach of home (measure first).

---

## 2026-11-26 — D9 landed: edge arrows to what you know is out there

**Changed**
- On the sea map, each of the three nearest charted, unworked prizes or open leads that is off screen gets a small triangle at the rim, on its bearing. Prize colour, leads gold, 70% opacity.
- No label and not tappable. None with the chart sheet open or on foot. New build, v33.

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Chart a wreck, sail until it is off screen | sea, phone | a triangle at the rim pointing at it; it vanishes when it scrolls on |
| 2 | Work that wreck | sea | its arrow is gone |
| 3 | Have four known prizes off screen | sea | only the nearest three; is it clutter, or just right? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` was not what ran, the box's own Chromium was). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened two phone screenshots (`04-chart`, `02-look`): the chart sheet looks fine, and one faint arrow shows at the top rim of `02-look`. Others unopened, so nothing about them is claimed.
- Under 44 px, unchanged: chart buttons and Options toggles (36-40 px). Bestiary step skipped (button hidden until met).
- Bots, 40 x 300: 33 survived, 0 invariants broken over 9966 turns. Median 3 crates banked (max 9); 6 of 36 items ever held. Nothing reached the deep, a station or a people (income question, yours, not retuned). First hour: 0 deaths of 40. Dead functions 0.
- Nothing new.

**Questions for Sean**
- Still open: a won Break away leaves a boat hostile if you shot first. Right, or should a won break calm her too?
- The arrow reads faint on the dark water. Brighter than 70%, or leave it?

**Tomorrow** — D10, the walls on foot and the depth numbers.

---

## 2026-11-25 — D8 landed: a destroyer follows you down, not far

**Changed**
- Dive from the surface with a hunting destroyer (Libertines or Confluence) within 3 hexes and the Ear says: screws overhead, she is turning to pass over us.
- Your next move she makes one pass: about 18 hull at 60 m, 11 at 120 m, 5 at 180 m, nothing deeper. Silent running halves it. Surface first and there is no pass.
- Below 180 m the line is: charges, a long way above, she cannot reach this deep. Mariner destroyers and merchants do nothing. New build, v32.

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held. One slip of mine, fixed before landing: the Ear's line first carried a tag the Ear is not allowed (`mate.test` caught it), so it is now a sonar contact line.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Anger the Libertines, let a destroyer close to 3 hexes, dive | sea, phone | the Ear's warning reads like the Ear; the pass lands on the next move, not the dive |
| 2 | Same dive, then go deeper before the next move | sea | 18 down to 5 feels like a reason to run deep, not a coin flip |
| 3 | Same dive, rig silent | sea | about half the damage, and you can tell why |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened no screenshots today, so nothing about how it looks is claimed.
- Under 44 px, unchanged: chart buttons and Options toggles (36-40 px). Bestiary step skipped (button hidden until met).
- Bots, 40 x 300: 32 survived, 0 invariants broken over 9958 turns. Median 3 crates banked (max 9); 5 of 36 items ever held. Nothing reached the deep, a station or a people (income question, yours, not retuned). First hour: 0 deaths of 40. Dead functions 0.
- Nothing new.

**Questions for Sean**
- Still open: a won Break away leaves a boat hostile if you shot first. Right, or should a won break calm her too?

**Tomorrow** — D9, edge arrows to what you know is out there.

---

## 2026-11-24 — D7 landed: a relic is always worth a crate

**Changed**
- At any harbour, with a relic in the vault, the port panel shows a new row: Sell a relic to the collectors, 1 relic for 1 crate. One tap, one relic.
- The log says: the collectors weigh it in their hands and pay a crate, with bank and vault counts.
- Nerve and the torpedo price (2 relics for 3) are unchanged. New build, v31.

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Bring a relic home, open the port panel | port, phone | "The Collectors" at the foot of the list; one tap gives +1 bank, -1 vault; the row is gone at an empty vault |
| 2 | Same panel with several relics | port | one crate each feels like a floor, not a reason to sell what you meant to keep for torpedoes |
| 3 | Rotate with the port panel open | port | the new rows are not cut off (never seen on a screen) |

**What the playtest found**
- Browser playtest RAN (box Chromium). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I read `browse.md` only and opened no screenshots today, so nothing about how it looks is claimed.
- Under 44 px, unchanged: chart buttons and Options toggles (36-40 px). Bestiary step skipped (button hidden until met). Abandon below the fold, reachable by scrolling.
- Bots, 40 x 300: 33 survived; 0 invariants broken over 9966 turns. Median 3 crates banked (max 9); 5 of 36 items ever held. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned). First hour: 0 deaths.
- Nothing new.

**Questions for Sean**
- Still open: a won Break away leaves a boat hostile if you shot first. Right, or should a won break calm her too?

**Tomorrow** — D8, a destroyer follows you down, not far.

---

## 2026-11-23 — D6 landed: sound starts off, her passage, Continue, and the pressure in numbers

**Changed**
- First launch is silent everywhere, with one pop-up at cast-off: Options, then Sound. A choice you have made is never overridden.
- A boat's colours card now says where she sailed from and where she is bound.
- After a reload the title button reads Continue, and the log says who is aboard and what is still open.
- Past her rated depth the hull tells you the cost in numbers: a tick, a groan, then "Take her up". Said when the number changes, else every fifth move. New build, v30.

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Clear site data, open the game, press Dive | first launch, phone | silent; the sound pop-up reads right; turning sound on in Options sticks across a reload |
| 2 | Reload a campaign that has hands and a lead | title, then log | button says Continue; the Aboard line reads like the Mate, not a ledger |
| 3 | Take the Erebus 30 m, then 300 m, past her rating | sea | the three bands feel proportionate; not a wall of text when you sit deep |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened phone `04-chart`, `06-more`, `17-descend-2` and `00-title`: all read cleanly. Landscape not opened.
- Under 44 px, unchanged and deliberate: chart buttons and Options toggles (36-40 px). Bestiary step skipped (button hidden until met). Abandon below the fold on phone, reachable by scrolling.
- Bots, 40 x 300: 33 survived; 1 hull failure; 0 invariants broken over 9966 turns. Median 3 crates banked (max 9); 6 of 36 items ever held. Nothing reached the deep, a station, or selling (income question, yours, not retuned). First hour: 0 deaths.
- The browser run never meets a boat or goes past her rating, so the new colours line and pressure lines were checked by the suites only, not seen on a screen.
- Nothing new.

**Questions for Sean**
- Still open from last night: a won Break away leaves a boat hostile if you shot first. Right, or should a won break calm her too?

**Tomorrow** — D7, a relic is always worth a crate.

---

## 2026-11-22 — A hostile boat you signal under water now comes about: fire first, or one thin chance to break away

**Changed**
- Signal a boat under water that holds a grudge and you get a COMING ABOUT card, in her colours, instead of one log line.
- With fish in the racks you may Fire first. Without, or if you would rather, Break away: about four in ten.
- Break away won: she loses you and stops hunting. Lost: if she can shoot, her torpedo is in the water, two turns.
- Friendly boats still get the plain "Signalled" card. New build, v29.

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` 0 moved, 189 held.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Signal a Con-Fed or Dagon boat alongside under water, with torpedoes | sea, below the surface | the card reads right; Fire first dents her; does the card feel like the surface one? |
| 2 | Same, unarmed, press Break away a few times (new boats) | sea | about four in ten get away; the lost one gives you the torpedo warning |
| 3 | Rotate the phone with the new card up | card | nothing cut off (card never seen on a screen, the browser run cannot meet a boat) |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop on v29: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened phone `04-chart`, `06-more`, `17-descend-2`: all read cleanly. Landscape not opened.
- Under 44 px, unchanged and deliberate: chart buttons and Options toggles (36-40 px). Bestiary step skipped (button hidden until met). Abandon below the fold on phone, reachable by scrolling.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9960 turns. Median 3 crates banked (max 9). 5 of 36 items held. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned). First hour: 0 deaths.
- Nothing new.

**Questions for Sean**
- If you shot first, a boat stays hostile even after a won Break away (the spec only clears her grudge, not your act). Right, or should a won break calm her too?

**Tomorrow** — D6, the four small ones.

---

## 2026-11-21 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v28).
- The one open D2 piece that is not yours is the Ear's line before a boat is alongside. It is a new line in the Mate's voice, which is tone, so I left it for your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Signal a boat alongside under water, from each people if you can | sea, below the surface | the result card's hull is in her colours; do the four peoples read apart? |
| 2 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop on v28: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened one screenshot (phone `04-chart`, taken on the previous build, before I pulled): the chart reads cleanly. No claim about the others, and none about the new boat card (the browser run never meets a boat under water).
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone, reachable by scrolling.
- Bots, 40 x 300 (run on the previous build, before I pulled): 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9958 turns. Median 3 crates banked (max 9). Only 5 of 36 items held. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned). First hour, 40 captains: 0 deaths.
- Nothing new.

**Questions for Sean**
- (Carried) For the Ear's line before a boat is alongside, a new line in the Mate's voice: want it, or leave her silent until alongside?
  SEAN: "D2 yes" (2026-11-21, his reply in a day session, relayed by Opus). Nothing to build: the Ear already names another boat at range, by its engine noise. See D5 in the queue.
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
  SEAN: "D2 yes" (2026-11-21, relayed by Opus). It is queued as D5, with the card's words and odds written out.
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?
  SEAN: "carried = use your best judgment" (2026-11-21, relayed by Opus). Kept, as the bestiary is.

**Tomorrow** — the Ear's line, if you say yes; otherwise verification depth.
(Superseded 2026-11-21 by Opus: Sean answered the whole ASK list. The next night builds D5, then D6 to D12, in order.)

---

## 2026-11-20 — A boat you have signalled under water now shows her own colours

**Changed**
- Signal a boat alongside under water and her card is drawn with her people's paint on the hull. Before the signal she is still the plain dark boat.
- Same picture on the "Signalled" result card and if you press the button on her again.
- New build, v28 (phones pick it up).

**Broke** — nothing. Battery green on arrival and after (ALL SUITES PASSED); dead functions 0; `moved.js` moved nothing.

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Signal a boat alongside under water, from each people if you can | sea, below the surface | the result card's hull is in her colours (Mariners, Libertines, Con-Fed, Dagon): do they read apart? |
| 2 | Press the button on her a second time | sea | her card keeps the paint; only "Leave her be" |
| 3 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened one screenshot (phone `04-chart`): the chart reads cleanly. No claim about the others. I did not open a screenshot of the new card: the browser run never meets a boat under water, so the paint itself is checked by `encounter.test` (the card's scene and flag, and that the picture differs by people) and not by eye.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9963 turns. Median 3 crates banked (max 9). Only 5 of 36 items held in the items run. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned).
- Nothing new.

**Questions for Sean**
- (New) I took the 2026-11-19 note in the queue as settled: her picture and the Ear's line before she is alongside are mine under D2's terms. Built the picture only. For the Ear's line, a new line of the Mate's voice: want it, or leave her silent until alongside?
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — the Ear's line before she is alongside, if you say yes; otherwise verification depth.

---

## 2026-11-19 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened one screenshot (phone `04-chart`): the chart reads cleanly, nothing cut off. No claim about the others.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9966 turns. Median 3 crates banked (max 9). Only 7 of 36 items ever held. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned). First hour, 40 captains: 0 deaths.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-18 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened one screenshot (phone `04-chart`): the chart reads cleanly, nothing cut off. No claim about the others.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over about 9960 turns. Median 3 crates banked (max 9). Only 7 of 36 items ever held. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned).
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-17 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I opened no screenshots tonight, so no claim about how they look.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling.
- Bots, 40 x 300: 32 survived; 6 ran out of air, 2 hull failure; 0 invariants broken over 9966 turns. Median 3 crates banked. Only 5 of 36 items ever held. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned).
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-16 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` was refused by the proxy, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I read the report; I opened no screenshots tonight, so no claim about how they look.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling the list.
- Bots, 40 x 300: 32 survived; 6 ran out of air, 2 hull failure; 0 invariants broken over 9966 turns. Median 3 crates banked. Only 5 of 36 items ever held. Nothing reached the deep, a station, or selling to a people (income question, yours, not retuned).
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-15 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- I opened two screenshots, phone `04-chart` and `06-more`. Both read cleanly: nothing cut off, the Echo line names reach and cost. The rest I did not open.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling the list.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9962 turns. Median 3 crates banked. Only 5 of 36 items ever held. Nothing reached the deep, a station, Dagon or the Libertines, or selling to a people (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Note: the checkout came up on a detached HEAD, two commits behind; I moved to main and fast-forwarded before working.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-14 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 52% at desktop.
- I opened four screenshots: phone `04-chart`, `06-more`, `16-descend` and landscape `04-chart`. All read cleanly, nothing cut off; the Echo line names reach and cost. The rest I did not open.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (40 px). Bestiary step skipped: its button is hidden until met.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9966 turns. Median 3 crates banked (max 9). 7 of 36 items ever held. Nothing reached the deep, a station, Dagon or the Libertines (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-13 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- I opened two phone screenshots, `04-chart` and `16-descend`: chart and sea screen read cleanly, nothing cut off. The other screenshots I did not open.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold, reachable by scrolling the list.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9966 turns. Median 3 crates banked (max 9). Only 5 of 36 items ever held. Nothing reached the deep, a station, Dagon or the Libertines (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-12 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed to download, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%. I read the report; I opened no screenshots tonight, so no claim about how they look.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling the list.
- Bots, 40 x 300: 33 survived; 6 ran out of air, 1 hull failure; 0 invariants broken over 9965 turns. Median 3 crates banked. Only 5 of 36 items ever held. Nothing reached the deep, a station, Dagon or the Libertines, or selling to a people (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Note: the checkout came up on a detached HEAD again; I moved to main and fast-forwarded before working.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-11 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue still has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed to download, as expected). Desktop block read in full: nothing past the edge, no clipped text, 0 console errors, 0 failed requests, map 52%. Phone and landscape ran without the run failing; I read only the tail of the report, not those blocks, and opened no screenshots tonight, so I make no claim about how they look.
- Under 44 px at desktop, unchanged and deliberate: chart undo/clear/go and Options toggles (40 px). Bestiary step skipped: its button is hidden until met.
- Bots, 40 x 300: 32 of 40 survived; 6 ran out of air, 2 hull failure; 0 invariants broken over 9956 turns. Median 3 crates banked. Only 5 of 36 items ever held. Nothing reached the deep, a station, Dagon or the Libertines, or selling to a people (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Note: the checkout came up on a detached HEAD, two commits behind; I moved to main and fast-forwarded before working.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

## 2026-11-10 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue still has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed to download, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- Screenshots opened this time, phone: chart, more (the ping line), descend. Nothing ugly: chart sits whole inside the screen, the Echo line reads cleanly, controls all on screen.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling the list.
- Bots, 40 x 300: 32 of 40 survived; 6 ran out of air, 2 hull failure; 0 invariants broken over 9958 turns. Median 3 crates banked (max 9). Only 4 of 36 items ever held. Nothing reached the deep, a station, Dagon or the Libertines, or selling to a people (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-09 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue still has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed to download, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- No screenshots were opened tonight; the measurements are clean, but that is not a look.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling the list.
- Bots, 40 x 300: 32 of 40 survived; 6 ran out of air, 2 hull failure; 0 invariants broken. Median 3 crates banked (max 9). 38% ever picked up cargo; 0% followed the sounder down. Nothing reached the deep, a station, Dagon or the Libertines, or selling to a people (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-08 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue still has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed to download, as expected). Phone, landscape, desktop: nothing past the edge, nothing cut off, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- I opened phone `04-chart`: nothing cut off, chart inside its frame. The other screenshots were not opened tonight; their measurements are clean.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (36-40 px). Bestiary step skipped: its button is hidden until met. Abandon sits below the fold on phone and landscape, reachable by scrolling the list.
- Bots, 40 x 300: 31 of 40 survived; 6 ran out of air, 3 hull failure; 0 invariants broken. Median 3 crates banked (max 9). 38% ever picked up cargo; 0% followed the sounder down. Nothing reached the deep, a station, Dagon or the Libertines, or selling to a people (income question, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision explained, in the right order.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-07 — Nothing decided left to build; the night watched, and found nothing new

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue still has no BUG and no DECIDED item but D2 slice 2 (her own paint, a coming-about card). It waits on your answer. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Rotate the phone with the chart open | chart | nothing cut off through the turn (still never driven by a real rotation) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", then the result card |
| 3 | Ping at the default dial, then louder | sea | the Echo line names the reach and the cost; is the cost worth it? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed to download, as expected). Phone, landscape, desktop: nothing past the edge, nothing below the fold, no clipped text, 0 console errors, 0 failed requests. Map 40% / 63% / 52%.
- I opened phone `02-look`, `04-chart`, `06-more`, `17-descend-2` and landscape `04-chart`: nothing cut off, labels legible, chart sits inside its frame.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (40 px). Bestiary step skipped: its button is hidden until met.
- Bots, 40 x 300: 33 of 40 survived; 6 ran out of air, 1 hull failure; no world trap. Median 3 crates banked (max 9). 38% ever picked up cargo; 0% followed the sounder down. Nothing reached the on-foot layer, a station, a people (Dagon, Libertines), or selling to one (A3, yours, not retuned).
- First hour: 0 deaths in 40; first ping names its reach (18); first collision is explained and in the right order.
- Nothing new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-06 — Nothing decided left to build; last night's first-collision worry was the probe, not the game

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- `tests/firsthour.js` fixed: its "first collision" probe looked for a tip as a log line (tips are cards now) and reused a walk that had already used up the once-only tip. It now says "explained: yes".
- No `SEAN:` line anywhere, so D2 slice 2 (her own paint, a coming-about card) is still waiting on you.

**Broke** — nothing. Battery green on arrival and after; dead functions 0.

**Test these three** — no change needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Hit rock on purpose in your first minute | sea | a line saying what hit and "-N hull", then one tip card (it may wait behind a card already open) |
| 2 | Signal a boat alongside under water | sea | the card, "Signal her" / "Leave her be", and its result card |
| 3 | Rotate the phone with the chart open | chart | nothing cut off through the turn (never driven by a real rotation) |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%. I did not open the screenshots tonight.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (40 px); landscape also chart up/down/fit. Bestiary step skipped: its button is hidden until met.
- Bots, 40 x 300: no invariant violated in 9,966 turns; 5 of 36 items ever held; torpedoes, deep, abyss, selling to a people, upgrades at 0% (A3, yours, not retuned).
- First hour: 0 deaths, median 3 tips a run.
- **Last night's first-collision finding is withdrawn** — BUTTONS, FORTY — Verified
  Evidence: `hullStrike` in the source logs "<sentence> -N hull." tagged IMPACT and calls `tip('impact')`; the probe now reports explained yes.
  Impact: cosmetic (it was the harness)
- Nothing else new.

**Questions for Sean**
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- (Carried) What a captain has learned about each creature (`state.lore`) survives a new ocean, as the bestiary does. Should a new ocean forget it?

**Tomorrow** — D2 slice 2 if you answer the coming-about question; otherwise verification depth.

---

## 2026-11-05 — Nothing decided was left to build; the night watched instead

**Changed**
- Nothing a player will notice, on purpose. No game code touched, so no new build (stays v27).
- The queue has no BUG and no DECIDED item left but D2 slice 2 (her own paint, a coming-about card), and that waits on your answer to last night's question. No `SEAN:` line was found anywhere.

**Broke** — nothing. Battery green on arrival (ALL SUITES PASSED); dead functions 0; element ids asked for but absent: none.

**Test these three** — no change tonight needs a thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Hit rock on purpose in your first minute | sea, DESCEND into the floor | does the hull loss come with a line saying why? (the first-hour bot says no — see below) |
| 2 | Ping at the default dial, then once louder | sea | the Echo line names the reach and what it cost; does the cost feel worth it? |
| 3 | Open the chart, then Muster, then Options | phone | nothing cut off; Abandon sits low in Options and you scroll to it |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed again, as expected). Phone, landscape, desktop: nothing past the edge, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%. I opened phone 04-chart and 06-more: clean at rest.
- Under 44 px, unchanged and deliberate: chart undo/clear/go, Options toggles (40 px); in landscape also chart up/down/fit. Bestiary step skipped: its button is hidden until met.
- Bots, 40 x 300: 7 of 40 captains died (6 air, 1 hull); survival 70–90% by style; median 3 crates banked (max 9); 3 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades at 0% (A3, yours, not retuned). No invariant violated in 9,966 turns.
- First hour, 40 captains: 0 deaths; the depth, crush, port, chart and jettison tips fire in 0 of 40 (the hour is spent at the shelf); median 3 tips a run.
- **The first collision costs 8 hull and the harness says no line explains it** — BUTTONS, FORTY — Suspected
  Evidence: `tests/firsthour.js` "THE FIRST COLLISION": "and now explained NO", "in the right order NO". The probe forces the ram, and I did not look in the source for the cause.
  Fix, if obvious: none yet; wording is yours.   Impact: hurts
- Nothing else new.

**Questions for Sean**
- (Carried) What a captain has learned about each creature survives a new ocean, as the bestiary does. Should a new ocean forget it?
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?
- The first-collision finding above: should a ram into rock log a line saying what hit you and why it cost hull?

**Tomorrow** — D2 slice 2, if you answer the coming-about question; otherwise verification depth, starting with the first-collision line.

---

## 2026-11-04 — The signal dive team loses its dead weight; its dice are pinned by a test

**Changed**
- Nothing a player will notice, on purpose. The diver's dice (relic, crate, snag, pocket, hazard) are exactly what they were.
- `startExpedition` no longer takes a kind it never used, and the expedition no longer carries a `type` nothing read. The beach arm of the old code was already gone; this took what was left.
- New check `expedition.test`: pins every band of the dive team's dice at both edges. It fails 3 checks against the old build. Build is v27.

**Broke** — nothing. Battery green on arrival and after (expedition.test added); dead functions 0; moved.js 0 moved, 189 held.

**Test these three** — D4 needs no thumb, so the three most useful tries:

| # | what | where | look for |
|---|---|---|---|
| 1 | Work a signal: sail onto a SIGNAL hex and wait | sea | divers surface crates, relics and the odd snag as before; the team comes in when you move off |
| 2 | Rotate the phone with the chart open | sea chart, landscape | the chart and its buttons still sit cleanly (I opened the screenshot; it looked right at rest, but not through a rotation) |
| 3 | Start a dive, look at the first log lines | title, Dive | can you tell what to do in the first minute without the Standing Orders? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed again). Phone, landscape, desktop: nothing past the edge, nothing cut off, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%. Opened and looked at phone 06-more, phone 04-chart, landscape 04-chart: clean at rest.
- Under 44 px, unchanged and deliberate: chart undo/clear/go and Options toggles (40 px). Bestiary step skipped: its button is hidden until met.
- Bots, 40 x 300: 8 of 40 captains died (6 air, 2 hull); survival 70–90% by style; median 3 crates banked (max 9); 6 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades at 0% (A3, yours). No invariant violated in 9,957 turns. Last night's run had 0 deaths; a different run of the same bots, so I would not read a trend into it.
- First-hour bot: ran, output not mined beyond the headline.
- Nothing new that is Verified and structural.

**Questions for Sean**
- (Carried) What a captain has learned about each creature survives a new ocean, as the bestiary does. Should a new ocean forget it?
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?

**Tomorrow** — nothing DECIDED is left in the queue but D2 slice 2 (her own paint; a coming-about card), which waits on your answer above. If none comes, the night spends itself on verification depth.

---

## 2026-11-03 — A new world now starts with full water tanks, and restart() has a test

**Changed**
- A captain who died of thirst and began a new ocean started on an empty tank with the still left running. Now every new boat has full tanks, and the still and the rain are off. Build is v26.
- New check `restart.test`: it dirties every one of the 65 state fields, restarts, and fails on any that comes back changed. It fails against the old Standing Orders leak, so it can catch one.
- The locked-door test now saves and loads through the game's real save code instead of copying a list by hand.

**Broke** — nothing. Battery green on arrival and after (restart.test added); dead functions 0; moved.js 0 moved, 189 held; no invariant violated in 9,954 bot turns.

**Test these three** — thumb work:

| # | what | where | look for |
|---|---|---|---|
| 1 | Run low on water, die or Abandon, start a new world | Options, then Dive | does the water gauge read full, and is the Still button off? |
| 2 | Start a new world after finishing the Standing Orders | title, Dive | do the Standing Orders come back? |
| 3 | Open a locked hatch on a wreck, leave, reload the page, return | wreck deck | does the door stay open? |

**What the playtest found**
- Browser playtest RAN (box Chromium; `playwright install --with-deps` failed). Phone, landscape, desktop: nothing past the edge, nothing cut off, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%. I did not open the screenshots tonight, so no visual verdict.
- Under 44 px: chart buttons and Options toggles, unchanged and deliberate. Bestiary step skipped: its button is hidden until met.
- Bots, 40 x 300: 0 deaths; 5 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades never reached (A3, yours).
- First hour: the first collision's 8 hull is still not explained (still true). Depth, crush, port, chart and jettison tips fire in 0 of 40 first hours.
- **restart() left water, still and inRain alone** — BUG — Verified. Evidence: tests/restart.test.js failed on them. Fixed tonight.

**Questions for Sean**
- What a captain has learned about each creature (it never makes the same mistake twice) survives a new ocean, as the bestiary does. Should a new ocean forget it?
- (Carried) A hostile boat you signal answers in one log line. Should it become a COMING ABOUT card?

**Tomorrow** — D4 (delete the dead arms of `startExpedition`); D2 slice 2 waits on your answer.

---

## 2026-11-02 — The Signal button for a boat under water now opens a card

**Changed**
- Under water, with another boat alongside, SIGNAL now puts up a card: her picture, "Contact alongside, sir. A boat, running dark.", and two choices.
- **Signal her** does what the button always did (the lamp, her name, her people, her news); the words land on a second card. **Leave her be** does nothing.
- The card does not say whose she is. You find that out by signalling.
- First slice of D2. Her own paint, and a coming-about card for a hostile boat, are still to do. Build is v25.

**Broke** — nothing. Battery green on arrival and after; dead functions 0; moved.js 0 moved, 189 held; no invariant violated in 9,966 bot turns.

**Test these three** — the card wants a thumb:

| # | what | where | look for |
|---|---|---|---|
| 1 | Dive and close on another boat until SIGNAL shows | main screen, under water | does her card come up with the picture, and read right in the Mate's voice? |
| 2 | Press Signal her | the card | does the second card show the lamp lines, and does Carry on return you to the sea? |
| 3 | Press SIGNAL again at the same boat | main screen | does it offer only Leave her be? |

**What the playtest found**
- Browser playtest RAN (Chromium from /opt/pw-browsers; `playwright install --with-deps` failed, the box's own Chromium was used). Phone, landscape, desktop: nothing past the edge, nothing cut off, page never wider, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%.
- Screenshots opened: phone ping, hold, descend, landscape chart. They read cleanly; no visual fault seen. Landscape's main-screen map is 63%, the HUD sits top-left over it.
- Under 44 px: chart buttons and Options toggles, unchanged and deliberate. Bestiary "step could not be taken" is the same hidden-until-met button.
- Bots, 40 x 300: 0 deaths; 5 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades never reached. Income question (A3), yours.
- First hour: first collision's 8 hull is still not explained (still true, asked before). Depth, crush, port, chart and jettison tips fire in 0 of 40 first hours.

**Questions for Sean**
- A hostile boat you signal now answers "with her bow" in one log line. Should that become a COMING ABOUT card with the same Stand and fight / Break away as a surface hull? (Needs a call on whether a boat under water can be broken away from.)
- Should the Ear speak before she is alongside, at the moment she is first heard?

**Tomorrow** — D2 slice 2 if you answer; otherwise D3, the test of what `restart()` clears.

---

## 2026-11-01 — B5 re-checked: all five phone items were already fixed

**Changed**
- Nothing a player will notice. No game code touched; build stays v24.
- B5 closed in the queue: Options toggle, ▼/▼▼ gap, disabled-button look, rotating with the chart open, duplicate ids. All five already fixed; the gap measured at 9.6 px.
- D1 is finished. D2 (cards for the boats under water) is next.

**Broke** — nothing. Battery green on arrival; dead functions 0; no invariant violated in 9,965 bot turns.

**Test these three** — no change to test; the most useful by hand instead:

| # | what | where | look for |
|---|---|---|---|
| 1 | Turn the phone sideways with the sea chart open | chart | does it redraw to the new shape at once? |
| 2 | Toggle Sound and Tips in Options with the list scrolled down | Options | does the list stay where it was? |
| 3 | Reach the seabed and look at the dive arrows | main screen | does a greyed arrow still read as there, not gone? |

**What the playtest found**
- Browser playtest RAN (Chromium from /opt/pw-browsers; `playwright install --with-deps` failed, the box's own Chromium was used). Phone, landscape, desktop: nothing past the edge, nothing cut off, page never wider, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%.
- Screenshots NOT opened tonight, so no visual claim is made.
- Under 44 px: chart buttons (36-40) and Options toggles (40), unchanged. Bestiary "step could not be taken" is the same hidden-until-met button.
- Bots, 40 x 300: median 3 crates banked in every playstyle; 5 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades never reached. Income question (A3), yours.
- First hour: 0 deaths in 40; first collision's 8 hull is still not explained (still true, asked before).

**Questions for Sean**
- None new. (Still open: A13, A14, A15, A12, A10, A11, A9, A1, A7, A3.)

**Tomorrow** — D2, the cards for the boats under water.

---

## 2026-10-31 — Re-read M1–M10 of the old phone list: five fixed or mostly, five still hold

**Changed**
- Nothing a player will notice. No game code touched; build stays v24.
- D1 slice 4: the phone items M1–M10 of `PLAYTEST_FINDINGS.md` checked against today's source. "Cast Off" is renamed, the back gesture closes panels, fonts are local, ids are fixed. Written up under D1 in the queue.
- Three still-true items are now asks (A13–A15).

**Broke** — nothing. Battery green on arrival; dead functions 0; no invariant violated in 9,966 bot turns.

**Test these three** — no change to test; the most useful by hand instead:

| # | what | where | look for |
|---|---|---|---|
| 1 | Walk a deck outdoors in daylight | on foot, any wreck | can you see the walls (A13)? |
| 2 | Open Hold, press Use on a full hull, then press the Android back button | main screen | does the refusal show? does back close the panel and stay in the game? |
| 3 | First launch on the hosted page | title, Dive | does sound start unasked (A15)? |

**What the playtest found**
- Browser playtest RAN (Chromium from /opt/pw-browsers; `playwright install --with-deps` failed, so the box's own Chromium was used). Phone, landscape, desktop: nothing past the edge, nothing cut off, page never wider, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%.
- Screenshots opened: phone 06-more and 04-chart. Both read cleanly. Not opened: 03-ping, 17-descend, landscape 04-chart.
- Under 44 px: chart buttons (36-40) and Options toggles (40), unchanged. The bestiary "step could not be taken" is the same hidden-until-met button.
- Bots, 40 x 300: median 3 crates banked (max 9); 6 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades never reached. Income question (A3), yours.
- First hour: 0 deaths in 40; the first collision's 8 hull is still not explained (still true, asked before).

**Questions for Sean**
- A13 — Lift the deck's wall colours and bring back the depth-strip numbers, or keep it dark on purpose?
- A14 — An edge arrow for known prizes and leads, so you need not pinch out?
- A15 — Start the hosted game muted, with a "tap for sound" hint?
- (Still open: A12, A10, A11, A9, A1, A7, A3.)

**Tomorrow** — B5 (re-verify the five phone items), then D2.

---

## 2026-10-30 — Re-read E1–E11 of the old problem list: nine are fixed, one is half, one is yours

**Changed**
- Nothing a player will notice. No game code touched; build stays v24.
- D1 slice 3: the economy items E1–E11 of `PLAYTEST_FINDINGS.md` checked against today's source. The port panel, leads, enclave, engineer, HUD money, keys, jar and hire are all fixed. Written up under D1 in the queue.

**Broke** — nothing. Battery green on arrival; dead functions 0; no invariant violated in 9,960 bot turns.

**Test these three** — no change to test; the most useful by hand instead:

| # | what | where | look for |
|---|---|---|---|
| 1 | Dock with a hurt hull and exactly the price of the next boat | any port | does the panel show both, and take nothing until you tap? |
| 2 | Bring a relic home, then try to spend it | port | is there anything to do with it but torpedoes (A12)? |
| 3 | Sign a hand on, let them die, sell the body, dock | port, trade | does the crew coming back whole feel right (A12)? |

**What the playtest found**
- Browser playtest RAN (Chromium from /opt/pw-browsers; `playwright install --with-deps` failed, the sandbox blocks it). Phone, landscape, desktop: nothing past the edge, nothing cut off, page never wider, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%.
- Screenshots opened: phone 06-more and 04-chart. Both read cleanly. Not opened tonight: 03-ping, 17-descend, landscape 04-chart.
- The bestiary "step could not be taken" is the same hidden-until-met button as before, not a bug.
- Under 44 px: chart buttons and Options toggles, deliberate, unchanged.
- Bots, 40 x 300: median 3 crates banked (max 9); 4 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades never reached. That is the income question (A3), yours.
- First hour: 0 deaths in 40; the first collision's 8 hull is still not explained to the player (still true, asked before).
- The repo was checked out detached at 80ac427; I switched to main (same commit) before working.

**Questions for Sean**
- A12 — A relic carried home has no price, and a night ashore resets every crew nerve to 100. Give relics a floor price in crates? Leave some shake on the crew?
- (Still open: A10, A11, A9, A1, A7, A3.)

**Tomorrow** — D1 slice 4: M1–M10 of `PLAYTEST_FINDINGS.md`; then B5.

---

## 2026-10-29 — Re-read O1–O8 of the old problem list: seven are fixed, one is yours

**Changed**
- Nothing a player will notice. No game code touched; build stays v24.
- D1 slice 2: onboarding items O1–O8 of `PLAYTEST_FINDINGS.md` checked against today's source. O1, O2, O4, O5, O7, O8 are fixed. O3 is half fixed. O6 still holds. Written up under D1 in the queue.

**Broke** — nothing. Battery green on arrival; dead functions 0; no invariant violated in 10,012 bot turns.

**Test these three** — no change to test; the most useful by hand instead:

| # | what | where | look for |
|---|---|---|---|
| 1 | Close the game with a campaign going, reopen, tap Dive | title | does one line about the depth tell you enough to carry on (A11)? |
| 2 | Hold a finger on any button for half a second | main screen | does the explanation appear and the button not fire? |
| 3 | Take the boat below 1500 m | deep water | does the groan tell you how bad it is (A10)? |

**What the playtest found**
- Browser playtest RAN (Chromium from /opt/pw-browsers; `playwright install --with-deps` failed again, the sandbox blocks it). Phone, landscape, desktop: nothing off the right edge, nothing cut off, page never wider, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%.
- Screenshots opened: phone 02-look, 04-chart, 06-more, 17-descend-2, and landscape 04-chart. All read cleanly; nothing clipped, nothing overlapping.
- The bestiary "step could not be taken" is the same hidden-until-met button as last night, not a bug. Still not touched.
- Under 44 px: chart buttons and Options toggles, deliberate, unchanged.
- Bots, 40 x 300: median 3 crates banked (max 9); 5 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades never reached. That is the income question (A3), yours.
- First hour: 0 deaths in 40; the first collision's 8 hull is still not explained to the player (still true, asked last night).

**Questions for Sean**
- A10 — Past her rated depth the log says "the hull groans" whether it costs 2 hull or 26, and says nothing for the first 50 m. Scale the words in bands, or keep it vague?
- A11 — On loading a save the game writes one line (the depth). Add who is aboard and what is still marked, and call the title button Continue?
- (Still open: A9, the rock-hit line, A1, A7, A3.)

**Tomorrow** — D1 slice 3: E1–E11 of `PLAYTEST_FINDINGS.md`; then B5.

---

## 2026-10-28 — Re-read the top six of the old problem list: five are fixed, one is yours

**Changed**
- Nothing a player will notice. No game code touched; build stays v24.
- D1 first slice: the six biggest items in `PLAYTEST_FINDINGS.md` checked against today's source. #1 to #5 are fixed (control row, dead buttons, the log, the rock-tap, the money faucets). Written up under D1 in the queue.

**Broke** — nothing. Battery green on arrival; dead functions 0; no invariant violated in 9,966 bot turns.

**Test these three** — no change to test; the most useful by hand instead:

| # | what | where | look for |
|---|---|---|---|
| 1 | Tap the log | main screen, any time | does the transcript open and scroll well with a thumb? |
| 2 | Tap DESCEND on the sea floor, twice | first dive | one line, no hull lost, the arrow dimmed |
| 3 | A mission in an underwater city | city → arrangements | is the ask sensible, the pay worth the trip (A9)? |

**What the playtest found**
- Browser playtest RAN (Chromium from /opt/pw-browsers; `playwright install --with-deps` failed again, the sandbox blocks it). Phone, landscape, desktop: nothing off the right edge, nothing cut off, page never wider, no clipped text, 0 console errors, 0 failed requests. Maps 40% / 63% / 52%. Screenshots not opened tonight.
- **The bestiary "step could not be taken" is not a bug.** The button is hidden until the boat has met something (`style="display:none"`, shown on the first sighting). The harness presses it on a fresh game. Verified by source. Suggest browse.js stops counting it; not touched, it is a test change not in the queue.
- Under 44 px: the chart buttons and Options toggles, 36-40 px, deliberate and unchanged. Phone: Abandon sits below the fold but its list scrolls.
- Bots, 40 captains x 300 turns: median 3 crates banked (max 9); 4 of 36 items ever held; torpedoes, deep, abyss, stations, selling to a people, upgrades never reached. That is the income question (A3), yours.
- First hour: 0 deaths in 40; the first collision's hull cost is still not explained to the player (still true, open from before).

**Questions for Sean**
- A9 — A mission pays its crates on top of the sale of the goods (about +8 a unit at Confluence). Keep as a bonus, or should the mission replace the sale?
- The first hit on rock costs 8 hull and the log never says why. One plain line the first time, yes or no?
- (Still open: A1, A7, A3.)

**Tomorrow** — D1 slice 2: O1–O8 of `PLAYTEST_FINDINGS.md`; then B5.

---

## 2026-10-27 (night) — A city's mission can no longer name a thing it would refuse

**Changed**
- Nothing a player would notice yet: a city's mission is now only ever for goods the city will actually pay for (B4). It was a latent hole; no live offer was affected. Build v24.

**Broke** — nothing. Battery green on arrival and after; dead functions 0. The new check fails on the old code (61 of 300 offers named a refused item) and passes on the new.

**Test these three** — the change needs no human test; the three most useful instead:

| # | what | where | look for |
|---|---|---|---|
| 1 | The three from two entries ago | passage, a sail's card, a fight | still untried by hand |
| 2 | Take a mission in an underwater city | city → arrangements | does the ask make sense, and is the pay worth the trip? (see A9) |
| 3 | Sideways play, a few turns | title → DIVE → MORE | the landscape build, still on your thumb |

**What the playtest found**
- Browser playtest RAN (Chromium from /opt/pw-browsers; `playwright install --with-deps` failed, as the sandbox blocks it). Phone, landscape, desktop: nothing off the right edge, nothing cut off, 0 console errors, 0 failed requests, no clipped text. Maps 40% / 63% / 52%.
- Steps not taken at all three widths: bestiary and bestiary-close ("#btn-bestiary is not on screen") — Suspected: either the button is hidden until something is found, or a control moved. Evidence: `tests/out/browse.md`. Not opened by eye tonight.
- Under 44 px: chart buttons and Options toggles (40 px; 36 px in landscape) — unchanged and deliberate.
- Bots, 40 captains x 300 turns: no invariant violated in 9,653 turns. Never reached: torpedoes, deep and abyss, stations, selling to a people, upgrades — the income question (A3), yours. 4 of 36 items ever held.
- Screenshots were not opened tonight; the above is measurement only.

**Questions for Sean**
- A9 — A mission pays its crates on top of the ordinary sale of the goods (about +8 a unit at Confluence). Intended bonus, or should the mission pay replace the sale?
- Is the bestiary button meant to be hidden at the start?
- (Still open from before: A1, A7, the first-collision line.)

**Tomorrow** — D1: re-audit `PLAYTEST_FINDINGS.md`; then B5.

---

## 2026-10-27 — The phone on its side now has a map

**Changed**
- Turn the phone sideways: the main screen is two columns — readings and the map on the left, the log over the buttons on the right. It had no map at all before.
- MORE no longer pushes Muster and Options off the bottom; the button column scrolls.
- The title's DIVE button is on screen in landscape (it was 11 px under the edge).
- Portrait is unchanged. Build v23.

**Broke** — nothing. Battery 21 of 21; dead functions 0; the playtest instrument now measures the map and cut-off buttons, and flagged the old build (map 8% of the height, three buttons cut off) before passing the new one (map 63%, none cut off).

**Test these three**

| # | what | where | look for |
|---|---|---|---|
| 1 | Play a few turns sideways | title → DIVE → LOOK, PING, a dive arrow, MORE | is the map big enough to steer by, and are the buttons where a right thumb falls? |
| 2 | Read a long log line sideways | trigger any room description | does the log box (top right) show enough, and does dragging its top edge still work? |
| 3 | The three from the last entry | passage, a sail's card, a fight | still untried: nobody with hands has played them |

**What the playtest found**
- **B1, B2, B3 (landscape) are fixed and landed** — MOBILE — Verified. Evidence: `tests/out/landscape/02-look.png`, `06-more.png`, `00-title.png`; browse.md reports none cut off, map 236 of 375 px.
- Portrait phone and desktop: nothing off-screen, nothing clipped, 0 console errors, 0 failed requests. Options' Abandon is below the fold; the panel scrolls to it.
- Landscape sea chart: fine (`04-chart.png`).
- Bots, 40 captains × 300 turns: no invariant violated in 9,966 turns; the same unreached list as before (torpedoes, Dagon, stations, selling). That is the income question, A3, yours.
- First hour, 40 captains: no deaths; the first ping names its reach and the dial. The first collision's hull cost is still not explained to the player afterwards (NOW NO in firsthour.js) — Suspected: a missing line, a voice call, so a question not a fix.
- Cloud note: GitHub access worked tonight; the push result is below.

**Questions for Sean**
- A1 — Depth charges: should a destroyer follow you down?
- A7 — Her ports: one line on HER COLOURS, *"out of Harrow, bound for the Shallows"* — yes or no?
- The first collision costs 8 hull and the log never says why — a line from the Mate, yes or no?

**Tomorrow** — D1: re-audit `PLAYTEST_FINDINGS.md` against this build; then B4 (missions pay for goods the pricing rules refuse).

---

## 2026-10-26 — The night shift is set up; the game itself is untouched

**ONE THING ONLY YOU CAN DO, and the night does nothing until it is done.**
The first cloud run (01:04–01:41 UTC, 37 minutes) built the landscape fix
(B1–B3: two columns on a phone turned sideways, HUD and map left, log over
the controls right; gate green; nothing else moved) and then could not push:
GitHub answered 403 on `main`, on a branch, and on the GitHub tools — *"Claude
doesn't have GitHub access to botheyesshut/fathom."* The work is lost with
that sandbox; the queue still lists B1–B3 and the next run rebuilds them.
**Install the Claude GitHub App on the repo: https://github.com/apps/claude/installations/select_target
(or reconnect GitHub at https://claude.ai/customize/connectors).** One click.
After that, every night's push lands.

Two things the run taught, both fixed tonight: the sandbox cannot download a
browser, so `browse.js` now uses the Chromium the box already has; and the
box is slower than your PC, so the battery's 60 ms chunk-time check went red
on unchanged code — it now measures against the HEAD build on the same
machine when the budget is missed, and still fails a build that is really
slower.

**Changed**
- The game is unchanged: build `9043060`, v22, the one that is live.
- A browser playtest now exists: the real page, headless, at phone, landscape and desktop width, a screenshot and a layout audit after every tap (`node tests/browse.js`).
- Two skills tell the night what to do: `fathom-playtest` (the eyes) and `fathom-daily` (the day).
- The top of `FATHOM_NEXT.md` is now THE BUILD QUEUE — BUG / DECIDED / ASK. The night builds BUG and DECIDED only. ASK is yours.
- A cloud routine runs the day at 2:30 am Pacific (1:30 once the clocks go back), so this file has a new entry by six.

**Broke** — nothing. Battery 21 of 21 suites; dead functions 0; bot invariants 0 violated over 9,961 turns.

**Test these three** — the things that need your hands

| # | what | where | look for |
|---|---|---|---|
| 1 | Lay a passage and sail it | on the surface: CHART → tap three or four hexes → GET UNDER WAY | the boat runs the red line; turn the phone sideways while it does |
| 2 | Meet a sail and read her colours | near a harbour, on the surface, until a SAIL HO card comes → Approach the vessel | the chase on the chart, then HER COLOURS: whose she is, her guns, the Mate's arithmetic |
| 3 | Fight one | on HER COLOURS → Attack her → Fire a torpedo | one round per tap; Dive out from under her costs a salvo. Does it read, and does it feel like anything? |

These three shipped on 2026-10-02 and nobody with hands has tried them. You said you had no experience of naval combat here; this is where it lives.

**What the playtest found**
- **The MORE drawer runs off the bottom of a landscape phone, and nothing scrolls** — MOBILE — Verified. `tests/out/landscape/06-more.png`. Queue B1.
- **In landscape the main screen has no map at all** — MOBILE — Verified. `tests/out/landscape/02-look.png`. The sea chart in landscape is fine. Queue B2.
- **The title's DIVE button is cut off in landscape** — MOBILE — Verified, 11 px. Queue B3.
- **PLAYTEST_FINDINGS #1, the control row off the right edge, is fixed** — Verified: no control past the edge at 375 px in 23 screenshots.
- Portrait phone: nothing off-screen, nothing clipped, 0 console errors, 0 failed requests. Options' Abandon is below the fold, and the panel scrolls to it.
- Bots, 40 captains × 300 turns: 80 % survive; air kills 15 %, the hull 5 %; median 3 crates banked, best 9. Nobody fired a torpedo, met Dagon, claimed a station or sold a thing in 300 turns — the same list as before. That is the income question, queue A3, and it is yours.
- First hour, 40 captains: no deaths; the first ping names its reach and the dial every time; no tip arrives before its event.
- `tests/firsthour.js` still looked for a tip named `pages`, which left with the Account. Removed.

**Questions for Sean** — all in the queue as ASK; the night will not touch them
- A1 — Depth charges: should a destroyer follow you down?
- A7 — Her ports: one line on HER COLOURS, *"out of Harrow, bound for the Shallows"* — yes or no?
- The night shift runs on Sonnet 5.5. Say the word for Opus 5.5 or Fable.

**Tomorrow** — D1: re-audit `PLAYTEST_FINDINGS.md` against this build; fix what still holds and is a bug; the rest become ASK.
