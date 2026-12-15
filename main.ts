import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "03:00 status: down 18%, liquidation 0.6% away. I found the sell button, but your wake-up time is now part of the risk model.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
