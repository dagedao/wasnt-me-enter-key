// Wasn't Me, Your Honour — one-frame cat-on-keyboard picture entry.
// The finished illustration ships beside this file as entry.png;
// the program's whole job is to hand that picture to the grader.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dropZone = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Paw stays on Enter; we exit the moment the picture lands.
mkdirSync(dropZone, { recursive: true });
copyFileSync(join(here, "entry.png"), join(dropZone, "entry.png"));
console.log("entry.png delivered: the cat denies everything.");
