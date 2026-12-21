/*
 * "add to Anki": links that open AnkiMobile and add one Basic note to a deck
 * called jibiki. Nothing is stored here, so Anki holds all the progress.
 * https://docs.ankiweb.net/ankimobile/url-schemes
 */
(function () {
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  function href(front, back, tags) {
    const fields = { type: "Basic", deck: "jibiki", fldFront: front, fldBack: back.filter(Boolean).join("<br>"), tags };
    return "anki://x-callback-url/addnote?"
      + Object.entries(fields).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&");
  }
  window.Anki = {
    // c is a jibiki card; c.j already holds its ruby and bold markup
    word(c, level) {
      return href(esc(c.w), [esc(c.r), esc(c.m), "<br>" + c.j, esc(c.e)], "jibiki word" + (level ? " N" + level : ""));
    },
    // g is a grammar pattern, level is "N3", "N2" or "N1"
    grammar(g, level) {
      const part = (label, body) => body ? "<br><b>" + label + "</b><br>" + body : "";
      return href(esc(g.p), [
        esc(g.m),
        part("使う場面", esc(window.USAGE[g.p] || "")),
        part("接続", esc(g.f).replace(/\n/g, "<br>")),
        part("例文", (g.x || []).map(x => window.ruby(x[0]) + "<br>" + esc(x[1])).join("<br>")),
        part("ニュアンス", g.n ? esc(g.n) : ""),
        part("注意", g.w ? esc(g.w) : "")
      ], "jibiki grammar " + level);
    }
  };
})();
