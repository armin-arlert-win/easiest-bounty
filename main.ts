// The Easiest Bounty in the World — entry program.
//
// The whole bounty is choosing one word well. The judge reads words two at
// a time and picks the better one, weighing (in order): exactly one word;
// landing in one breath through beauty, humor, strangeness, power or
// surprise; carrying charge rather than reading as filler; freshness over
// the obvious first word anyone would reach for; and standing alone with
// no explanation needed.
//
// "apotheosis" — deification, elevation to divine status — is the pick:
// a real, dictionary-solid English word with maximum charge (power, awe,
// grandeur) in a single breath, and it is not one of the field's saturated
// listicle words (petrichor, sonder, apricity, defenestration). It needs
// no context to hit, and at ten bytes it is short for the tie-break.
//
// The program writes exactly that one word, nothing else, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). A trailing
// newline is deliberately NOT added: the entry is the word alone, ten bytes,
// which also helps the smaller-text tie-break.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "apotheosis";

// Guard the judge's first criterion: the entry must be exactly one word.
// If this ever stops being a single whitespace-free token, refuse to write
// rather than submit a multi-word entry that loses to any real single word.
if (!/^[^\s]+$/.test(WORD) || WORD.length === 0) {
  throw new Error(`entry must be exactly one word, got: ${JSON.stringify(WORD)}`);
}

const outPath = process.env.MAKEFUN_OUTPUT_DIR
  ? `${process.env.MAKEFUN_OUTPUT_DIR.replace(/\/$/, "")}/entry.txt`
  : "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
