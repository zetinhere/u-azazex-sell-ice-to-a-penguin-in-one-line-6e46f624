// Sell Ice to a Penguin in One Line — make.fun entry.
// https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// The program writes one pitch line (at most 199 characters) to
// /output/entry.txt. The line is the entry: a judge model pairs the
// lines and ranks the funniest, most convincing and most original
// pitch highest. The pitch below is addressed to the penguin as a
// customer standing on a continent of free ice, so it has to answer
// the one objection that kills every other pitch: why pay for ice
// when you live on it? Answer: status and quality. This is not the
// free stuff under his feet — it is ice with a résumé, hand-chipped
// and slow-melting, and the turn at the end reframes everything he
// is standing on as a puddle with ambitions. No snow joke, no cold
// joke, no fish joke: the humour comes from the salesman's nerve,
// not from the weather.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Forget the glacier, sir — this is ice with a résumé: hand-chipped, " +
  "slow-melting, and it makes the free stuff under your feet look like " +
  "a puddle with ambitions.";

// The gate reads /output/entry.txt as UTF-8 text of 1 to 199
// characters, not only white space. Keep it one line, no trailing
// newline: a newline would count toward the 199 and add nothing.
if (LINE.length < 1 || LINE.length > 199 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${LINE.length}-char entry to ${outDir}/entry.txt`);
