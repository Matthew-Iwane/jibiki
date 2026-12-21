(function () {
  "use strict";
  const RAW = window.JIBIKI;
  const DATA = RAW.cards, KIDX = RAW.kidx, N = DATA.length;
  const fmt = n => n.toLocaleString("en-US");
  document.getElementById("seal").textContent = fmt(N);
  document.getElementById("foot").textContent =
    fmt(N) + " entries · Core 2k/6k · grammar + related words via JMdict · in-deck links only · offline";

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
    for (const f of kanjiFamily(c))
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
  let activePos = "", sel = -1; const CAP = 150;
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
    try { sessionStorage.setItem("jibiki-state", JSON.stringify({ q: raw, pos: activePos })); } catch (e) { }
    let list;
    if (!q) { list = activePos ? DATA.filter(c => c.p === activePos) : null; }
    else {
      list = DATA; if (activePos) list = list.filter(c => c.p === activePos);
      const sc = []; for (const c of list) { const s = score(c, q); if (s > 0) sc.push([s, c]); }
      sc.sort((a, b) => b[0] - a[0] || a[1].ci - b[1].ci); list = sc.map(x => x[1]);
    }
    if (!q && !activePos) { renderWelcome(); return; }
    if (!q && activePos) { paintMeta(list.length, "in " + activePos.toLowerCase()); paintCards(list.slice(0, CAP), ""); return; }
    if (list.length === 0) { renderNoResult(raw); return; }
    paintMeta(list.length, "for “" + raw.trim() + "”"); paintCards(list.slice(0, CAP), q);
  }
  function paintMeta(total, suffix) {
    $meta.hidden = false;
    const cap = total > CAP ? ("showing <b>" + CAP + "</b> of <b>" + fmt(total) + "</b> — refine to narrow")
      : ("<b>" + fmt(total) + "</b> " + (total === 1 ? "entry" : "entries"));
    $meta.innerHTML = cap + " " + suffix;
  }
  function cardHTML(c, q) {
    return '<article class="entry" data-cid="' + c.id + '">'
      + '<div class="entry-top"><span class="reading">' + hl(c.r, q) + '</span>'
      + '<span class="romaji">' + hl(c.ro, q) + '</span>'
      + (c.ci && c.ci < 900000 ? '<span class="rank">core&nbsp;#' + c.ci + '</span>' : '')
      + '<span class="pos">' + esc(c.p) + '</span></div>'
      + '<div class="word">' + hl(c.w, q) + '</div>'
      + '<div class="meaning">' + hl(c.m, q) + '</div>'
      + gramHTML(c.g)
      + '<div class="ex"><div class="ex-jp">' + c.j + '</div><div class="ex-en">' + hl(c.e, q) + '</div></div>'
      + relHTML(c)
      + '</article>';
  }
  function paintCards(arr, q) { sel = -1; $res.innerHTML = arr.map(c => cardHTML(c, q)).join(""); }
  function renderWelcome() {
    $meta.hidden = true; sel = -1;
    const c = DATA[Math.floor(Math.random() * N)];
    const tries = [["meaning", "gather"], ["pair", "開ける"], ["antonym", "大きい"], ["kanji", "約束"], ["homophone", "あつい"]];
    $res.innerHTML = '<div class="empty"><h2>Find a word, then follow its connections.</h2>'
      + '<p>Search by English, kanji, kana, rōmaji, or a word from the example. Each entry shows its grammar and '
      + 'its related cards from this deck: transitivity partner (自他), antonym (対義), same-sound words (同音), and '
      + 'others sharing a kanji. Tap any related word to jump to it.</p>'
      + '<div class="try-row">' + tries.map(t => '<button class="try" data-q="' + esc(t[1]) + '"><span class="lbl">' + t[0] + '</span>' + esc(t[1]) + '</button>').join("") + '</div>'
      + '<div class="spotlight"><div class="tag">a card at random</div>'
      + '<div class="entry-top"><span class="reading">' + esc(c.r) + '</span><span class="romaji">' + esc(c.ro) + '</span>'
      + (c.ci && c.ci < 900000 ? '<span class="rank">core&nbsp;#' + c.ci + '</span>' : '')
      + '<span class="pos">' + esc(c.p) + '</span></div>'
      + '<div class="word">' + esc(c.w) + '</div><div class="meaning">' + esc(c.m) + '</div>' + gramHTML(c.g)
      + '<div class="ex"><div class="ex-jp">' + c.j + '</div><div class="ex-en">' + esc(c.e) + '</div></div>' + relHTML(c) + '</div>'
      + '<div class="legend"><b>自他</b> transitivity partner · <b>対義</b> antonym · <b>同音</b> same reading · '
      + '<b>漢字</b> shares a kanji — every link is another card in this deck</div></div>';
  }
  function renderNoResult(raw) {
    $meta.hidden = true; sel = -1;
    $res.innerHTML = '<div class="noresult"><div class="big">〇</div>No entry matches “' + esc(raw.trim())
      + '”.<br>Try fewer characters, or switch between kana, rōmaji, and English.</div>';
  }
  function focusId(id) {
    const c = DATA[id]; activePos = "";
    for (const ch of document.querySelectorAll(".chip")) ch.setAttribute("aria-pressed", ch.dataset.pos === "" ? "true" : "false");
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
  let t = null;
  $q.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 70); });
  $clear.addEventListener("click", () => { $q.value = ""; $q.focus(); render(); });
  document.getElementById("filters").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return; activePos = b.dataset.pos;
    for (const c of document.querySelectorAll(".chip")) c.setAttribute("aria-pressed", c === b ? "true" : "false");
    render();
  });
  $res.addEventListener("click", e => {
    const rc = e.target.closest(".relchip"); if (rc) { focusId(+rc.dataset.id); return; }
    const tb = e.target.closest(".try"); if (tb) { $q.value = tb.dataset.q; render(); $q.focus(); }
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
    if (saved) {
      $q.value = saved.q; activePos = saved.pos;
      for (const ch of document.querySelectorAll(".chip")) ch.setAttribute("aria-pressed", ch.dataset.pos === activePos ? "true" : "false");
    }
  } catch (e) { }
  render();
})();
