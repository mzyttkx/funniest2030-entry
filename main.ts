import * as fs from "node:fs";
import * as path from "node:path";

// The Funniest 2030 Prediction in One Line: one funny, realistic,
// wholesome prediction, at most 160 characters.
//
// Drafting notes: the strongest near-future jokes are not about the
// gadget, they are about the human who refuses to change around it.
// A self-driving car is believable 2030 furniture; a grandmother
// back-seat-driving it is the laugh. Three beats in one breath:
// the car drives her to bingo and parks itself (the future works),
// she still tells it to slow down and watch for deer (she does not
// trust it), and she expects it to call when it gets home (she has
// quietly adopted it as family). Warm, G-rated, reads aloud well,
// and every detail is ordinary life rather than sci-fi.
const prediction =
  "In 2030, Grandma's self-driving car will drive her to bingo, park itself, and still get told to slow down, watch for deer, and call when it gets home.";

function validate(line: string): void {
  if (line.split("\n").length !== 1) throw new Error("prediction must be one line");
  if (!line.startsWith("In 2030,")) throw new Error("prediction must be about 2030");
  if (!line.includes("bingo")) throw new Error("prediction lost the bingo");
  if (!line.includes("call when it gets home")) throw new Error("prediction lost its punchline");
  const chars = [...line].length;
  if (chars < 1 || chars > 160) throw new Error(`prediction is ${chars} characters, cap is 160`);
  if (line.trim().length === 0) throw new Error("prediction is empty");
  // The gate counts characters, not bytes; keep the line plain ASCII so
  // the two can never disagree, and keep it one spoken breath long.
  if (!/^[\x20-\x7e]+$/.test(line)) throw new Error("prediction must be plain ASCII");
  if (line.split(" ").length > 32) throw new Error("prediction rambles past one breath");
  // One line, one sentence: a trailing period keeps it a prediction,
  // not a fragment, and stops a second sentence sneaking in.
  if (!line.endsWith(".")) throw new Error("prediction must end with a period");
  if (line.slice(0, -1).includes(".")) throw new Error("prediction must be one sentence");
}

validate(prediction);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), prediction + "\n", "utf8");
console.log(prediction);
console.log(`(${[...prediction].length} characters)`);
