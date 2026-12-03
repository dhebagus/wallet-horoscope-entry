import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

// One line, 15 words, 91 characters: a tired degen's horoscope.
// Concrete image ($0.42 -> $0.43), one specific number pair, and the
// punchline — the gas fee eats the whole "profit" twice over.
const LINE =
  "Mercury retrograde: your $0.42 coin finally hits $0.43, then gas fees eat the profit twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

// Clean any stale entry first; never remove the output dir itself.
const target = `${outDir}/entry.txt`;
if (existsSync(target)) rmSync(target);

writeFileSync(target, LINE + "\n", "utf8");
