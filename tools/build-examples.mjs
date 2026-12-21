#!/usr/bin/env node
/*
 * Builds examples.js, the extra sentences behind "more examples", from Tatoeba
 * (https://tatoeba.org, CC BY 2.0 FR).
 *
 * Download these from https://downloads.tatoeba.org/exports/ into one folder,
 * unpack them, and pass the folder:
 *   jpn_indices.tar.bz2, per_language/jpn/jpn_sentences.tsv.bz2,
 *   per_language/eng/eng_sentences.tsv.bz2
 *
 *   node tools/build-examples.mjs <folder>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const folder = process.argv[2];
if (!folder) throw new Error("usage: node tools/build-examples.mjs <folder with the Tatoeba files>");

const PER_WORD = 4;
const SKIP = /\b(sex|sexual|rape[ds]?|suicide|fuck\w*|shit\w*|bitch\w*)\b/i;

const scope = {};
new Function("window", readFileSync(join(root, "jibiki-data.js"), "utf8"))(scope);
const cards = scope.JIBIKI.cards;

const lines = file => readFileSync(join(folder, file), "utf8").split("\n");
const sentences = file => new Map(lines(file).map(l => l.split("\t")).filter(f => f.length >= 3).map(f => [f[0], f[2].trim()]));
const jpn = sentences("jpn_sentences.tsv");
const eng = sentences("eng_sentences.tsv");

// headword -> every indexed sentence that uses it
const uses = new Map();
for (const line of lines("jpn_indices.csv")) {
  const [jid, eid, index] = line.split("\t");
  const ja = jpn.get(jid), en = eng.get(eid);
  if (!ja || !en || ja.length < 7 || ja.length > 42 || en.length > 110 || SKIP.test(en)) continue;
  for (const token of index.trim().split(/\s+/)) {
    // headword(reading)[sense]{form as written}~   ("~" marks a checked example)
    const m = token.match(/^([^([{~|]+)(?:\|\d+)?(?:\(([^)]*)\))?(?:\[\d+\])?(?:\{([^}]*)\})?(~)?$/);
    if (!m) continue;
    const [, head, reading, form, checked] = m;
    if (!uses.has(head)) uses.set(head, []);
    uses.get(head).push({ jid, ja, en, reading, form: form || head, checked: !!checked });
  }
}

const plain = html => html.replace(/<rt>.*?<\/rt>|<rp>.*?<\/rp>|<[^>]+>/g, "").replace(/\s+/g, "");
const table = [], place = new Map(), byCard = {};
for (const c of cards) {
  const own = plain(c.j), seen = new Set(), picks = [];
  const found = (uses.get(c.w) || [])
    .filter(u => !u.reading || u.reading.startsWith("#") || u.reading === c.r)
    .sort((a, b) => b.checked - a.checked || a.ja.length - b.ja.length || a.jid - b.jid);
  // checked sentences first; among them skip the very shortest, which teach little
  const ordered = [...found.filter(u => u.ja.length >= 11), ...found.filter(u => u.ja.length < 11)]
    .sort((a, b) => b.checked - a.checked);
  for (const u of ordered) {
    if (u.ja === own || seen.has(u.en) || seen.has(u.ja)) continue;
    seen.add(u.en).add(u.ja);
    if (!place.has(u.jid)) place.set(u.jid, table.push([u.ja, u.en]) - 1);
    picks.push([place.get(u.jid), u.form]);
    if (picks.length === PER_WORD) break;
  }
  if (picks.length) byCard[c.id] = picks;
}

const out = "/* Sentences from Tatoeba (https://tatoeba.org), CC BY 2.0 FR. Built by tools/build-examples.mjs. */\n" +
  "window.EXAMPLES=" + JSON.stringify({ sentences: table, cards: byCard }) + ";\n";
writeFileSync(join(root, "examples.js"), out);
const counts = Object.values(byCard).map(p => p.length);
console.log(`examples.js: ${counts.length} of ${cards.length} words have sentences (${counts.filter(n => n >= 3).length} have 3+), ` +
  `${table.length} sentences, ${(Buffer.byteLength(out) / 1e6).toFixed(1)} MB`);
