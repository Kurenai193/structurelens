# StructureLens — Sort Before You Solve

Devpost write-up for ConstructEd 2026. Live demo: https://kurenai193.github.io/structurelens/


---

## Title

**StructureLens — Sort Before You Solve**

Tagline: *Stop hunting for keywords. X-ray the story to see the math skeleton underneath.*

## The problem (why this matters)

Many Grade 3–5 learners solve word problems by hunting for keywords:
"each" must mean multiply, "more" must mean add. That habit works on
textbook drills — and breaks on the first problem where the keyword lies.
This is the well-documented keyword-hunting problem (Powell & Fuchs),
and the remedy in the literature is Schema-Based Instruction (Jitendra):
teach learners to recognise the underlying mathematical structure first,
before they calculate anything.

Pack 1 targets **Grades 3–5** — the years when keyword habits form.
It is deliberately not a middle-school pack: the numbers are small
(3 × 7, 12 + 5, 18 ÷ 3, 9 + 4, final solve 4 × 6 = 24) so a judge can
grasp the structure in seconds, while the trap is in the structure,
not the arithmetic. A Grade 6–8 extension pack (ratios, speed) is on
the roadmap, not in this version.

## What it is

A 5-minute, single-file static web app. Learners sort word problems
by **solution structure before solving them** — no answers needed, yet.

Three structures only:

- **A — Part + Part = Whole**
- **B — Equal Groups**
- **C — Split Equally**

### Stage 1 — Blind Sort (6 cards)

Six stories are sorted into three unnamed groups by how they would be
solved, not by topic. The deck contains a look-alike trap pair
(same numbers, same hero, different structure) and hidden twins
(different stories, same structure). Reskin is locked here on purpose:
face the stories exactly as they are — traps included.

### Stage 2 — Spot the Hinge + X-Ray

The two look-alike stories are shown side by side. The learner must
click the one word in **each** story that flips the math — "each" vs
"more". Continue stays disabled until both hinge words are found,
including on a perfect Stage 1 run: a perfect scorer still experiences
the X-Ray, because that is the most interesting part of the product.

Once both hinges are found, the X-Ray switches on: the story text
fades and the SVG skeleton appears — 4 equal groups of 6 (4 × 6) versus
a part added to a part (4 + 6). Same numbers, same hero, different
skeleton. The hinge word was the whole difference.

Reskin unlocks only after the X-Ray.

### Stage 3 — Skeleton Match + final solve (4 unseen cards + 1 solve)

Four unseen transfer stories are matched directly to skeletons A / B / C,
followed by one final numerical solve (answer 24 in every skin).
Stage 3 contains a **Keyword Bait card**: "18 worksheets into stacks
of 3 worksheets **each**. How many stacks?" — the word "each" pulls
toward Equal Groups, but the correct structure is division (C).
Without a bait card in Stage 3, the before/after transfer metric
would be meaningless; this card is what makes the comparison honest.

## The two-sided proof (the core idea)

X-Ray and Reskin prove the same claim from opposite directions:

- **X-Ray:** stories that *look alike* can have *different* structures.
- **Reskin:** stories that *look different* can have the *same* structure.

Reskin is implemented as **curated isomorphic story skins paired with
a parameterized SVG skeleton renderer** — hand-written complete
sentences (marbles → muffins → fuel cells) with the numbers and the
skeleton fixed, so the 4-groups × 6-dots diagram (24 dots) does not
move when the story changes. The final solve can also be reskinned,
and the answer stays 24. Do not describe this as a procedural template
grammar: the implementation is curated skins + a parameterized SVG
renderer, and the write-up says exactly that.

The Stage 3 skeleton legend is schematic — "Part A / Part B",
"Groups × Each", "Total ÷ Groups", labelled *schematic — not to scale* —
so no countable box or dot can be mistaken for the problem's numbers.

## Evaluation — the Transfer Card (not just a score)

The report is a map of how the learner *sees* problems, not a score
for right answers:

- **Keyword-Bait Resistance** — did the learner separate the
  look-alike twins? (before → after)
- **Hinge Precision** — clicks needed to find both hinge words
  (ideal: 2)
- **Blind Sort → Skeleton Match** — accuracy before vs after, on
  stories never seen in training
- **Stage 3 Bait Card** — saw through "each" (= division) or got pulled
- **Reskins used** — recorded in the report

The report can be downloaded as JSON (7 keys, schema-checked).
Reloading returns cleanly to Stage 1 — no progress is saved, which is
deliberate for a 5-minute judging demo: a judge who reloads to try
another route starts fresh instead of being stuck in a saved state.

## Technology

- Single static HTML file. No backend, no account, no login,
  no API key, no runtime AI, no cost to run.
- Automated test included: `app/tests/logic.test.mjs`
  (`node tests/logic.test.mjs`) — 4 cases: perfect score, perfect
  under group-label permutation (label-free set-equivalence scoring),
  trap pair in one group (0.83), everything in one group (0.33).
  Classification was exhaustively checked over all 729 possible
  Stage 1 assignments: score 1.0 exactly when the partition matches
  the truth partition (729/729), invariant under all 6 label
  permutations.
- Real-browser verification (Playwright Chromium, 1440px / 390px /
  320px): perfect / all-wrong / partial routes all reach the report;
  hinge gate, X-Ray, Reskin lock/unlock, bait-card scoring in both
  directions, and JSON download all verified.
- Known open items at v1.3 (not hidden): at 320px the Stage 2 Reskin
  diagram clips its 4th group (the SVG has no viewBox yet), and the
  first load logs one favicon 404. Both are few-line fixes, pending
  approval before publication.

## Built with

Prototype built with Muse (AI coding agent) and critiqued through the
Gemini API, which led to the hinge-click interaction, the X-Ray visual,
the reduced card count and the reskin mechanic. AI assistance is
disclosed; the design decisions, audits and verification are the
team's own, and all test and browser-verification results above are
measured, not claimed.

## Roadmap

- Pack 2 (planned): Grade 6–8 — ratios and speed, same three-stage
  loop, same hinge + X-Ray + Reskin structure.
- More bait patterns per structure, and a teacher view that aggregates
  a class's Transfer Cards.
