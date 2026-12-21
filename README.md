# 辞引 jibiki 

Data transferred from .apkg file. A set of self-contained, offline Japanese study pages. Every page is a plain HTML file with its data baked in — no server, no framework, nothing to install. Open a file in a browser and it works. The scripts under [tools/](tools/) are for maintaining the repo, never for viewing it.

There are two halves:

- **辞引 jibiki** — a vocabulary index of the Core 2k/6k deck, searchable and cross-linked.
- **文法引 bunpouhiki** — JLPT grammar references for N3/N2/N1, plus a fill-in-the-blank drill over all three.

## Getting started

Open the files directly (`file://` works fine), or serve the folder if you prefer:

```
python3 -m http.server 8000
```

| File | What it is |
| --- | --- |
| [index.html](index.html) | jibiki — vocabulary search (5,999 entries) |
| [bunpou/bunpouhiki-N3.html](bunpou/bunpouhiki-N3.html) | N3 grammar reference — 154 patterns |
| [bunpou/bunpouhiki-N2.html](bunpou/bunpouhiki-N2.html) | N2 grammar reference — 180 patterns |
| [bunpou/bunpouhiki-N1.html](bunpou/bunpouhiki-N1.html) | N1 grammar reference — 170 patterns |
| [bunpou/bunpouhiki-drill.html](bunpou/bunpouhiki-drill.html) | 穴埋め — 831 cloze drill items across N3/N2/N1 |

The reference pages and jibiki are linked by the app's tab bar; the drill stands on its own. The only thing they load from the network is a Google Fonts stylesheet in `index.html`; block it and the page still works with system fonts.

## Phone app

The site is an installable web app (PWA) at <https://matthew-iwane.github.io/jibiki/>, served by GitHub Pages from `main`. It has two tabs, 辞引 and 文法 (N3/N2/N1); the drill is not linked from it.

- **iPhone:** open the address in Safari → Share → Add to Home Screen.
- **Android:** open it in Chrome → ⋮ → Add to Home screen / Install app.

[sw.js](sw.js) caches everything for offline use; when online, the app loads the latest files. Add any new file the app needs to its `SHELL` list. [app.js](app.js) and [app.css](app.css) hold the tab bar, level switch and phone layout.

## jibiki — vocabulary index

All 5,999 Core 2k/6k entries live in [jibiki-data.js](jibiki-data.js) as `window.JIBIKI`, rendered by [jibiki.js](jibiki.js) and styled by [jibiki.css](jibiki.css). Those three files are the only external assets, so `index.html` will not work if you move it away from them. The data is a script rather than a `.json` fetched at runtime because `fetch` is blocked over `file://` — this way the page still opens with a double-click.

Each entry carries the word, reading, rōmaji, meaning, part of speech, its estimated JLPT level, grammar tags (verb class, transitivity, usually-kana), and one example sentence with furigana and an English translation.

**Search** matches across kanji, kana, rōmaji, English meaning, and the example sentence text. Katakana is folded to hiragana, so typing either script finds the same word. Results are scored — exact match, then prefix, then word-boundary, then substring — and capped at 150 per query. Each entry is labelled with its part of speech.

**Related words** are the point of the thing. Every entry shows its links to *other cards in the same deck*, never to words you haven't studied:

| Row | Meaning |
| --- | --- |
| 自他 | transitivity partner (開く / 開ける) |
| 対義 | antonym |
| 同音 | same reading, different word |
| 意味 | similar or related meaning, from the groups in [related.js](related.js) |
| 漢字 | other entries sharing a kanji |

Clicking any related word jumps to it, so you can walk the deck by association rather than by list order.

**Keyboard:** `/` or `⌘K` focuses search, `↑`/`↓` move through results, `esc` clears.

Grammar tags and the related-word links were derived from JMdict; the example sentences and frequency ordering come from the Core deck.

### Related words, tags, examples

