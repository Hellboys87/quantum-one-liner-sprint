import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I tried online dating and every match collapsed the moment I read their profile, so now I'm entangled with three people who all think I'm ghosting them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
