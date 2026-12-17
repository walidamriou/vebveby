/* PIN gate for every page. Unlock lasts until the browser tab is closed.
   Note: this runs in the browser, so it keeps casual visitors out but is not real security. */
(function () {
  var PIN = "1611", KEY = "vv-unlocked";
  if (sessionStorage.getItem(KEY) === "1") return;
  var root = document.documentElement;
  root.classList.add("vv-locked");
  var T = {
    en: { title: "Enter PIN", label: "4-digit PIN", unlock: "Unlock", wrong: "Wrong PIN. Try again." },
    fr: { title: "Saisissez le code PIN", label: "Code PIN à 4 chiffres", unlock: "Déverrouiller", wrong: "Code PIN incorrect. Réessayez." },
    de: { title: "PIN eingeben", label: "4-stellige PIN", unlock: "Entsperren", wrong: "Falsche PIN. Versuchen Sie es erneut." },
    ar: { title: "أدخل الرمز السري", label: "رمز سري من 4 أرقام", unlock: "فتح", wrong: "الرمز غير صحيح. حاول مرة أخرى." }
  };
  var l = localStorage.getItem("vv-lang") || (navigator.language || "en").slice(0, 2);
  var t = T[l] || T.en;
  var st = document.createElement("style");
  st.textContent = "html.vv-locked body>*:not(#vv-pin){visibility:hidden}" +
    "#vv-pin{position:fixed;inset:0;z-index:var(--z-modal,1000);display:grid;place-items:center;padding:4%;background:var(--color-surface-page)}" +
    "#vv-pin form{width:100%;max-width:20rem;display:grid;gap:var(--space-4);text-align:center}" +
    "#vv-pin .ds-input{text-align:center;letter-spacing:.5em;font-size:var(--font-size-2xl)}";
  document.head.appendChild(st);
  function build() {
    var d = document.createElement("div");
    d.id = "vv-pin"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "vv-pin-h");
    d.dir = l === "ar" ? "rtl" : "ltr";
    d.innerHTML = '<form class="ds-stack" autocomplete="off"><h1 class="ds-heading-lg" id="vv-pin-h"></h1>' +
      '<div class="ds-field"><label class="ds-sr-only" for="vv-pin-i"></label>' +
      '<input class="ds-input" id="vv-pin-i" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-describedby="vv-pin-e">' +
      '<p class="ds-error" id="vv-pin-e" role="alert" hidden></p></div>' +
      '<button class="ds-button ds-button--block" type="submit"></button></form>';
    document.body.appendChild(d);
    d.querySelector("h1").textContent = t.title;
    d.querySelector("label").textContent = t.label;
    d.querySelector("button").textContent = t.unlock;
    var i = d.querySelector("input"), e = d.querySelector(".ds-error");
    function check() {
      if (i.value === PIN) { sessionStorage.setItem(KEY, "1"); root.classList.remove("vv-locked"); d.remove(); return; }
      i.setAttribute("aria-invalid", "true"); e.textContent = t.wrong; e.hidden = false; i.value = ""; i.focus();
    }
    d.querySelector("form").addEventListener("submit", function (ev) { ev.preventDefault(); check(); });
    i.addEventListener("input", function () { i.value = i.value.replace(/\D/g, ""); if (i.value.length === 4) check(); });
    i.focus();
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
