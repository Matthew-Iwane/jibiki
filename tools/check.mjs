#!/usr/bin/env node
/*
 * Sanity checks over the baked-in data. There is no build step for content, so
 * this is the only thing standing between a bad hand-edit and a broken page.
 *
 *   node tools/check.mjs
 *
 * Errors fail the run. Warnings are content gaps worth knowing about, not bugs.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = p => readFileSync(join(root, p), "utf8");
const errors = [], warnings = [];
const fail = m => errors.push(m);
const warn = m => warnings.push(m);

/* ---- jibiki ---- */
const globalScope = {};
new Function("window", read("jibiki-data.js"))(globalScope);
const { cards, kidx } = globalScope.JIBIKI;

cards.forEach((c, i) => {
  if (c.id !== i) fail(`jibiki: card ${i} has id ${c.id} — ids must equal array position`);
  for (const key of ["pr", "an", "ho"]) {
    for (const id of c[key] || []) {
      if (!cards[id]) fail(`jibiki: ${c.w} has a dangling ${key} link to id ${id}`);
    }
  }
  for (const f of ["w", "r", "ro", "m", "p", "j", "e"]) {
    if (!c[f]) fail(`jibiki: card ${i} (${c.w || "?"}) is missing field '${f}'`);
  }
});
for (const [k, ids] of Object.entries(kidx)) {
  for (const id of ids) {
    if (!cards[id]) fail(`jibiki: kidx['${k}'] points at missing id ${id}`);
    else if (!cards[id].w.includes(k)) fail(`jibiki: kidx['${k}'] lists ${cards[id].w}, which does not contain ${k}`);
  }
}
const chips = [...read("index.html").matchAll(/data-pos="([^"]*)"/g)].map(m => m[1]).filter(Boolean);
const orphanPos = [...new Set(cards.map(c => c.p))].filter(p => !chips.includes(p));
if (orphanPos.length) {
  const n = cards.filter(c => orphanPos.includes(c.p)).length;
  warn(`jibiki: ${n} entries have a part of speech with no filter chip (${orphanPos.join(", ")}) — reachable only under "all"`);
}
console.log(`jibiki: ${cards.length} cards, ${Object.keys(kidx).length} kanji indexed`);

/* ---- bunpou ---- */
const grabConst = (src, name) => {
  const line = src.split("\n").find(l => l.startsWith(`const ${name}`));
  if (!line) throw new Error(`no 'const ${name}' line found`);
  return JSON.parse(line.slice(line.indexOf("=") + 1).trim().replace(/;$/, ""));
};

const patterns = new Map();   // pattern -> level
for (const level of ["N3", "N2", "N1"]) {
  const data = grabConst(read(`bunpou/bunpouhiki-${level}.html`), "DATA");
  const seen = new Set();
  for (const g of data.grammar) {
    if (seen.has(g.p)) fail(`${level}: duplicate pattern '${g.p}' — stars are keyed by pattern, so duplicates share state`);
    seen.add(g.p);
    if (patterns.has(g.p)) fail(`${level}: pattern '${g.p}' also appears in ${patterns.get(g.p)}`);
    patterns.set(g.p, level);
    for (const f of ["p", "c", "m", "f"]) {
      if (!g[f]) fail(`${level}: pattern '${g.p}' is missing required field '${f}'`);
    }
    if (!g.x || !g.x.length) fail(`${level}: pattern '${g.p}' has no example sentences`);
  }
  const noNote = data.grammar.filter(g => !g.w).length;
  if (noNote) warn(`${level}: ${noNote}/${data.grammar.length} patterns have no 注意 contrast note`);
  console.log(`${level}: ${data.grammar.length} patterns, ${new Set(data.grammar.map(g => g.c)).size} categories`);
}

/* ---- drill ---- */
const items = grabConst(read("bunpou/bunpouhiki-drill.html"), "ITEMS");
const drilled = new Set();
const byCat = new Map();
for (const it of items) {
  for (const f of ["lv", "p", "ans", "en", "m", "c"]) {
    if (!it[f]) fail(`drill: item '${it.p || "?"}' is missing field '${f}'`);
  }
  if (!patterns.has(it.p)) fail(`drill: '${it.p}' has no entry in any reference page`);
  else if (patterns.get(it.p) !== it.lv) fail(`drill: '${it.p}' is tagged ${it.lv} but the reference lists it under ${patterns.get(it.p)}`);
  if ((it.rivals || []).includes(it.p)) fail(`drill: '${it.p}' lists itself as a rival — it would appear twice in pick mode`);
  for (const r of it.rivals || []) {
    if (!patterns.has(r)) fail(`drill: '${it.p}' names rival '${r}', which is not a known pattern`);
  }
  drilled.add(it.p);
  if (!byCat.has(it.c)) byCat.set(it.c, new Set());
  byCat.get(it.c).add(it.p);
}
for (const [cat, set] of byCat) {
  if (set.size < 4) warn(`drill: category 「${cat}」 has only ${set.size} distinct patterns — pick mode must borrow a distractor from outside the category`);
}
const undrilled = [...patterns.keys()].filter(p => !drilled.has(p));
if (undrilled.length) warn(`drill: ${undrilled.length} reference patterns have no drill item`);
const noRivals = items.filter(i => !i.rivals || !i.rivals.length).length;
if (noRivals) warn(`drill: ${noRivals}/${items.length} items have no named rival — their distractors are drawn at random from the category`);
console.log(`drill: ${items.length} items across ${new Set(items.map(i => i.lv)).size} levels`);

/* ---- report ---- */
for (const w of warnings) console.log(`  warn  ${w}`);
for (const e of errors) console.error(`  ERROR ${e}`);
console.log(errors.length ? `\n${errors.length} error(s).` : `\nNo errors${warnings.length ? `, ${warnings.length} warning(s)` : ""}.`);
process.exit(errors.length ? 1 : 0);
