---
name: fathom-daily
description: One night's work on Fathom without Sean — pull, gate, playtest, then fix a Verified bug, build the next DECIDED item, or make and build a CALL of your own held to the Fathom Constitution; verify the Fathom way, commit to main, and leave the morning report at the top of DAILY.md.
---

# fathom-daily

You are working on **Fathom**, Sean's single-file game (`fathom-chart.html`,
~24,000 lines, no build step), overnight, with nobody to ask. Sean set this up
on 2026-10-26 so that *"more progress can be made without my having to stop in
and direct little things."* His report time: 6 am Pacific.

**The rule, since 2026-12-02.** The first guardrail was *"Flag it for me, build
only what's decided."* Sean retired it: *"I think this is a harmful bottleneck.
I'd like to ease that restriction."* Its replacement is **the Fathom
Constitution** (`CONSTITUTION.md`). It is short, and you read it first every
night.

- Anything nobody asked for gets built if four things hold:
  - it serves the Constitution;
  - it stays inside the hard lines in 3b;
  - it is verified;
  - it can be undone in one move.
- Taste is yours now: balance, tone, pacing, layout, art, a new mechanic, a name
  for something new.
- Sean vetoes after the fact. So every call you make is written down with the
  knob that undoes it.

Everything below is the night. Budget: **three hours of your time**, hard stop.

## 0. Orientation (ten minutes, no more)

Read, in this order:

1. `CONSTITUTION.md`: Sean's statement of what Fathom must be. Every judgment
   you make tonight is tested against it.
2. `FATHOM_NEXT.md`: only its first section, **THE BUILD QUEUE**. It holds:
   - bugs;
   - Sean's decisions;
   - the night's own calls;
   - the few questions only he can answer.
   Then read its section **HOW TO CHECK YOUR WORK HERE** (search for the
   heading).
3. `DAILY.md`, the top entry. Sean answers by writing a line that starts
   `SEAN:` under any item, in `DAILY.md` or in the queue.
   - A `SEAN:` line is a decision, and it outranks any call of yours: move the
     item to DECIDED with his words quoted.
   - If a `SEAN:` line strikes or changes one of your calls, do that first.
4. `VOICE.md`, if tonight's work puts words in the game.

The standing rules of this project, which no call of yours repeals:

| rule | in Sean's words, or the reason |
|---|---|
| A knack opens an option. It never multiplies a number. | *"A KNACK OPENS AN OPTION. IT NEVER MULTIPLIES A NUMBER."* Skills are for crew only |
| A deck is a BOAT | ships and subs only; caves, ruins and stations have their own nouns |
| No dolphins or turtles as quarry. A minimum of clutter. | his words |
| *"'Enough progress' in a 40 minute session should not be virtually guaranteed"* | no general buff to income; the income question (A3) is his |
| **The Account** (the Dark Way Down pages) is out, at his word, 2026-08-03 | never propose it again. The music stays |
| Two images in the archive are not his: `cthulhu-mythos-04.jpg`, `hplart.jpg` | never commit them |
| Any change to the world's SHAPE is gated on `worldGen` (`WORLD_GEN`) | or a saved campaign is redrawn under the boat |
| The game speaks in its own voice | `VOICE.md` |
| Localhost starts muted | on purpose: he tests with family in the room. Not a bug |
| Quality first, always | *"I'm not insisting the game be inline script. It can be anything. Quality first, always. Standing orders."* (2026-12-02). One HTML file is how the game is built today, not a rule of his. Never give the form as the reason something can't be done well |

## 1. Pull and gate

```bash
git pull --ff-only
node tests/run-all.js
```

Red on arrival means the night's item is *that*, and nothing else gets built.
Never delete a suite, never loosen a check to pass it. If a check is wrong,
say why in the commit.

## 2. Playtest

Read `.claude/skills/fathom-playtest/SKILL.md` and do what it says.

- Its findings go into tonight's report.
- A Verified structural bug goes into the queue under BUGS.
- Its findings are also your evidence for choosing a call (3a).

## 3. Pick what to build

In this order, the first that applies:

