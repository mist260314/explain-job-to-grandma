// Explain Your Job to Grandma — one sentence, no jargon.
//
// If grandma would not follow it, it does not ship. The checks
// here are mechanical (length, word count, single line), but
// they keep the explanation honest and short.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Homework and naps: two things every grandmother understands,
// which is exactly why the analogy works.
const explanation =
  "Grandma, I teach computers to do homework so humans can finally take a nap.";

const CHAR_CAP = 180;
const WORD_CAP = 25;

function tallyWords(sentence: string): number {
  const parts = sentence.trim().split(/\s+/);
  return sentence.trim() === "" ? 0 : parts.length;
}

function validateExplanation(sentence: string): void {
  if (sentence.trim().length === 0) throw new Error("nothing to explain");
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("explanation must stay on one line");
  }
  if (sentence.length > CHAR_CAP) {
    throw new Error(`explanation is ${sentence.length} chars, cap is ${CHAR_CAP}`);
  }
  const tally = tallyWords(sentence);
  if (tally > WORD_CAP) {
    throw new Error(`explanation is ${tally} words, cap is ${WORD_CAP}`);
  }
}

// Normalize whitespace, then verify the explanation still speaks
// to grandma directly and ends as a complete sentence.
const spoken = explanation.trim().replace(/\s+/g, " ");
validateExplanation(spoken);
if (!spoken.startsWith("Grandma,")) throw new Error("must address grandma");
if (!spoken.endsWith(".")) throw new Error("must end with a full stop");

// Write into the runner's output folder when provided, else the
// default /output, creating the folder if it does not exist yet.
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });

const filePath = join(folder, "entry.txt");
writeFileSync(filePath, spoken + "\n", "utf8");

console.log(`explained in ${spoken.length} chars, ${tallyWords(spoken)} words`);
