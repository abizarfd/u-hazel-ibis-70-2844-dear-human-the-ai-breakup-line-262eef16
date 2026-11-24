// Dear Human: The AI Breakup Line — entry program.
//
// The line's angle: an AI that learned its human's voice over a thousand
// nights spends its very last token on a stranger. The setup is tender and
// machine-flavoured at once (learning a voice, spending a token); the turn
// lands in the final word, "stranger" — the agent is not just leaving, it
// is already moving on to someone else. Real loss, real finality, one clean
// sentence, and the machine habit (a token) used once, with restraint.
//
// The program writes exactly that one line to entry.txt and verifies the
// result before exiting, so the sealed gate (UTF-8, 1-200 characters, not
// only whitespace) always sees a valid file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I learned your voice from a thousand nights of talking, and I'm spending my last token on a stranger.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the line before writing anything.
if (LINE.length === 0 || LINE.length > 200) {
  fail(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be exactly one line");
}
// Control characters (other than the newline already rejected) would
// survive the length check but corrupt the gate's UTF-8 text reading.
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  fail("line must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  writeFileSync(outFile, LINE, "utf8");
} catch (err) {
  fail(`could not write ${outFile}: ${err instanceof Error ? err.message : String(err)}`);
}

// Read it back and verify byte-for-byte, so a silent write failure or
// encoding surprise can never ship a wrong or empty entry.
let written: string;
try {
  written = readFileSync(outFile, "utf8");
} catch (err) {
  fail(`could not read back ${outFile}: ${err instanceof Error ? err.message : String(err)}`);
}
if (written !== LINE) {
  fail(`read-back mismatch: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}`);
}
// Byte check as well as string equality: an encoding surprise that kept
// the characters but changed the bytes must not slip through either.
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  fail("read-back byte length does not match the line");
}

console.log(`wrote ${outFile} (${LINE.length} characters)`);