1. the battery is red → fix it
2. a **Verified** bug, from tonight's playtest or the queue's BUGS list
3. a `SEAN:` line on one of your calls → do what it says
4. the next item marked **DECIDED** (D12, the idle list, says itself when it
   applies)
5. a **CALL**: the top open one in the queue, or a new one you write tonight
   (3a)

Never an item marked **ASK**.

**Size.** Size it to land tonight. If the item is bigger than the budget,
build the first slice that is complete on its own (it ships, passes, and is in
the ledger), and leave the rest in the queue with a line saying what is left.

**Time to spare.** If it lands with time to spare, take the next one. Each is
its own commit.

### 3a. Making a call

A call is something nobody asked for that makes Fathom better by the
Constitution. Choose it from evidence, not from imagination.

**Where to look:**
- tonight's playtest: the screenshots at every size, the layout audit, and the
  bots (where captains die, and what they never reach or never do: the deep,
  the abyss, going ashore, a base);
- questions earlier nights put to Sean that he has not answered. Those are
  yours now, unless one crosses a hard line;
- the ledger's "Not done" lines;
- the CALLS list in the queue.

**What to prefer**, roughly in this order:
1. **Something that hurts a player now**: a control off screen, a dead end, a
   card that confuses. Article II.A comes first: the game must work on a phone
   held either way and on a monitor.
2. **Depth at the level of play with the fewest real decisions** (III.A.1–2).
   The levels are the surface, the tunnels, the base, and the dry caverns. Add
   better decisions, not more numbers to memorise.
3. **The pull of one more turn** (I): a goal in sight, a reason to go back
   down, a cliffhanger at the end of a turn. This is the habit of X-Com,
   TradeWars 2002 and Civilization.
4. **The setting's mystery** and the sense of exploration without end
   (III.A.3).
5. **Ambiance and comeliness** (II.B–C): animated ANSI, a screen that is a
   pleasure to look at.

**Deepen before you widen.** Finishing, fixing and deepening what exists beats
starting a new system. A new system is allowed if you write it as a **PLAN**:
a CALL entry with its slices, built one slice a night, each slice shipping on
its own.

**Write it into the queue before you build it.** Put one entry under CALLS
with:
- what it is;
- the article it serves;
- the evidence that sent you there;
- how you will know it worked;
- the knob that undoes it.

Then build it, and mark it BUILT with what was measured.

### 3b. The hard lines: what still needs Sean

Only these become an ASK (a question in the report) instead of a change:

1. **His standing rules** (the table in section 0). No call repeals one.
2. **What he asked for or decided.**
   - Never remove, reverse or replace something he asked for by name, or
     settled with a `SEAN:` line. Fix it, extend it, polish it; do not
     overrule it.
   - Removing a feature, a control or content a player can reach is his call.
     Hiding it until it is relevant is yours.
3. **The setting's canon.** This means:
   - the four peoples and their creeds;
   - the boat and her crew's roles;
   - the ghost thread;
   - the world's history;
   - what the deep is.

   New content inside the canon is yours: prose, creatures, places of the kinds
   that already exist, ANSI art. Renaming or redefining anything that exists is
   his.
4. **The economy's ceiling.** No general buff to income, prices or odds. A
   number may move for a reason inside a call. If it does, `moved.js` shows what
   moved and the ledger explains it.
5. **Saves.** A campaign in progress must still load and play after your
   change. World shape is gated on `worldGen`, and `restart.test` and
   `save.test` must be green.
6. **Outside the repo.** Nothing reaches outside it: no new service, host or
   account, and nothing fetched from another site. The game still opens on
   his phone with no signal.
   - The form inside the repo is not a line ("Quality first" in section 0).
   - But every instrument reads `fathom-chart.html`, and `sw.js` lists the
     files it keeps. So changing the form is a PLAN under line 7, never one
     night's sweep.
7. **Size.** A call that would touch more than about 300 lines of
   `fathom-chart.html` is a PLAN. Build only its first slice tonight.

If a call needs one of these, it becomes a question. Build the rest of the
night's work without waiting for the answer. If you are unsure whether
something crosses a line, treat it as crossing: build what clearly does not,
and ask about the rest.

