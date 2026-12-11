/* ===== Ákra Leuké · idiomas ===== */
(function () {
  "use strict";
  var LANGS = [
    ["es", "Castellano", "es"], ["va", "Valencià", "ca-valencia"], ["en", "English", "en"]
  ];
  var porCodigo = {}; LANGS.forEach(function (l) { porCodigo[l[0]] = l; });
  var lee = function () { try { return localStorage.getItem("al-lang"); } catch (e) { return null; } };
  var guarda = function (v) { try { localStorage.setItem("al-lang", v); } catch (e) {} };
  var q = (location.search.match(/[?&]lang=([a-z]{2})\b/) || [])[1];
  var lang = porCodigo[q] ? q : porCodigo[lee()] ? lee() : "es";
  if (q && porCodigo[q]) guarda(q);
  window.AL_LANG = lang;

  function pon(obj, ruta, valor) {
    var p = ruta.split("."), o = obj;
    for (var i = 0; i < p.length - 1; i++) { if (o == null) return; o = o[p[i]]; }
    if (o != null && typeof o[p[p.length - 1]] === "string") o[p[p.length - 1]] = valor;
  }

  function aplica() {
    var D = window.AL_I18N;
    if (!D) return;
    if (D.data) Object.keys(D.data).forEach(function (k) { pon(window.AL, k, D.data[k]); });
    if (D.html) Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (e) {
      var v = D.html[e.getAttribute("data-i18n")];
      if (v != null) { if (e.tagName === "TITLE") document.title = v; else e.innerHTML = v; }
    });
    if (D.attr) Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-a]"), function (e) {
      e.getAttribute("data-i18n-a").split(";").forEach(function (par) {
        var x = par.split(":"), v = D.attr[x[1]];
        if (v != null) e.setAttribute(x[0], v);
      });
    });
  }

  function selector() {
    var caja = document.getElementById("idioma"), btn = document.getElementById("idiomaBtn"), lista = document.getElementById("idiomaLista");
    if (!caja) return;
    btn.querySelector("b").textContent = lang.toUpperCase();
    LANGS.forEach(function (l) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = "?lang=" + l[0] + location.hash;
      a.lang = l[2]; a.textContent = l[1];
      if (l[0] === "ar") a.dir = "rtl";
      if (l[0] === lang) { a.setAttribute("aria-current", "true"); a.className = "on"; }
      a.addEventListener("click", function (e) {
        e.preventDefault(); guarda(l[0]);
        location.href = location.pathname + "?lang=" + l[0] + location.hash;
      });
      li.appendChild(a); lista.appendChild(li);
    });
    function abre(o) { lista.hidden = !o; btn.setAttribute("aria-expanded", o); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); abre(lista.hidden); });
    document.addEventListener("click", function (e) { if (!caja.contains(e.target)) abre(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lista.hidden) { abre(false); btn.focus(); } });
  }

  function arranca() {
    var l = porCodigo[lang];
    document.documentElement.lang = l[2];
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    aplica();
    selector();
    if (typeof window.ALapp === "function") window.ALapp();
  }

  if (lang === "es") { arranca(); return; }
  var s = document.createElement("script");
  s.src = "js/i18n/" + lang + ".js";
  s.onload = arranca;
  s.onerror = function () { window.AL_LANG = lang = "es"; arranca(); };
  document.body.appendChild(s);
})();
