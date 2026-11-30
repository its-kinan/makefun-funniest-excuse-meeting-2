import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse for skipping a meeting. One line, 128 chars,
// inside the 1-140 char gate. Kept as a constant: the program is fully
// deterministic — no network, no clock, no randomness.
const LINE =
  "Sorry I missed it — I joined the wrong meeting, contributed brilliantly for 40 minutes, and only realised when they promoted me.";

// The gate is 1-140 characters, one line, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry line fails the 1-140 char gate (${LINE.length} chars)`,
  );
}

// The grader runs the program in a sandbox where /output exists.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read-back self-check: the bytes on disk must be exactly the line's
// UTF-8 encoding, with no trailing newline and no extra bytes.
// A mismatch means the write did not land as intended — fail loudly
// rather than ever submitting a corrupted entry.
const written = readFileSync(outPath);
const expected = Buffer.from(LINE, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `entry.txt read-back mismatch: wrote ${expected.length} bytes, read ${written.length} bytes`,
  );
}
if (written.length === 0 || written[written.length - 1] === 0x0a) {
  throw new Error("entry.txt must have no trailing newline");
}
