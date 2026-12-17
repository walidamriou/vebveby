/* Light / dark toggle. Default follows the OS; a manual choice is remembered. */
(function () {
  var root = document.documentElement, KEY = "vv-theme";
  var saved = localStorage.getItem(KEY);
  if (saved) root.setAttribute("data-theme", saved);
  function current() {
    return root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  var SUN = '<path d="M12 4V2m0 20v-2M4 12H2m20 0h-2M5.6 5.6 4.2 4.2m15.6 15.6-1.4-1.4M18.4 5.6l1.4-1.4M4.2 19.8l1.4-1.4"/><circle cx="12" cy="12" r="4"/>';
  var MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
  var LABELS = { en: ["Switch to light mode", "Switch to dark mode"], fr: ["Passer en mode clair", "Passer en mode sombre"], de: ["Zum hellen Modus wechseln", "Zum dunklen Modus wechseln"], ar: ["التبديل إلى الوضع الفاتح", "التبديل إلى الوضع الداكن"] };
  function render(btn) {
    var dark = current() === "dark", l = LABELS[document.documentElement.lang] || LABELS.en;
    btn.innerHTML = '<svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' + (dark ? SUN : MOON) + '</svg>';
    btn.setAttribute("aria-label", dark ? l[0] : l[1]);
  }
  document.addEventListener("DOMContentLoaded", function () {
    var row = document.querySelector(".vv-header .ds-row");
    if (!row) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "ds-icon-button";
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next); localStorage.setItem(KEY, next); render(btn);
    });
    row.appendChild(btn); render(btn);
    document.addEventListener("vv-lang", function () { render(btn); });
  });
})();
