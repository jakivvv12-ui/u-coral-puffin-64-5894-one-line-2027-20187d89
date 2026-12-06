import { mkdirSync, writeFileSync } from "node:fs";

const text = "In 2027, Bitcoin becomes the reserve asset, gold becomes the panic button, and AI agents become the traders nobody can fire.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${text}\n`, "utf8");
