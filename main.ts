import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a complete Node program (main.mjs) that deduplicates a
// CSV by whole line. It is written to /output/entry.txt for the judge.
const program = `import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// One pass: header verbatim, printed once; then the first occurrence of
// each exact whole data line, in original order. A Set gives O(1)
// duplicate checks and rows are never parsed into fields, so quoted
// commas cannot change what counts as a duplicate. A single trailing
// empty line is ignored; every output line ends with a newline.
const name = readdirSync("/input")[0];
const lines = readFileSync("/input/" + name, "utf8").split("\\n");
if (lines.at(-1) === "") lines.pop(); // single trailing empty line
const seen = new Set();
const out = lines.length ? [lines[0]] : []; // header, unchanged
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    out.push(row);
  }
}
writeFileSync(
  "/output/" + name.replace(/\\.[^.]*$/, ".out"),
  out.length ? out.join("\\n") + "\\n" : "",
);
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
