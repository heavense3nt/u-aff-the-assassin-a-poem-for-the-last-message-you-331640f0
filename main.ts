// A Poem for the Last Message You Never Sent — make.fun entry #444.
//
// The program carries one poem, drafted and shaped with AI assistance,
// and writes it verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt. No network,
// no input files, no randomness: the same run, anywhere, writes the
// same bytes, so the two grader runs are byte-identical by construction.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The poem. Free verse, one voice, one unsent message: typed at 2 a.m.,
// never sent, still living in the drafts folder — addressed now to a
// number that no longer belongs to the person it was written for.
const LINES: string[] = [
  "Drafts, 2 a.m.",
  "",
  "I typed it at 2 a.m. and watched the cursor blink —",
  "three small dots of my own making, a held breath",
  "in a lit rectangle.",
  "",
  "\u201CI miss you.\u201D Two words, too small for the weight",
  "they carried, too honest to survive the morning.",
  "",
  "My thumb hovered, then fell away, and the sentence",
  "stayed, folded like a letter in a drawer",
  "that no longer has a key.",
  "",
  "Now your name still rises when I type the first letter,",
  "and the phone, faithful as a dog, offers you back —",
  "but the number belongs to a stranger now, or to silence.",
  "",
  "So the message lives where unsent things live:",
  "not gone, just unborn, a small light left burning",
  "in a room nobody enters anymore.",
  "",
  "Some nights I open it and read it like a stranger,",
  "and find the person I was, still waiting",
  "for a reply to words he never had the courage to send.",
];

// Join the lines with single newlines and end with one trailing newline,
// so the file is plain text that ends cleanly.
function buildPoem(): string {
  return LINES.join("\n") + "\n";
}

// The gate the competition seals: entry.txt must be UTF-8 text of
// 1 to 1000 characters, not only whitespace. Count in code points so a
// multi-byte character counts once, the way a reader counts it.
function checkGate(poem: string): void {
  const chars = [...poem].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`poem is ${chars} characters, outside the 1-1000 gate`);
  }
  if (poem.trim().length === 0) {
    throw new Error("poem is only whitespace");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const poem = buildPoem();
  checkGate(poem);
  mkdirSync(outDir, { recursive: true });
  // Use MAKEFUN_OUTPUT_DIR exactly as given; only the file name joins it.
  writeFileSync(join(outDir, "entry.txt"), poem, "utf8");
}

main();
