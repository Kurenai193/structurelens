// Automated guarantee for Check #2: label-free (set-equivalence) scoring.
// Extracts groupScore() from ../index.html and asserts the key cases.
// Run: node tests/logic.test.mjs
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const m = html.match(/function groupScore[\s\S]*?\n}/);
if (!m) { console.error("FAIL: groupScore not found"); process.exit(1); }
const groupScore = new Function(m[0] + "; return groupScore;")();
const cards1 = [{id:"c1",struct:"B"},{id:"c2",struct:"A"},{id:"c3",struct:"B"},{id:"c4",struct:"A"},{id:"c5",struct:"C"},{id:"c6",struct:"C"}];
const cases = [
  ["perfect, labels in order", {c1:1,c2:2,c3:1,c4:2,c5:3,c6:3}, 1],
  ["perfect, group labels permuted", {c1:3,c2:1,c3:3,c4:1,c5:2,c6:2}, 1],
  ["look-alike trap pair in same box", {c1:1,c2:1,c3:1,c4:2,c5:3,c6:3}, 5/6],
  ["everything in one box", {c1:1,c2:1,c3:1,c4:1,c5:1,c6:1}, 2/6],
];
let fail = 0;
for (const [name, a, want] of cases) {
  const got = groupScore(cards1, a);
  const ok = Math.abs(got - want) < 1e-9;
  console.log((ok ? "PASS" : "FAIL"), name, "=>", got);
  if (!ok) fail++;
}
process.exit(fail ? 1 : 0);
