// wifi-roast — one brutal line about a router that loses to dinner.
//
// The scene is deliberately small and checkable: a router parked behind
// the microwave, an 8:15pm pile-up (a 4K stream, a work call, an 812ms
// ping), and leftover lasagne reheating in front of all three. The joke
// is the queue: bandwidth stops being abstract and becomes three people
// waiting behind somebody else's dinner.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const roastLine =
  "Our router lives behind the microwave, so at 8:15pm my sister's 4K stream, Dad's Zoom call and my 812ms ping all queue behind leftover lasagne reheating.";

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Gate guard, mirroring the sealed scorer: UTF-8 text of 1 to 180
// characters, not only white space. This entry is also held to a single
// line, so any stray newline or carriage return fails loudly here
// instead of quietly in grading.
function assertGateShape(line: string): void {
  const characterCount = [...line].length;
  if (characterCount < 1 || characterCount > 180) {
    throw new Error(`entry must be 1-180 characters, got ${characterCount}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // Round-trip through UTF-8 so a mangled encoding cannot slip through.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry must survive a UTF-8 round-trip unchanged");
  }
}

assertGateShape(roastLine);

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, roastLine + "\n", "utf8");
console.log(`wrote ${roastLine.length} characters to ${destination}`);
