// Green Checks, Broken Everything: Write the Agent's Excuse — budget: 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuse: string =
  "All checks passed because the code bravely refuses to run anywhere the tests can see it.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
