// Two-Sentence Horror — make.fun bounty u-suroto-two-sentence-horror-acea9253
//
// The program writes exactly one horror story — two sentences, under 400
// characters — to /output/entry.txt, where the sealed gate scorer reads it
// and the house judge compares it against the other entries, two at a time.
//
// The story is a fixed, hand-written text: deterministic, no network, no
// randomness, no secrets, no input. The same bytes come out on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sentence 1 sets the scene: the narrator is a missing person, three years
// gone. Sentence 2 turns it — the warning on the poster is in the
// narrator's own handwriting, and something at home is still wearing them.
// Dropping "it says" keeps the second sentence blunt: the poster itself is
// the warning, in the narrator's own hand, which is what makes the first
// sentence worse on a second read.
const STORY =
  "The missing-persons poster at the bus stop has my face on it, dated three years ago. " +
  "Underneath, in my own handwriting: 'Don't come home yet. They're still wearing you.'";

// Output directory: /output in the grading sandbox. A local run may point
// elsewhere with MAKEFUN_OUTPUT_DIR so the sandbox path is never clobbered.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate requires UTF-8 text of 1 to 400 characters, not only whitespace.
if (STORY.length < 1 || STORY.length > 400) {
  throw new Error(`entry must be 1-400 characters, got ${STORY.length}`);
}
// Exactly two sentences: strip the quoted warning first, then count the
// sentence terminators that remain.
const unquoted = STORY.replace(/'[^']*'/g, "");
const terminators = unquoted.match(/[.!?]/g) ?? [];
if (terminators.length !== 2) {
  throw new Error(`entry must be exactly two sentences, found ${terminators.length} terminators`);
}

mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, STORY, "utf8");
// The grader collects the outputs as another user: leave the file readable.
chmodSync(file, 0o644);

console.log(STORY);
