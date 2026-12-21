(function () {
  "use strict";
  const RAW = window.JIBIKI;
  const DATA = RAW.cards, KIDX = RAW.kidx;
  const fmt = n => n.toLocaleString("en-US");

  const GRAM = {
    "ru-verb": { t: "る-verb", c: "g-class" }, "u-verb": { t: "う-verb", c: "g-class" },
    "irregular": { t: "irregular", c: "g-class" }, "する-verb": { t: "する-verb", c: "g-class" },
    "i-adj": { t: "い-adjective", c: "g-class" }, "na-adj": { t: "な-adjective", c: "g-class" },
    "transitive": { t: "transitive 〔他〕", c: "g-vt" }, "intransitive": { t: "intransitive 〔自〕", c: "g-vi" },
    "both": { t: "trans / intrans", c: "g-vt" }, "dict. form": { t: "dictionary form", c: "g-form" },
    "usu. kana": { t: "usually kana", c: "g-kana" }
  };
  function esc(s) { return s.replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m])); }
  function gramHTML(g) {
    if (!g || !g.length) return "";
    return '<div class="gram">' + g.map(code => {
      const m = GRAM[code];
      return m ? '<span class="gtag ' + m.c + '">' + m.t + '</span>' : '';
    }).join("") + '</div>';
  }
  const TAGS = window.TAGS, USE = {
    onomatopoeia: {}, // searchable, but obvious enough not to label
    casual: { t: "casual · friends, classmates, kids" },
    polite: { t: "polite · teacher, senpai, manager" },
    formal: { t: "formal · meetings, news, writing" }
  };
  for (const k in USE) USE[k].words = new Set(TAGS[k].trim().split(/\s+/));
  function useHTML(c) {
    const tags = Object.keys(USE).filter(k => k !== "onomatopoeia" && USE[k].words.has(c.w))
      .map(k => '<span class="gtag g-' + k + '">' + USE[k].t + '</span>').join("");
    const note = TAGS.notes[c.w];
    return (tags ? '<div class="gram">' + tags + '</div>' : "") + (note ? '<div class="note">' + esc(note) + '</div>' : "");
  }
  function relChip(id, mk) {
    const d = DATA[id];
    const m = mk ? ('<span class="rmk ' + mk + '">' + (mk === "t" ? "他" : "自") + '</span>') : "";
    return '<button class="relchip" data-id="' + id + '">' + m + esc(d.w) + '</button>';
  }
  function kanjiFamily(c) {
    const out = [], seen = new Set([c.w]);
    const chars = [...c.w].filter(ch => ch >= "\u4e00" && ch <= "\u9fff");
    for (const ch of chars) {
      const ids = KIDX[ch]; if (!ids) continue;
      const picks = [];
      for (const id of ids) { const d = DATA[id]; if (seen.has(d.w)) continue; seen.add(d.w); picks.push(id); if (picks.length >= 5) break; }
      if (picks.length) out.push({ k: ch, ids: picks });
      if (out.length >= 2) break;
    }
    return out;
  }
  function relHTML(c) {
    let rows = "";
    if (c.pr && c.pr.length) {
      rows += '<div class="relrow"><span class="rellabel">自他</span>' + c.pr.map(id => {
        const d = DATA[id]; const mk = d.g.indexOf("transitive") >= 0 ? "t" : d.g.indexOf("intransitive") >= 0 ? "i" : "";
        return relChip(id, mk);
      }).join("") + '</div>';
    }
    if (c.an && c.an.length) rows += '<div class="relrow"><span class="rellabel">対義</span>' + c.an.map(id => relChip(id)).join("") + '</div>';
    if (c.ho && c.ho.length) rows += '<div class="relrow"><span class="rellabel">同音</span>' + c.ho.map(id => relChip(id)).join("") + '</div>';
    const family = kanjiFamily(c);
    const listed = new Set([].concat(c.pr || [], c.an || [], c.ho || [], ...family.map(f => f.ids)).map(id => DATA[id].w));
    const alike = window.Relate.of(c, DATA).filter(id => !listed.has(DATA[id].w) && listed.add(DATA[id].w)).slice(0, 8);
    if (alike.length) rows += '<div class="relrow"><span class="rellabel">意味</span>' + alike.map(id => relChip(id)).join("") + '</div>';
    for (const f of family)
      rows += '<div class="relrow"><span class="rellabel">漢字 ' + esc(f.k) + '</span>' + f.ids.map(id => relChip(id)).join("") + '</div>';
    return rows ? '<div class="rel">' + rows + '</div>' : "";
  }
  function k2h(s) {
    let o = ""; for (const ch of s) {
      const c = ch.codePointAt(0);
      o += (c >= 0x30A1 && c <= 0x30F6) ? String.fromCodePoint(c - 0x60) : ch;
    } return o;
  }
  function stripTags(s) { return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
  for (const c of DATA) {
    c._s = [c.w, c.r, k2h(c.r), c.ro, c.m.toLowerCase(), k2h(stripTags(c.j)), c.e.toLowerCase()].join("  ");
  }
  const $q = document.getElementById("q"), $res = document.getElementById("results"),
    $meta = document.getElementById("meta"), $clear = document.getElementById("clear");
  let sel = -1; const CAP = 150;
  function norm(s) { return k2h(s.trim().toLowerCase()); }
  function score(c, q) {
    const w = c.w, r = k2h(c.r), m = c.m.toLowerCase(), ro = c.ro; let best = 0;
    if (w === q || r === q || ro === q) best = Math.max(best, 100);
    if (m === q) best = Math.max(best, 96);
    if (w.startsWith(q) || r.startsWith(q) || ro.startsWith(q)) best = Math.max(best, 80);
    if (m.startsWith(q)) best = Math.max(best, 76);
    if (best < 70) {
      const re = new RegExp("\\b" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      if (re.test(m)) best = Math.max(best, 68);
    }
    if (best < 60) {
      if (w.includes(q) || r.includes(q) || ro.includes(q)) best = Math.max(best, 55);
      if (m.includes(q)) best = Math.max(best, 52);
    }
    if (best === 0 && c._s.includes(q)) best = 20;
    return best;
  }
  function hl(text, q) {
    if (!q) return esc(text);
    const t = text, tn = k2h(t.toLowerCase()); let out = "", i = 0;
    while (i < t.length) {
      const idx = tn.indexOf(q, i);
      if (idx < 0) { out += esc(t.slice(i)); break; }
      out += esc(t.slice(i, idx)) + "<mark>" + esc(t.slice(idx, idx + q.length)) + "</mark>"; i = idx + q.length;
    }
    return out;
  }
  function render() {
    const raw = $q.value, q = norm(raw); $clear.style.display = raw ? "block" : "none";
    try { sessionStorage.setItem("jibiki-state", JSON.stringify({ q: raw })); } catch (e) { }
    if (!q) { renderWelcome(); return; }
    const tag = /^onomat/.test(q) ? "onomatopoeia" : USE[q] ? q : "";
    if (tag) {
      const list = DATA.filter(c => USE[tag].words.has(c.w)).sort((a, b) => a.ci - b.ci);
      paintMeta(list.length, "tagged " + tag); paintCards(list, q);
      return;
    }
    const sc = []; for (const c of DATA) { const s = score(c, q); if (s > 0) sc.push([s, c]); }
    sc.sort((a, b) => b[0] - a[0] || a[1].ci - b[1].ci);
    const matches = sc.filter(x => x[0] > 20).map(x => x[1]);
    const ids = new Set(window.Relate.find([q], DATA));
    for (const c of matches) if (c.w === q || k2h(c.r) === q) window.Relate.of(c, DATA).forEach(id => ids.add(id));
    const shown = new Set(matches.map(c => c.id));
    const related = [...ids].filter(id => !shown.has(id)).map(id => DATA[id]);
    const inExample = sc.filter(x => x[0] <= 20 && !ids.has(x[1].id)).map(x => x[1]);
    if (!matches.length && !related.length && !inExample.length) { renderNoResult(raw); return; }
    let room = CAP;
    const sections = [["Matches", matches], ["Related", related], ["In example sentences", inExample]].map(([name, list]) => {
      const part = list.slice(0, room); room -= part.length;
      return part.length ? '<h2 class="section">' + name + ' <span>' + list.length + '</span></h2>' + part.map(c => cardHTML(c, q)).join("") : "";
    });
    $meta.hidden = true; sel = -1; $res.innerHTML = sections.join("");
  }
  // the card's word in red; anything else that matched the search stays marked
  function english(sentence, c, q) {
    const re = sentence === c.e ? window.English.forCard(c) : window.English.find(sentence, c.m);
    if (!re) return hl(sentence, q);
    return sentence.split(re).map((part, i) => i % 2 ? "<b>" + esc(part) + "</b>" : hl(part, q)).join("");
  }
  function paintMeta(total, suffix) {
    $meta.hidden = false;
    $meta.innerHTML = "<b>" + fmt(total) + "</b> " + (total === 1 ? "entry" : "entries") + " " + suffix;
  }
  function cardHTML(c, q) {
    return '<article class="entry" data-cid="' + c.id + '">'
      + '<div class="entry-top"><span class="reading">' + hl(c.r, q) + '</span>'
      + '<span class="romaji">' + hl(c.ro, q) + '</span>'
      + (+window.JLPT[c.id] ? '<span class="rank">N' + window.JLPT[c.id] + '</span>' : '')
      + '<span class="pos">' + esc(c.p) + '</span></div>'
      + '<div class="word">' + hl(c.w, q) + '</div>'
      + '<div class="meaning">' + hl(c.m, q) + '</div>'
      + gramHTML(c.g) + useHTML(c)
      + '<div class="ex"><div class="ex-jp">' + c.j + '</div><div class="ex-en">' + english(c.e, c, q) + '</div></div>'
      + '<div class="actions"><button class="chip more" data-id="' + c.id + '">more examples</button>'
      + '<a class="chip anki" href="' + window.Anki.word(c, +window.JLPT[c.id]) + '">add to Anki</a></div>'
      + relHTML(c)
      + '</article>';
  }
  let examples = null;
  function loadExamples() {
    examples = examples || new Promise((done, fail) => {
      const s = document.createElement("script");
      s.src = "examples.js";
      s.onload = () => done(window.EXAMPLES);
      s.onerror = () => { examples = null; s.remove(); fail(); };
      document.head.appendChild(s);
    });
    return examples;
  }
  function toggleExamples(button) {
    const actions = button.parentNode, open = actions.previousElementSibling;
    if (open.classList.contains("extra")) { open.remove(); button.textContent = "more examples"; return; }
    loadExamples().then(E => {
      if (actions.previousElementSibling.classList.contains("extra")) return;
      const list = (E.cards[button.dataset.id] || []).map(([i, form]) => {
        const [ja, en] = E.sentences[i];
        return '<div class="ex"><div class="ex-jp">' + ja.split(form).map(esc).join("<b>" + esc(form) + "</b>")
          + '</div><div class="ex-en">' + english(en, DATA[button.dataset.id], "") + '</div></div>';
      }).join("");
      actions.insertAdjacentHTML("beforebegin", '<div class="extra">'
        + (list ? list + '<div class="credit">Sentences from <a href="https://tatoeba.org">Tatoeba</a> · CC BY 2.0 FR</div>'
          : '<div class="credit">No extra sentences for this word.</div>') + '</div>');
      button.textContent = "hide examples";
    }, () => { button.textContent = "couldn’t load, tap to retry"; });
  }
  function paintCards(arr, q) { sel = -1; $res.innerHTML = arr.map(c => cardHTML(c, q)).join(""); }
  let shownPattern = -1;
  function renderWelcome() {
    $meta.hidden = true; sel = -1;
    const list = window.N2;
    let i = Math.floor(Math.random() * list.length);
    if (i === shownPattern) i = (i + 1) % list.length; // "another" should always change
    shownPattern = i;
    const g = list[i];
    const field = (label, body) => body ? '<div class="g-field"><span class="g-label">' + label + '</span>' + body + '</div>' : "";
    $res.innerHTML = '<article class="grammar"><div class="g-kind">random N2 grammar pattern</div>'
      + '<h2 class="g-pattern">' + esc(g.p) + '</h2><div class="g-meaning">' + esc(g.m) + '</div>'
      + field("使う場面", window.USAGE[g.p] ? '<div>' + esc(window.USAGE[g.p]) + '</div>' : "")
      + field("接続", '<div class="g-conn">' + esc(g.f) + '</div>')
      + field("例文", (g.x || []).map(x => '<div class="ex"><div class="ex-jp">' + window.ruby(x[0]) + '</div><div class="ex-en">' + esc(x[1]) + '</div></div>').join(""))
      + field("ニュアンス", g.n ? '<div>' + esc(g.n) + '</div>' : "")
      + field("注意", g.w ? '<div>' + esc(g.w) + '</div>' : "")
      + '<div class="actions"><button class="chip more next">another random grammar pattern</button>'
      + '<a class="chip anki" href="' + window.Anki.grammar(g, "N2") + '">add to Anki</a></div></article>';
  }
  function renderNoResult(raw) {
    $meta.hidden = true; sel = -1;
    $res.innerHTML = '<div class="noresult"><div class="big">〇</div>No entry matches “' + esc(raw.trim())
      + '”.<br>Try fewer characters, or switch between kana, rōmaji, and English.</div>';
  }
  function focusId(id) {
    const c = DATA[id];
    const kana = [...c.w].every(x => x < "\u4e00" || x > "\u9fff");
    $q.value = kana ? c.r : c.w; render();
    requestAnimationFrame(() => {
      const el = [...$res.querySelectorAll(".entry")].find(e => +e.dataset.cid === id);
      if (el) { el.classList.add("sel"); el.scrollIntoView({ block: "center", behavior: "smooth" }); }
    });
  }
  function moveSel(d) {
    const cards = $res.querySelectorAll(".entry"); if (!cards.length) return;
    if (sel >= 0 && cards[sel]) cards[sel].classList.remove("sel");
    sel = (sel + d + cards.length) % cards.length;
    cards[sel].classList.add("sel"); cards[sel].scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  const $furi = document.getElementById("furi");
  function setFuri(on) {
    document.body.classList.toggle("furi", on);
    $furi.setAttribute("aria-pressed", on);
    try { localStorage.setItem("jibiki-furigana", on ? "1" : ""); } catch (e) { }
  }
  try { setFuri(!!localStorage.getItem("jibiki-furigana")); } catch (e) { }
  $furi.addEventListener("click", () => setFuri(!document.body.classList.contains("furi")));
  const $red = document.getElementById("red");
  function setRed(on) {
    document.body.classList.toggle("no-red", !on);
    $red.setAttribute("aria-pressed", on);
    try { localStorage.setItem("jibiki-no-red", on ? "" : "1"); } catch (e) { }
  }
  try { setRed(!localStorage.getItem("jibiki-no-red")); } catch (e) { }
  $red.addEventListener("click", () => setRed(document.body.classList.contains("no-red")));
  let t = null;
  $q.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 70); });
  $clear.addEventListener("click", () => { $q.value = ""; $q.focus(); render(); });
  $res.addEventListener("click", e => {
    if (e.target.closest(".next")) { renderWelcome(); window.scrollTo(0, 0); return; }
    const rc = e.target.closest(".relchip"); if (rc) { focusId(+rc.dataset.id); return; }
    const more = e.target.closest(".more"); if (more) toggleExamples(more);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== $q) { e.preventDefault(); $q.focus(); $q.select(); }
    else if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); $q.focus(); $q.select(); }
    else if (e.key === "Escape") { if ($q.value) { $q.value = ""; render(); } $q.blur(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); moveSel(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveSel(-1); }
  });
  try {
    const saved = JSON.parse(sessionStorage.getItem("jibiki-state"));
    if (saved) $q.value = saved.q;
  } catch (e) { }
  render();
})();
