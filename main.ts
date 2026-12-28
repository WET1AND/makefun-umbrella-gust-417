// Candidate pool: 10 excuses across four distinct angles - warned-you (#1, #6),
// cheap gas-station origin (#2, #7, #9), protecting the bag instead of you (#3, #4, #10),
// and retirement speech (#5, #8). Each is exactly one sentence.
// Pairwise ranking on specificity, twist, numbers, scene, memorability and voice:
// #2 beat #9 (both $9 gas-station origin): 65 vs 108 characters, and treating the
// snapped rib as a factory spec ("doesn't come with working ribs") is drier and
// funnier than the wordplay on "farewell".
// #2 beat #6 (parking-lot bent rib + briefcase menace): #6 is good but has no number
// and needs two clauses to set up the warning.
// #2 beat #4 ("A rib snapped so your laptop stayed dry, and you're welcome"): sharp
// bag-first twist, but no scene or price to anchor it.
// #2 beat #3 and #10: bag-first loyalty is fresh, yet both explain the priority
// instead of landing a single-line punchline.
// #2 beat #7: #7 has the strongest scene, but "held through ... rain ... rib" is
// structurally close to the old 4:17/hallway version; #2 is a clean departure.
// #2 beat #5/#8 (retirement speeches run long) and #1 (short, leaves $9 unused).
// Beats: past warning ("I told you") -> exact price and place -> rib treated as an
// optional feature rather than a defect. Loving menace, umbrella's own deadpan voice.
// Revision pass: the 110-character draft ended on "it was a farewell", which was
// too poetic for a $9 umbrella; cutting to "I told you at the gas station: $9
// doesn't come with working ribs." puts the warning first, drops two clauses, and
// makes the price itself the punchline (65/200, inside the 60-195 aim).
// Cap check: CAP = 200 (aim 60-195); 65 code points; guard throws if over CAP.
// Output contract: mkdirSync /output, write /output/entry.txt with text + newline,
// log "n/200" and the text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 200;
const text = "I told you at the gas station: $9 doesn't come with working ribs.";

const n = [...text].length;
if (n > CAP) throw new Error(`Over cap: ${n}/${CAP}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP}`);
console.log(text);
