// Candidate pool (8): hundred drizzles/gust at 4:17 from untrained side/one bent rib cheaper
// than three months folded in your hallway; 104 drizzles staying closed/stiff from disuse;
// 40 mph squall while half-dry from the cab/a rib does what a rib does;
// 112 drizzles/three taxi doors and one dog/ambush from below;
// never opened/entitled to a dramatic exit; wind up Eighth Avenue at 5:02/turn inside out
// in front of your colleague; earned one honest failure; storm as a performance review.
// Ranking axes: specificity, twist, numbers, scene, memorability, voice.
// Pairwise: bent-rib-economics beats taxi-doors list (stronger causal payoff), beats colleague
// (shame is good but no storage grievance), beats dramatic exit (no storm timestamp),
// beats stiff-from-disuse (fewer numbers), beats shrug and the two aphorisms (no real scene).
// Beats: hundred drizzles, exact gust time, one specific failure, and an absurdly reasonable
// cost comparison about being folded away in a hallway.
// Why winner: petty, specific, nearly reasonable, and the object's own voice throughout.
// Cap: code-point guard throws above 200; aim 140-198.
// Output contract: mkdirSync /output, write entry.txt with newline, log n/CAP plus text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 200;
const text = "I held through a hundred drizzles without a scratch, but the gust at 4:17 came from the side I was never trained for, and frankly one bent rib beats another three months folded in your hallway.";

const n = [...text].length;
if (n > CAP) {
  throw new Error(`Over cap: ${n}/${CAP}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
