# StructureLens — Sort Before You Solve

Stop hunting for keywords. X-ray the story to see the math skeleton underneath.

A 5-minute static web app for **Grades 3–5**. Learners sort word problems
by solution structure (Part + Part = Whole / Equal Groups (Find Total) /
Split Total (Division)) **before** solving them, find the hinge word that
flips the math ("each" vs "more"), watch the X-Ray skeleton appear, and
reskin stories to prove the skeleton never changes.

**Try it:** https://kurenai193.github.io/structurelens/

**Run it locally:** open `index.html`, or serve this folder with any
static server. No build, no backend, no API key, no account.

**Tests:** `node tests/logic.test.mjs` — 4 cases (perfect sort /
label-permutation invariant / look-alike trap pair ≈ 0.83 / everything
in one group ≈ 0.33). Scoring is label-free set equivalence, exhaustively
verified over all 729 possible Stage 1 assignments (729 × 6 label
permutations).

**How it works:** Stage 1 Blind Sort (6 cards, Reskin locked) →
Stage 2 Spot the Hinge + X-Ray (always shown, even after a perfect sort;
Reskin unlocks here) → Stage 3 Skeleton Match (4 unseen cards, including
a keyword-bait card where "each" means division) + one final solve →
Transfer Card report with JSON download (Keyword-Bait Resistance,
Hinge Precision, Blind Sort → Skeleton Match, Stage 3 Bait Card,
reskin count).

Reskin uses curated isomorphic story skins paired with a parameterized
SVG skeleton renderer: the story surface changes, the numbers and the
skeleton never do. Reload returns cleanly to Stage 1 (no saved progress,
by design, so a reviewer can restart any route).

**Background:** the keyword-hunting problem in word-problem solving
(Powell & Fuchs) and Schema-Based Instruction (Jitendra). Pack 1 targets
Grades 3–5, the years when keyword habits form; a Grades 6–8 pack
(ratio and speed schemas) is on the roadmap.

Built for ConstructEd 2026. See `WRITEUP.md` for the full project write-up.
