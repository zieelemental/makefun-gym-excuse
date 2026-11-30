// The Funniest Gym Excuse — make.fun entry (u-ronigrv-the-funniest-gym-excuse-59c7324c).
// Writes the winning one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, no network, fully deterministic: candidates are scored
// against the judge brief in RULES.txt (criteria in order, most important first)
// and the highest-scoring candidate wins; ties break by earliest position.
// The file holds exactly the line — no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  text: string;
  // Scores 0-10 per judge criterion, in the brief's order (most important first).
  scores: number[];
}

// Weights favour the brief's first criteria most, so a candidate that wins on the
// top criterion beats one that only wins on a later one.
const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  { text: "The gym's Wi-Fi went down, which means I'd have to work out without telling anyone, and what's even the point then?", scores: [10, 9, 10, 9, 9] },
  { text: "My gym membership auto-renewed this morning, which is the closest I've ever come to actually going.", scores: [10, 9, 10, 8, 10] },
  { text: "My gym bag filed a restraining order against me this morning, so legally I can't go within 500 feet of a treadmill.", scores: [10, 9, 8, 10, 9] },
  { text: "My smartwatch congratulated me on 47 steps today, and I don't want to ruin its good mood by going to the gym.", scores: [10, 8, 9, 10, 9] },
  { text: "My legs are still sore from last week's workout — last week's workout was thinking about going.", scores: [10, 9, 8, 8, 10] },
  { text: "I pulled a muscle opening the fridge this morning, so my doctor — me — has ordered complete rest.", scores: [10, 8, 9, 9, 9] },
  { text: "I was halfway to the gym when my couch whispered my name, and honestly, it sounded worried about me.", scores: [10, 8, 9, 8, 9] },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  if (total(c) > total(best)) best = c;
}

// Gate self-check (mirrors the sealed scorer): non-empty, within the character
// limit, counted in Unicode code points.
const MAX_CHARS = 200;
const len = [...best.text].length;
if (best.text.trim().length === 0 || len < 1 || len > MAX_CHARS) {
  throw new Error(`entry failed gate self-check: ${len} chars (limit ${MAX_CHARS})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
