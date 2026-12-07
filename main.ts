// u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b: The 2027 Chaos Forecast Open — make.fun entry (program/v1, Node 22).
// One line, at most 140 characters, forecasting how chaotic the 2027 economic crisis will be.
// Champion structure (lufiaq, top-3 analysis 6 Des): first-person scene + escalation + flat kicker
// in the last clause. Beat 1: 40% raise (scene + number). Beat 2: rent up 41% (escalation).
// Kicker: the landlord's congratulations card — "see you at the food bank" (social stake flips).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "In 2027 I got a 40% raise and my rent went up 41%, so my landlord sent a card saying congratulations, see you at the food bank.";

// Gate: the entry must be 1-140 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-140 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the entry text (fewer bytes helps the tie-break).
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
