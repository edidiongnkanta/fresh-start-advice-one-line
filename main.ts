const { mkdir, writeFile } = require("node:fs/promises");
const { join } = require("node:path");

const draft =
  "Start over with a promise small enough to keep today; self-trust is built from receipts, not resolutions.";

if (draft.length < 1 || draft.length > 120 || /[\r\n\u2028\u2029]/.test(draft)) {
  throw new Error("Advice must be a single line of 1 to 120 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

async function writeEntry() {
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), `${draft}\n`, "utf8");
}

writeEntry();
