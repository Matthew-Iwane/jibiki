#!/usr/bin/env node
/*
 * Regenerates bunpou/bunpouhiki-N{3,2,1}.html from tools/bunpou-template.html.
 *
 * The three level pages are identical apart from a title, three accent colours,
 * and their grammar data. Editing the shared CSS/JS in one page and forgetting
 * the other two is the easiest mistake to make in this repo, so the shared
 * chrome lives in the template and gets stamped out three times.
 *
 * Grammar content is NOT in the template — each page's `const DATA = {...}`
 * line is read back out of the page itself and re-inserted, so content edits
 * still happen in the generated file and survive a rebuild.
 *
 *   node tools/build-bunpou.mjs           write the files
 *   node tools/build-bunpou.mjs --check   exit 1 if any file is out of date
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

const template = readFileSync(join(root, "tools/bunpou-template.html"), "utf8");
const levels = JSON.parse(readFileSync(join(root, "tools/levels.json"), "utf8"));

let stale = 0;
for (const [level, style] of Object.entries(levels)) {
  const file = join(root, `bunpou/bunpouhiki-${level}.html`);
  const current = readFileSync(file, "utf8");

  const data = current.split("\n").find(l => l.startsWith("const DATA"));
  if (!data) throw new Error(`${level}: no 'const DATA' line to carry over`);
  JSON.parse(data.slice(data.indexOf("=") + 1).trim().replace(/;$/, ""));

  const out = template
    .replaceAll("__LEVEL__", level)
    .replaceAll("__ACCENT_SOFT__", style.accentSoft)
    .replaceAll("__ACCENT__", style.accent)
    .replaceAll("__GRID__", style.grid)
    .replace("__DATA__", () => data);

  if (out === current) {
    console.log(`  ok    bunpouhiki-${level}.html`);
    continue;
  }
  stale++;
  if (check) {
    console.error(`  STALE bunpouhiki-${level}.html — run: node tools/build-bunpou.mjs`);
  } else {
    writeFileSync(file, out);
    console.log(`  wrote bunpouhiki-${level}.html`);
  }
}

if (check && stale) {
  console.error(`\n${stale} page(s) differ from the template. Either rebuild, or move your edit into tools/bunpou-template.html first.`);
  process.exit(1);
}
