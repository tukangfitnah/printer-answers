// The Printer Finally Answers: the entry is one line, the printer's
// comeback.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: the printer speaks in flat, literal logic — it counted
// the print commands, it printed none of them, and it names the act for
// what it is. Weary, passive-aggressive, and it lands in a single read:
// the machine has boundaries now.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "You hit print 47 times. I printed none. That's called boundaries.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
