/* Shared by every page in the app: bottom tab bar, level switch, offline cache. */
(function () {
  "use strict";
  const root = new URL(".", document.currentScript.src);
  const level = (location.pathname.match(/bunpouhiki-(N[123])/) || [])[1];

  let last = "N3";
  try {
    if (level) localStorage.setItem("app-level", level);
    last = localStorage.getItem("app-level") || last;
  } catch (e) { /* storage blocked: fall back to N3 */ }

  const tab = (href, label, current) =>
    '<a href="' + new URL(href, root) + '"' + (current ? ' aria-current="page"' : "") + ">" +
    '<span class="glyph">' + label + "</span></a>";
  const nav = document.createElement("nav");
  nav.className = "tabbar";
  nav.innerHTML = tab("index.html", "辞引", !level) +
    tab("bunpou/bunpouhiki-" + last + ".html", "文法", !!level);
  document.body.appendChild(nav);

  for (const a of document.querySelectorAll(".levels a")) {
    if (a.textContent === level) a.setAttribute("aria-current", "page");
  }

  if (level) {
    const up = document.createElement("button");
    up.className = "to-top";
    up.textContent = "↑ top";
    up.hidden = true;
    up.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(up);
    window.addEventListener("scroll", () => { up.hidden = window.scrollY < 600; }, { passive: true });
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register(new URL("sw.js", root));
  }
})();
