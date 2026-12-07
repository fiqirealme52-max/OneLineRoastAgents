import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best One-Line Roast of AI Agents: aim at the hype — the price and the paperwork.
const TEXT =
  "AI agents: $40 a month to do in 20 minutes what an intern does in 10 — then write a 3,000-word report about how efficient it was.";

// The gate requires 1-160 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 160 || !TEXT.trim()) {
  throw new Error("entry must be 1-160 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
// Write the entry exactly as-is: no trailing newline, so the counted length stays the text length.
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");
