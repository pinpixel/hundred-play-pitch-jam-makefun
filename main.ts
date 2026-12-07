import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT = `Name: GRAVEYARD SHIFT
Hook: You are the night janitor of a haunted arcade, and every machine you clean plays itself for exactly one ghost.
Core loop: In the first 30 seconds you sweep a cabinet, dodge its possessed high-score run, and pocket the tokens it spits out before sunrise.
Why replay: The ghosts learn your cleaning route each night, the arcade rearranges itself, and no two hauntings ever sweep the same way twice.`;

const OUT = "/output/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");
console.log(`wrote ${OUT} (${TEXT.length} chars)`);