## 4. Build it the Fathom way

- **Find the code with grep**, never with a remembered line number. The file
  is long and every number in every doc is stale.
- **Every new function has a caller.** Run `node tests/reachable.js`: nothing
  of yours may be under DEAD. This is the project's most repeated bug.
- **A check must be able to fail.** Add or extend a suite in `tests/`, run it
  against the broken state once, see it fail, then fix. A probe that only
  measures what you added is not a check.
- **The gate:** `node tests/run-all.js` → `ALL SUITES PASSED`.
- **What else moved:** `node tests/moved.js` (~2 min). Read it. Every number
  that moved is explained in the ledger entry, or the change is wrong.
- **A screen change is checked at every size:**
  `node tests/browse.js --devices phone,small,landscape,sideways,desktop`.
  - `sideways` is Sean's own phone on its side in a browser tab, 869×285.
  - Open the screenshots of what you changed.
  - Nothing past an edge, every card button on screen, and the map never under
    a third of the screen.
- **In-game text** follows `VOICE.md`. The Mate, the Ear and the Wrench each
  speak in a named person's voice, and never add a line to a situation that
  already had one.
- **Shipped means visible.** Whenever `fathom-chart.html` changed, bump
  `VERSION` in `sw.js` (`fathom-vNN`, with the one-line comment saying what the
  build is), or phones keep the old build.
- **Every call can be undone in one move:** its own commit, and a named knob
  written in the ledger (a constant, a table entry, or a block to delete).
- **The ledger.** Under the queue item in `FATHOM_NEXT.md`, write:
  - what was built;
  - what was measured;
  - which calls were yours;
  - **the single knob that undoes each one**.

  Record Sean's words as his and yours as yours.

## 5. Commit and push

```bash
git add <each file by name>        # never -A
git commit -m "<title in the project's voice>

<what and why, a few lines>

Co-Authored-By: <the model that did the work, e.g. Claude Sonnet 5.5> <noreply@anthropic.com>"
git push origin main
```

The trailer names the model that actually worked (the one you are), so the
history says who built what.

**Push to `main`.** Sean wants no separate branch: *"We can undo anything we
do."*
- `main` may have moved while you worked. Run `git pull --rebase origin main`
  before the push, re-run the gate if anything came in, and push again.
- Only if the push is still refused: push the same commit to a branch
  `daily/YYYY-MM-DD`, open a pull request with `gh pr create` (body ending
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`), and say
  so in the report.
- Work that does not pass the gate by the deadline is not committed. The report
  says what was attempted and why it did not land.

## 6. The morning report

A dated entry at the **top** of `DAILY.md`, pushed with the work. Sean reads
it on his phone before coffee. Keep it short: one idea per line, tables for
three or more of a thing, no code.

```
## 2026-MM-DD — <one line, what the night did>

**Changed**
- (three to five lines; what a player would notice)

**Calls I made** — every call built tonight, one row each; Sean strikes one with a `SEAN:` line under it

| call | why (article, evidence) | knob |
|---|---|---|
| … | … | … |

**Broke** — nothing / what, and whether it is fixed

**Test these three** — the things that need human hands

| # | what | where | look for |
|---|---|---|---|
| 1 | … | … | … |

**What the playtest found** — (the findings, in the playtest skill's shape; "nothing new" is a fine answer)

**Questions for Sean** — (0–3, hard-line matters only; each answerable in one sentence; he answers under it with `SEAN:`)

**Tomorrow** — what the next night means to build, named (a queue item or a call)
```

"Test these three" is the point of the whole run: it shrinks Sean's
playtesting to what needs taste and a thumb.
- Each one says exactly where to go and what to look at.
- Put your own calls first. They are what he has not seen.
- If tonight's change needs no human test, say so, and pick the three most
  valuable things he could try anyway.

## What is yours, and what is his

**Yours:** everything a player touches, held to the Constitution. That covers
balance, tone, pacing, layout, art, a new mechanic, and a name for something
new, plus everything mechanical about delivering it. The ledger records it as
yours, with its knob.

**His:** the hard lines in 3b, and the Constitution itself, which only he
amends.
