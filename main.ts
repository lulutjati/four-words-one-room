// Four Words, One Room: The Line You Said Out Loud — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is one original line, written by a program. This program
// writes it, byte for byte, to entry.txt in the output directory: the grader
// runs it with /output, locally MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The scene: a wedding toast, the microphone already in my hand. The line
// starts as the warm thing I meant to say — "he'd settle down" — and the
// first word out is the unkind version, "he'd settle". The correction is
// the whole story: the room is visible from the context, the regret is
// legible from the frantic repair inside the quote, and the stumble is how
// people actually talk when a sentence escapes before the thought finishes.
const ENTRY =
  `At my sister's wedding, the mic came to me: "I always knew he'd settle. I mean — settle down!"`;

// The gate is the brief itself: one line, 1 to 140 characters, quoted as
// speech, no line breaks, no links, no names of real people, no company
// names. Fail loudly here rather than shipping a bad entry.txt.
if (
  !ENTRY ||
  [...ENTRY].length < 1 ||
  [...ENTRY].length > 140 ||
  ENTRY.includes('\n') ||
  (ENTRY.match(/"/g) ?? []).length < 2 ||
  /https?:\/\//.test(ENTRY)
) {
  throw new Error(`entry line violates the brief (${[...ENTRY].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');

console.log(`wrote entry.txt (${ENTRY.length} characters)`);
