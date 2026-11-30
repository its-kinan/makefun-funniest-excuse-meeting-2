import { mkdirSync, writeFileSync } from "node:fs";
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
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