- **Related search** — [related.js](related.js) holds hand-written idea groups (English terms and Japanese words). Add a line or a term when a search misses something.
- **Tags** — [tags.js](tags.js) lists onomatopoeia, casual, polite and formal words, plus short usage warnings. Searching a tag name lists its words. These are AI judgement, not dictionary labels.
- **JLPT level** — `jlpt.js` is built by [tools/build-jlpt.mjs](tools/build-jlpt.mjs) from [Jonathan Waller’s lists](http://www.tanos.co.uk/jlpt/) (CC BY), which explains how to rebuild it. There is no official list, so the levels are estimates; words on no list show none.
- **More examples** — `examples.js` is built from [Tatoeba](https://tatoeba.org) (CC BY 2.0 FR) by [tools/build-examples.mjs](tools/build-examples.mjs), which explains how to rebuild it.
- **Red English word** — [english.js](english.js) finds the meaning in a translation; [english-words.js](english-words.js) lists by hand the cases where the wording differs.

## 文法引 bunpouhiki — grammar references

Three single-file pages, one per level, identical in structure and distinguished by an accent color. Each shows:

- **文法** — the grammar patterns. Every entry gives the pattern, its meaning, the connection rules (what attaches to what), a usage note explaining what the pattern is actually *doing*, two example sentences with translations, and — the useful part — a **contrast note** naming the pattern it gets confused with and how they differ (わけだ vs はずだ, において vs によって, and so on). Entries are grouped by function: 条件, 逆接, 推量, 評価, 限定, and so on.


[furigana.js](furigana.js) holds the readings for the grammar example sentences, keyed by the sentence, so an edited sentence needs its entry updated or it shows without furigana. One furigana switch covers both tabs. The **red words** button on the jibiki tab turns the highlighting of the headword in example sentences on and off.

[usage.js](usage.js) holds the **使う場面** line under each pattern (where it is used and with whom), keyed by the pattern. It was written by an AI, so treat it as a guide.

Every word and grammar entry has an **add to Anki** link ([anki.js](anki.js)). On an iPhone with AnkiMobile it adds a Basic note to a deck called `jibiki`; progress and syncing are then Anki’s job.

Some patterns carry a small **level-contested** tag — commonly listed at one level but appearing on another in practice. The jibiki home screen shows a random N2 pattern from `bunpou-n2.js`, which the build script copies out of the N2 page.

## 穴埋め — the drill

`bunpouhiki-drill.html` turns the grammar entries into 831 fill-in-the-blank questions (N3 223 / N2 313 / N1 295), drawn from the same example sentences. Pick levels, pick a session length (10 / 20 / 40 / all), and choose a mode:

- **pick** — four candidates, drawn from the same functional category, and where an entry names a specific confusion pair, that rival is deliberately among your options. This targets the discrimination the exam actually tests, not recognition.
- **cold** — no candidates. Write what you'd use, then self-grade against the intended answer (correct / close / no). Ambiguity is expected here; several answers are often defensible.

Missed patterns are remembered across sessions in `localStorage` (`anaume-missed`), and you can start a session that drills only those.

## Editing the content

Content is written into the files directly, so editing it means editing the embedded literals. Run `node tools/check.mjs` afterwards — nothing else will catch a bad edit:

- `jibiki-data.js` — `window.JIBIKI = {cards: [...], kidx: {...}}`, where `kidx` maps each kanji to the entry IDs containing it, and `pr`/`an`/`ho` on each card are arrays of entry IDs. Each card's `id` must equal its position in `cards`.
- `bunpouhiki-N*.html` — `const DATA = {grammar: [...], reading: "<html>"}`. Keys per pattern: `p` pattern, `k` sort key, `c` category, `m` meaning, `f` formation, `n` note, `x` examples, `w` contrast note, `d` contested level.
- `bunpouhiki-drill.html` — `const ITEMS = [...]`, each with `pre`/`post` around the blank, `ans`, and `rivals` (the distractors that make **pick** mode hard).

The JSON is on a single line in each file, so a formatter that reflows it will make the diffs unreadable — edit programmatically rather than by hand where you can.

## Maintaining

Two scripts, no dependencies and no install — plain `node`, run from the repo root.

```
node tools/check.mjs           # validate the data
node tools/build-bunpou.mjs    # regenerate the three level pages
```

**[tools/check.mjs](tools/check.mjs)** is the safety net for hand-edits. It fails on dangling `pr`/`an`/`ho` links, `id` values that drift from their array position, a `kidx` entry pointing at a word that doesn't contain that kanji, missing required fields, duplicate grammar patterns, a drill item whose pattern or rival has no reference entry, and a drill item filed under a different level than its reference page. It also prints warnings for content gaps — patterns with no 注意 note, reference patterns with no drill item, categories too small to fill four distinct options in **pick** mode. Warnings do not fail the run.

**[tools/build-bunpou.mjs](tools/build-bunpou.mjs)** exists because the three level pages are byte-identical apart from a title, three accent colours, and their data — so a fix to the shared CSS/JS otherwise has to be made three times, and silently rots the moment you forget one. The shared chrome lives in [tools/bunpou-template.html](tools/bunpou-template.html) and the per-level colours in [tools/levels.json](tools/levels.json); the build stamps out all three pages. **Grammar content is not in the template** — each page's `const DATA` line is read back out of the page itself and re-inserted, so content edits still happen in the generated file and survive a rebuild.

Edit shared markup, CSS, or JS in the template, never in a generated page. `node tools/build-bunpou.mjs --check` exits non-zero if a page has drifted, which is the thing to run before committing.

The drill page is not generated — it shares no code with the level pages.
