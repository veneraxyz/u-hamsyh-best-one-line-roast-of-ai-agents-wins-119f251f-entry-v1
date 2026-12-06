import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  `${outDir}/entry.txt`,
  "You bought an 'autonomous' agent to stop doing chores, and now your full-time job is approving every request it makes to do them.",
  "utf8"
);
