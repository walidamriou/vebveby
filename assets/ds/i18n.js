/* VebVeby i18n: en, fr, de, ar. Pages define window.VV_I18N = {en:{},fr:{},de:{},ar:{}} before loading this file. */
(function () {
  var COMMON = {
    en: { language: "Language", allApps: "All apps", footer: "© 2025 Walid Amriou — VebVeby. A personal tool, not a commercial product. Use at your own risk." },
    fr: { language: "Langue", allApps: "Toutes les apps", footer: "© 2025 Walid Amriou — VebVeby. Un outil personnel, non commercial. Utilisation à vos risques." },
    de: { language: "Sprache", allApps: "Alle Apps", footer: "© 2025 Walid Amriou — VebVeby. Ein persönliches, nicht kommerzielles Tool. Nutzung auf eigene Gefahr." },
    ar: { language: "اللغة", allApps: "كل التطبيقات", footer: "© 2025 وليد عمريو — VebVeby. أداة شخصية غير تجارية. استخدمها على مسؤوليتك." }
  };
  var page = window.VV_I18N || {};
  var lang = localStorage.getItem("vv-lang") || (navigator.language || "en").slice(0, 2);
  if (!COMMON[lang]) lang = "en";
  window.vvLang = function () { return lang; };
  window.t = function (key) {
    var d = [page[lang], COMMON[lang], page.en, COMMON.en];
    for (var i = 0; i < d.length; i++) if (d[i] && d[i][key] !== undefined) return d[i][key];
    return key;
  };
  window.applyLang = function (l) {
    lang = l;
    localStorage.setItem("vv-lang", l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
    if (t("title") !== "title") document.title = t("title") + " · VebVeby";
    var sel = document.getElementById("lang");
    if (sel) sel.value = l;
    document.dispatchEvent(new CustomEvent("vv-lang", { detail: l }));
  };
  var sel = document.getElementById("lang");
  if (sel) sel.addEventListener("change", function (e) { applyLang(e.target.value); });
  applyLang(lang);
})();
