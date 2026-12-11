/* ===== Ákra Leuké · interacción ===== */
window.ALapp = function () {
  "use strict";
  var T = function (t) { var d = window.AL_I18N && AL_I18N.ui; return (d && d[t]) || t; };
  var LANG = document.documentElement.lang || "es";
  document.documentElement.style.setProperty("--t-razon", JSON.stringify(T("El razonamiento del autor")));
  document.documentElement.style.setProperty("--t-mas", JSON.stringify(T("Más detalle")));
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var el = function (tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  };
  var img = function (k) { return "img/" + k + ".jpg"; };
  var pie = function (k) { var f = AL.fig[k]; return f ? f.t + " (" + f.f + (f.s ? ". " + f.s : "") + ")" : ""; };
  var guarda = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var lee = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };

  /* ---------- Nivel de lectura ---------- */
  function nivel(n) {
    document.body.classList.toggle("esencial", n === "esencial");
    $$(".nivel button").forEach(function (b) { b.classList.toggle("on", b.dataset.nivel === n); });
    guarda("al-nivel", n);
    if (window._mapas) window._mapas.forEach(function (m) { setTimeout(function () { m.invalidateSize(); }, 200); });
  }
  $$(".nivel button").forEach(function (b) { b.addEventListener("click", function () { nivel(b.dataset.nivel); }); });
  $$("[data-ruta]").forEach(function (a) { a.addEventListener("click", function () { nivel(a.dataset.ruta); }); });
  nivel(lee("al-nivel") || "completo");

  /* ---------- Menú móvil y progreso ---------- */
  var nav = $("#nav"), mb = $("#menuBtn");
  mb.addEventListener("click", function () { var o = nav.classList.toggle("abierta"); mb.setAttribute("aria-expanded", o); });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("abierta"); mb.setAttribute("aria-expanded", false); }); });
  /* Progreso coordinado con las salas: la barra termina bajo el apartado en que se está leyendo */
  var prog = $("#progreso"), pBarra = $("#barra"), pMarcas = $("#progMarcas"), pActual = $("#menuActual");
  var pEnl = $$("#nav a"), pSalas = pEnl.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  var pActivo = -2, pTops = [], pFin = 0, hB = 64;
  function medir() {
    hB = pBarra.offsetHeight; pMarcas.dataset.w = "";
    document.documentElement.style.setProperty("--barra-h", hB + "px");
    pTops = pSalas.map(function (s) { return s.getBoundingClientRect().top + window.scrollY; });
    var de = document.documentElement;
    pFin = de.scrollHeight - de.clientHeight + hB;
    pintar();
  }
  function enLinea() { return getComputedStyle(nav).position !== "fixed"; }
  function pintar() {
    var y = window.scrollY + hB + 1, n = pSalas.length, i = -1;
    for (var k = 0; k < n; k++) if (y >= pTops[k]) i = k;
    var f;
    if (i < 0) f = Math.max(0, Math.min(1, (y - hB) / Math.max(1, pTops[0] - hB)));
    else {
      var fin_i = i < n - 1 ? Math.min(pTops[i + 1], pFin) : pFin;
      f = Math.max(0, Math.min(1, (y - pTops[i]) / Math.max(1, fin_i - pTops[i])));
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) { i = n - 1; f = 1; }
    }
    var W = pBarra.clientWidth, x;
    if (enLinea()) {
      var rb = pBarra.getBoundingClientRect();
      var ini = function (k) { var r = pEnl[k].getBoundingClientRect(); return r.left - rb.left; };
      var ancho = function (k) { return pEnl[k].getBoundingClientRect().width; };
      if (i < 0) x = f * ini(0);
      else x = i === n - 1 ? ini(i) + f * (W - ini(i)) : ini(i) + f * (ini(i + 1) - ini(i));
      if (pMarcas.dataset.modo !== "nav" || pMarcas.dataset.w != W) {
        pMarcas.dataset.modo = "nav"; pMarcas.dataset.w = W;
        pMarcas.innerHTML = pEnl.map(function (a, k) { return '<i style="left:' + ini(k).toFixed(1) + 'px"></i>'; }).join("");
      }
    } else {
      x = i < 0 ? 0 : (i + f) / n * W;
      if (pMarcas.dataset.modo !== "seg") {
        pMarcas.dataset.modo = "seg"; pMarcas.dataset.w = "";
        pMarcas.innerHTML = pEnl.map(function (a, k) { return k ? '<i style="left:' + (k / n * 100) + '%"></i>' : ""; }).join("");
      }
    }
    prog.style.width = Math.max(0, Math.min(W, x)).toFixed(1) + "px";
    if (i !== pActivo) {
      pActivo = i;
      pEnl.forEach(function (a, k) {
        a.classList.toggle("activa", k === i);
        a.classList.toggle("visitada", k < i);
        if (k === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
      pActual.innerHTML = i < 0 ? "" : pEnl[i].innerHTML;
      if (i >= 0 && enLinea()) {
        var a = pEnl[i], nv = nav;
        if (a.offsetLeft < nv.scrollLeft || a.offsetLeft + a.offsetWidth > nv.scrollLeft + nv.clientWidth)
          nv.scrollTo({ left: a.offsetLeft - nv.clientWidth / 3, behavior: "smooth" });
      }
    }
  }
  var pPend = false;
  window.addEventListener("scroll", function () {
    if (!pPend) { pPend = true; requestAnimationFrame(function () { pPend = false; pintar(); }); }
  }, { passive: true });
  nav.addEventListener("scroll", function () { pMarcas.dataset.w = ""; pintar(); }, { passive: true });
  window.addEventListener("resize", medir);
  window.addEventListener("load", medir);
  /* Si se entra con #sala, mantener el ancla mientras la página termina de montarse */
  var ancla = location.hash && document.getElementById(location.hash.slice(1)), anclaHasta = Date.now() + 4000;
  function soltar() { ancla = null; }
  ["wheel", "touchstart", "keydown"].forEach(function (ev) { window.addEventListener(ev, soltar, { passive: true }); });
  function reanclar() { if (ancla && Date.now() < anclaHasta) ancla.scrollIntoView(); }
  /* Enlaces internos: al acabar el desplazamiento, corregir si las imágenes han movido la sala */
  function ajustar(t, intentos) {
    var d = t.getBoundingClientRect().top - hB;
    if (Math.abs(d) > 4 && intentos > 0 && ancla === t) {
      window.scrollBy({ top: d, behavior: "instant" });
      setTimeout(function () { ajustar(t, intentos - 1); }, 500);
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    var t = document.getElementById(a.getAttribute("href").slice(1));
    if (!t) return;
    ancla = t; anclaHasta = 0;
    var t0 = Date.now(), hecho = false;
    var fin = function () {
      if (hecho) return;
      if (Date.now() - t0 < 350) { if ("onscrollend" in window) window.addEventListener("scrollend", fin, { once: true }); return; }
      hecho = true; ajustar(t, 3);
    };
    if ("onscrollend" in window) window.addEventListener("scrollend", fin, { once: true });
    setTimeout(fin, 1800);
  });
  if ("ResizeObserver" in window) new ResizeObserver(function () { reanclar(); medir(); }).observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
  medir();
  if ("IntersectionObserver" in window) {
    var io2 = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visto"); io2.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".sala-cab, .minuto, .comparador, .pendulo, .explora, .texto-antiguo, .conclusion, .relato").forEach(function (s) { s.classList.add("aparece"); io2.observe(s); });
  }

  /* ---------- Visor de imágenes ---------- */
  var visor = $("#visor"), vImg = $("#visorImg"), vPie = $("#visorPie"), ultimo;
  function abre(k, alt) {
    ultimo = document.activeElement;
    vImg.src = img(k); vImg.alt = alt || (AL.fig[k] ? AL.fig[k].t : "");
    vPie.textContent = pie(k);
    visor.hidden = false; $("#visorCerrar").focus();
  }
  function cierra() { visor.hidden = true; vImg.src = ""; if (ultimo) ultimo.focus(); }
  $("#visorCerrar").addEventListener("click", cierra);
  visor.addEventListener("click", function (e) { if (e.target === visor) cierra(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !visor.hidden) cierra(); });
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-fig]");
    if (t && t.tagName === "IMG") abre(t.dataset.fig, t.alt);
  });

  /* ---------- I. Mapa de la obra ---------- */
  var obra = $("#obra");
  AL.obra.forEach(function (v) {
    var c = el("article", { "class": "vol" });
    c.innerHTML = '<div class="vol-cab"><img src="' + img(v.img) + '" alt="' + T("Portada del") + ' ' + v.vol + '" loading="lazy" data-fig="' + v.img + '"><div><p class="v">' + v.vol + '</p><p class="t">' + v.tit + '</p><p class="n">' + v.pp + '</p></div></div>';
    var ul = el("ul");
    v.caps.forEach(function (k) {
      var li = el("li", { "class": "cap" });
      li.innerHTML = '<button type="button" aria-expanded="false"><span class="cn">' + k[0] + '</span><span>' + k[1] + '</span></button><div class="cd">' + k[2] + '</div>';
      li.querySelector("button").addEventListener("click", function () {
        var o = li.classList.toggle("abierto"); this.setAttribute("aria-expanded", o);
      });
      ul.appendChild(li);
    });
    c.appendChild(ul); obra.appendChild(c);
  });

  /* ---------- II. Comparador ---------- */
  (function () {
    var caja = $(".comp-caja"), antes = $(".comp-antes"), r = $(".comp-caja input");
    function ajusta() { antes.style.setProperty("--w", caja.clientWidth + "px"); }
    r.addEventListener("input", function () { antes.style.width = r.value + "%"; });
    window.addEventListener("resize", ajusta); ajusta();
  })();

  /* Panorama arrastrable */
  (function () {
    var p = $(".pano-caja"), x0, s0, dn = false;
    p.addEventListener("mousedown", function (e) { dn = true; x0 = e.pageX; s0 = p.scrollLeft; p.style.cursor = "grabbing"; });
    window.addEventListener("mouseup", function () { dn = false; p.style.cursor = ""; });
    p.addEventListener("mousemove", function (e) { if (dn) { e.preventDefault(); p.scrollLeft = s0 - (e.pageX - x0); } });
    p.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") p.scrollLeft += 80; if (e.key === "ArrowLeft") p.scrollLeft -= 80; });
  })();

  /* ---------- III. Nombres ---------- */
  var ng = $("#nombresGrid");
  AL.nombres.forEach(function (n) {
    var b = el("button", { "class": "tarjeta", type: "button", "aria-pressed": "false" });
    b.innerHTML = '<span class="cara frente"><span class="nn">' + n.n + '</span><span class="ns">' + n.src + '</span></span><span class="cara dorso"><b>' + n.n + '</b>' + n.txt + '</span>';
    b.addEventListener("click", function () { var g = b.classList.toggle("girada"); b.setAttribute("aria-pressed", g); });
    ng.appendChild(b);
  });

  /* ---------- IV. Péndulo ---------- */
  (function () {
    var P = AL.pendulo, W = 1000, L = 200, R = 30, rowH = 38, top = 46;
    var H = top + P.rows.length * rowH + 40;
    var cut = 1850, fr = .3, span = W - L - R;
    var x = function (y) { return y <= cut ? L + (y - P.from) / (cut - P.from) * span * fr : L + span * fr + (y - cut) / (P.to - cut) * span * (1 - fr); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + T("Esquema de las identidades atribuidas al Tossal de Manises entre 1500 y 2025") + '">';
    [1500, 1600, 1700, 1800, 1850, 1900, 1950, 2000].forEach(function (y) {
      s += '<line x1="' + x(y) + '" y1="' + (top - 8) + '" x2="' + x(y) + '" y2="' + (H - 30) + '" stroke="#1e2a32" stroke-opacity=".08"/>';
      s += '<text x="' + x(y) + '" y="' + (H - 12) + '" font-size="13" text-anchor="middle" fill="#4a5660">' + y + '</text>';
    });
    s += '<text x="' + (L + span * fr) + '" y="' + (H - 1) + '" font-size="10" text-anchor="middle" fill="#b5582f">' + T("escala ampliada desde 1850") + ' →</text>';
    P.marks.forEach(function (m, k) {
      var ly = k % 2 ? top - 4 : top - 20;
      s += '<line x1="' + x(m[0]) + '" y1="' + (ly + 4) + '" x2="' + x(m[0]) + '" y2="' + (H - 30) + '" stroke="#c9a45c" stroke-dasharray="3 4"/>';
      s += '<text x="' + x(m[0]) + '" y="' + ly + '" font-size="11.5" text-anchor="middle" fill="#b5582f">' + m[1] + '</text>';
    });
    P.rows.forEach(function (r, i) {
      var cy = top + i * rowH + rowH / 2;
      s += '<text x="' + (L - 12) + '" y="' + (cy + 5) + '" font-size="14" text-anchor="end" fill="#1e2a32">' + r.n + '</text>';
      s += '<line x1="' + L + '" y1="' + cy + '" x2="' + (W - R) + '" y2="' + cy + '" stroke="#1e2a32" stroke-opacity=".06" stroke-width="14" stroke-linecap="round"/>';
      r.spans.forEach(function (sp) {
        s += '<rect x="' + x(sp[0]) + '" y="' + (cy - 8) + '" width="' + Math.max(6, x(sp[1]) - x(sp[0])) + '" height="16" rx="8" fill="' + r.c + '"><title>' + r.n + ': ' + sp[0] + '–' + (sp[1] >= 2025 ? T("hoy") : sp[1]) + '</title></rect>';
      });
    });
    s += "</svg>";
    $("#pendulo").innerHTML = s;
  })();

  /* ---------- IV. Cronología ---------- */
  var eras = {}; AL.eras.forEach(function (e) { eras[e.id] = e; });
  var fe = $("#filtrosEra"), crono = $("#crono");
  var fb = el("button", { type: "button", "class": "on", "data-e": "todas" }, T("Todas las épocas"));
  fe.appendChild(fb);
  AL.eras.forEach(function (e) { fe.appendChild(el("button", { type: "button", "data-e": e.id }, '<i style="background:' + e.c + '"></i>' + e.n + ' · ' + e.r)); });
  AL.historia.forEach(function (h) {
    var e = eras[h.e];
    var li = el("li", { "class": "hito", "data-e": h.e, style: "--c:" + e.c });
    li.innerHTML = '<div class="hito-in' + (h.img ? "" : " sin-img") + '"><div><span class="y">' + h.y + '</span><span class="era">' + e.n + '</span><h4>' + h.t + '</h4><p>' + h.d + '</p></div>' +
      (h.img ? '<img src="' + img(h.img) + '" alt="' + AL.fig[h.img].t.replace(/"/g, "") + '" loading="lazy" data-fig="' + h.img + '">' : "") + '</div>';
    crono.appendChild(li);
  });
  fe.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    $$("button", fe).forEach(function (x) { x.classList.toggle("on", x === b); });
    $$(".hito", crono).forEach(function (h) { h.hidden = !(b.dataset.e === "todas" || h.dataset.e === b.dataset.e); });
  });

  /* ---------- V. Explora la ciudad ---------- */
  var lista = $("#exploraLista"), panel = $("#exploraPanel");
  function muestra(i) {
    var c = AL.ciudad[i];
    $$("button", lista).forEach(function (b, j) { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    panel.innerHTML = '<img src="' + img(c.img) + '" alt="' + AL.fig[c.img].t.replace(/"/g, "") + '" data-fig="' + c.img + '"><div><h4>' + c.n + '</h4><p class="k">' + c.k + '</p><p>' + c.d + '</p><p class="mas afondo">' + c.m + '</p></div>';
  }
  AL.ciudad.forEach(function (c, i) {
    var b = el("button", { type: "button", role: "tab", id: "tab-" + c.id }, c.n + "<small>" + c.k + "</small>");
    b.addEventListener("click", function () { muestra(i); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); var n = (i + 1) % AL.ciudad.length; muestra(n); lista.children[n].focus(); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); var p = (i - 1 + AL.ciudad.length) % AL.ciudad.length; muestra(p); lista.children[p].focus(); }
    });
    lista.appendChild(b);
  });
  muestra(0);

  var fases = $("#fases");
  AL.fases.forEach(function (f) {
    fases.appendChild(el("div", { "class": "fase" + (/^II\./.test(f.f) ? " punica" : "") }, "<b>" + f.f + "</b>" + f.d));
  });

  /* ---------- Sala VI: excavar la ciudad ---------- */
  (function () {
    var esc = function (t) { return String(t).replace(/"/g, ""); };
    // Muralla
    var ml = $("#murallaLista"), mp = $("#murallaPanel");
    function mur(i, foco) {
      var c = AL.muralla[i];
      $$("button", ml).forEach(function (b, j) { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
      mp.innerHTML = '<img src="' + img(c.img) + '" alt="' + esc(AL.fig[c.img].t) + '" data-fig="' + c.img + '"><div><h4>' + c.n + '</h4><p class="k">' + c.z + '</p><ul class="datos-lista">' +
        c.datos.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><p>' + c.d + '</p><p class="mas afondo">' + c.m + '</p></div>';
      if (foco) ml.children[i].focus();
    }
    AL.muralla.forEach(function (c, i) {
      var b = el("button", { type: "button", role: "tab" }, c.n + "<small>" + c.z + "</small>");
      b.addEventListener("click", function () { mur(i); });
      b.addEventListener("keydown", function (e) {
        var n = AL.muralla.length;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); mur((i + 1) % n, true); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); mur((i - 1 + n) % n, true); }
      });
      ml.appendChild(b);
    });
    mur(0);
    $("#murallaClaves").innerHTML = AL.murallaClaves.map(function (c) { return '<div class="clave-mur"><span>' + c.k + '</span>' + c.d + '</div>'; }).join("");

    // Barrios
    var caja = $("#planoCaja"), pp = $("#planoPanel");
    function barrio(i) {
      var b = AL.barrios[i];
      $$(".punto", caja).forEach(function (x, j) { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", j === i); });
      $$(".plano-ley button").forEach(function (x, j) { x.classList.toggle("on", j === i); });
      pp.innerHTML = '<img src="' + img(b.img) + '" alt="' + esc(AL.fig[b.img].t) + '" data-fig="' + b.img + '"><h4>' + b.n + '</h4><p>' + b.d + '</p><p class="mas afondo">' + b.m + '</p>';
    }
    AL.barrios.forEach(function (b, i) {
      var p = el("button", { type: "button", "class": "punto", style: "left:" + b.x + "%;top:" + b.y + "%", "aria-label": b.n, "aria-pressed": "false", title: b.n }, "<span>" + (i + 1) + "</span>" + (b.fuera ? '<em>' + b.fuera + '</em>' : ""));
      p.addEventListener("click", function () { barrio(i); });
      caja.appendChild(p);
    });
    var ley = el("div", { "class": "plano-ley" });
    AL.barrios.forEach(function (b, i) {
      var c = el("button", { type: "button" }, "<span>" + (i + 1) + "</span>" + b.n);
      c.addEventListener("click", function () { barrio(i); });
      ley.appendChild(c);
    });
    caja.parentNode.insertBefore(ley, caja.nextSibling);
    barrio(2);

    // Guerra
    $("#guerra").innerHTML = AL.guerra.map(function (g, i) { return '<div class="guerra-item"><span class="gn">' + (i + 1) + '</span><b>' + g.n + '</b><p>' + g.d + '</p></div>'; }).join("") +
      '<figure class="guerra-fig"><img src="img/plataforma-atarjea.jpg" alt="' + esc(AL.fig["plataforma-atarjea"].t) + '" loading="lazy" data-fig="plataforma-atarjea"><figcaption>' + T("Plataforma sobre el Patio de la Atarjea") + ' (Fig. VI.185).</figcaption></figure>';

    // Fuego
    $("#fuego").innerHTML = AL.fuego.map(function (f) { return '<article class="fuego-item"><img src="' + img(f.img) + '" alt="' + esc(AL.fig[f.img].t) + '" loading="lazy" data-fig="' + f.img + '"><div><b>' + f.n + '</b><p>' + f.d + '</p></div></article>'; }).join("");

    // Reloj cerámico
    var R = AL.reloj, rel = $("#reloj"), nota = $("#relojNota");
    var pos = function (y) { return (R.from - y) / (R.from - R.to) * 100; };
    var h = '<div class="reloj-eje">';
    [450, 400, 350, 300, 250, 200, 150].forEach(function (y) { h += '<span style="left:' + pos(y) + '%">' + y + '</span>'; });
    h += '</div><div class="reloj-cuerpo">';
    R.bandas.forEach(function (b, k) { h += '<div class="banda b' + k + '" style="left:' + pos(b[0]) + '%;width:' + (pos(b[1]) - pos(b[0])) + '%"><span>' + b[2] + '</span></div>'; });
    R.hitos.forEach(function (m, k) { h += '<div class="hito-r h' + k + '" style="left:' + pos(m[0]) + '%"><span>' + m[0] + '</span></div>'; });
    R.grupos.forEach(function (g, gi) {
      h += '<p class="reloj-g">' + T(g.g) + '</p>';
      g.items.forEach(function (it, ii) {
        h += '<div class="reloj-fila"><span class="reloj-n">' + it.n + '</span><div class="reloj-pista"><button type="button" class="barra-r g' + gi + '" data-g="' + gi + '" data-i="' + ii + '" style="left:' + pos(it.a) + '%;width:' + (pos(it.b) - pos(it.a)) + '%" aria-label="' + esc(it.n) + ': ' + it.a + '-' + it.b + ' ' + T("a. C.") + '"></button></div></div>';
      });
    });
    h += '</div><p class="reloj-ley"><span class="ley-b"></span>' + T("Vida de la ciudad según la cerámica: las tres últimas décadas del siglo III a. C.") + ' · <span class="ley-l"></span>' +
      R.hitos.map(function (m) { return m[0] + ': ' + m[1]; }).join(' · ') + '<br>' + T("Las barras muestran las fechas de fabricación aproximadas de cada producción, según la tesis y la bibliografía que cita. Años antes de Cristo.") + '</p>';
    rel.innerHTML = h;
    function verBarra(b) {
      var it = R.grupos[b.dataset.g].items[b.dataset.i];
      $$(".barra-r", rel).forEach(function (x) { x.classList.toggle("on", x === b); });
      nota.innerHTML = '<b>' + it.n + '</b> · ' + T("fabricada c.") + ' ' + it.a + '–' + it.b + ' ' + T("a. C.") + '<br>' + it.d;
    }
    $$(".barra-r", rel).forEach(function (b) { b.addEventListener("click", function () { verBarra(b); }); });
    verBarra($$(".barra-r", rel)[4]);
  })();

  /* ---------- VI. Diodoro ---------- */
  (function () {
    var D = AL.fuentes.diodoro, c = $("#diodoro");
    c.innerHTML = '<p class="ref">' + D.ref + '</p><p class="griego" lang="grc">' + D.gr + '</p><div class="frases"></div><div class="glosa" aria-live="polite">' + T("Pulsa las frases subrayadas.") + '</div><p class="trad">' + T("Traducción orientativa elaborada para esta web a partir del texto griego.") + '</p>';
    var fr = $(".frases", c), gl = $(".glosa", c);
    D.es.forEach(function (p) {
      var b = el("span", { "class": "frase" + (p[1] ? " nota" : "") }, p[0]);
      if (p[1]) {
        b.setAttribute("role", "button"); b.tabIndex = 0;
        var act = function () { $$(".frase", fr).forEach(function (x) { x.classList.toggle("on", x === b); }); gl.textContent = p[1]; };
        b.addEventListener("click", act);
        b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
      }
      fr.appendChild(b); fr.appendChild(document.createTextNode(" "));
    });
  })();

  /* Cadena de transmisión */
  var cad = $("#cadena");
  AL.cadena.forEach(function (k) {
    cad.appendChild(el("li", { "class": "eslabon" }, '<span class="y">' + k.y + '</span><b>' + k.n + '</b>' + k.d + (k.img ? '<img src="' + img(k.img) + '" alt="' + AL.fig[k.img].t.replace(/"/g, "") + '" loading="lazy" data-fig="' + k.img + '">' : "")));
  });

  /* ALTUM / ALBUM */
  (function () {
    var lat = $("#latin"), res = $("#altumRes");
    var txt = {
      altum: T("<b>Lo que dicen los manuscritos.</b> El Codex Puteanus, del siglo V, y todos los códices que derivan de él escriben <i>altum</i>, «alto». Ninguno de sus tres correctores lo cambió y no se documenta en esta tradición la confusión entre T y B.<br><br>Así leído, Castrum Altum es <b>otro lugar</b>, distinto de Ákra Leuké: una ciudadela elevada, con trigo almacenado, junto a la que murió Amílcar. Para el autor, es la misma que la <b>Hélike</b> de Diodoro."),
      album: T("<b>La corrección de Drakenborch (1740).</b> Como Diodoro habla de Ákra <i>Leuké</i> (blanca), el editor de Livio cambió <i>altum</i> por <i>album</i>. Antes lo habían propuesto el marqués de Mondéjar y Gregorio Mayans, sin publicarlo.<br><br>Consecuencia: Ákra Leuké y Castrum Album se convierten en <b>el mismo lugar</b>. Pero Livio sitúa Castrum junto al «Ebro» y Diodoro deja la ciudad lejos del lugar de la muerte de Amílcar. Durante siglos se buscó una coherencia imposible.")
    };
    function pon(l) {
      lat.innerHTML = 'Primo ad Castrum <mark class="l-' + l + '">' + (l === "altum" ? "Altum" : "Album") + '</mark> — locus est insignis caede magni Hamilcaris — castra Romani habuere. Arx erat munita et convexerant ante frumentum…<br><small style="font-family:var(--ff);font-size:.85rem;color:var(--tinta2)">' + T("Livio XXIV, 41, 3-4. «Primero, los romanos acamparon junto a Castrum {X}, lugar célebre por la muerte del gran Amílcar. Era una ciudadela fortificada y antes habían acumulado allí trigo».").replace("{X}", l === "altum" ? "Altum" : "Album") + '</small>';
      res.innerHTML = txt[l];
      $$(".altum-btns button").forEach(function (b) { b.classList.toggle("on", b.dataset.l === l); });
    }
    $$(".altum-btns button").forEach(function (b) { b.addEventListener("click", function () { pon(b.dataset.l); }); });
    pon("altum");
  })();

  /* ---------- Mapas ---------- */
  window._mapas = [];
  var hayLeaflet = typeof L !== "undefined";
  var rotulos = [
    [T("Mar Mediterráneo"), [37.2, 1.2], "mar"], [T("Océano Atlántico"), [36.4, -8.9], "mar"], [T("Mar de Alborán"), [36.05, -3.6], "mar"],
    [T("Júcar"), [39.25, -1.55], "rio"], [T("Segura"), [38.2, -1.45], "rio"], [T("Guadalquivir"), [37.75, -4.7], "rio"], [T("Ebro"), [41.5, 0.1], "rio"],
    [T("Tajo"), [39.85, -4.9], "rio"], [T("Guadiana"), [38.95, -6.6], "rio"],
    [T("Alicante"), [38.35, -0.48], "lugar"], [T("Valencia"), [39.47, -0.38], "lugar"], [T("Cartagena"), [37.6, -0.98], "lugar"],
    [T("Cádiz"), [36.53, -6.29], "lugar"], [T("Sevilla"), [37.39, -5.98], "lugar"], [T("Córdoba"), [37.88, -4.78], "lugar"],
    [T("Ibiza"), [38.98, 1.43], "lugar"], [T("Sagunto"), [39.68, -0.27], "lugar"]
  ];
  function base(id, c, z) {
    var m = L.map(id, { scrollWheelZoom: false, zoomControl: true, minZoom: 4, maxZoom: 10, maxBounds: [[29, -14], [47.5, 14]] }).setView(c, z);
    // Cartografía propia (Natural Earth): no depende de servicios externos
    m.createPane("base"); m.getPane("base").style.zIndex = 150;
    if (window.AL_BASE) {
      L.geoJSON(AL_BASE.tierra, { pane: "base", interactive: false, style: { color: "#a89c84", weight: 1, fillColor: "#f1ece0", fillOpacity: 1 } }).addTo(m);
      L.geoJSON(AL_BASE.rios, { pane: "base", interactive: false, style: { color: "#6f9fb6", weight: 1.3, opacity: .9 } }).addTo(m);
    }
    L.layerGroup(rotulos.map(function (r) {
      return L.marker(r[1], { pane: "base", interactive: false, keyboard: false,
        icon: L.divIcon({ className: "rotulo rotulo-" + r[2], html: "<span>" + r[0] + "</span>", iconSize: [0, 0] }) });
    })).addTo(m);
    m.attributionControl.addAttribution(T("Cartografía: Natural Earth (dominio público)"));
    window._mapas.push(m);
    return m;
  }
  var colores = { clave: "#b5582f", hip: "#1f5c7a", sitio: "#8a8a80" };
  if (hayLeaflet) {
    var mh = base("mapaHip", [38.0, -2.6], 6);
    AL.lugares.forEach(function (p) {
      L.circleMarker(p.ll, { radius: p.tipo === "clave" ? 9 : 7, color: "#fff", weight: 2, fillColor: colores[p.tipo], fillOpacity: .95 })
        .addTo(mh).bindPopup("<b>" + p.n + "</b><br>" + (p.ep ? '<span class="ep">' + p.ep + "</span><br>" : "") + p.d);
    });
    L.control.scale({ imperial: false }).addTo(mh);

    /* Relato */
    var mr = base("mapaRelato", AL.relato[0].c, AL.relato[0].z);
    var puntos = AL.relato.map(function (r) { return r.c; });
    L.polyline(puntos, { color: "#b5582f", weight: 2, dashArray: "6 8", opacity: .7 }).addTo(mr);
    var marcas = AL.relato.map(function (r, i) {
      return L.marker(r.c, { icon: L.divIcon({ className: "", html: '<div class="dot-relato"></div>', iconSize: [16, 16] }), title: r.t }).addTo(mr)
        .on("click", function () { paso(i); });
    });
    var idx = 0;
    function paso(i) {
      idx = Math.max(0, Math.min(AL.relato.length - 1, i));
      var r = AL.relato[idx];
      $("#relatoPaso").innerHTML = '<span class="y">' + r.y + '</span><h4>' + r.t + '</h4><p>' + r.d + '</p>';
      $("#relatoCont").textContent = (idx + 1) + " / " + AL.relato.length;
      $("#relatoAnt").disabled = idx === 0; $("#relatoSig").disabled = idx === AL.relato.length - 1;
      mr.flyTo(r.c, r.z, { duration: 1.1 });
      marcas.forEach(function (m, j) { var d = m.getElement() && m.getElement().firstChild; if (d) d.className = "dot-relato" + (j < idx ? " pasado" : ""); m.setOpacity(j <= idx ? 1 : .35); });
    }
    $("#relatoAnt").addEventListener("click", function () { paso(idx - 1); });
    $("#relatoSig").addEventListener("click", function () { paso(idx + 1); });
    paso(0);
  } else {
    $("#mapaHip").innerHTML = '<p style="padding:2rem">' + T("El mapa no ha podido cargarse.") + '</p>';
    $("#mapaRelato").innerHTML = '<p style="padding:2rem">' + T("El mapa no ha podido cargarse.") + '</p>';
  }

  /* ---------- VII. Akra ---------- */
  $$(".akra-btns button").forEach(function (b) {
    b.addEventListener("click", function () {
      var a = AL.akra[b.dataset.a];
      $$(".akra-btns button").forEach(function (x) { x.classList.toggle("on", x === b); });
      $("#akraRes").innerHTML = '<div class="bloque"><h4>' + a.t + '</h4><p>' + a.d + '</p></div><div class="bloque obj"><h4>' + (b.dataset.a === "cabo" ? T("Lo que se sigue") : T("Lo que objeta el autor")) + '</h4><p>' + (function (t) { t = t.replace(/^[^:]{3,30}: /, ""); return t.charAt(0).toUpperCase() + t.slice(1); })(a.obj) + '</p></div>';
    });
  });

  /* ---------- VIII. Balanza ---------- */
  (function () {
    var bl = $("#balanzaLista"), estado = {};
    AL.balanza.forEach(function (a) {
      estado[a.id] = { on: true, w: a.w };
      var d = el("div", { "class": "arg " + a.lado });
      d.innerHTML = '<input type="checkbox" checked aria-label="' + T("Tener en cuenta:") + ' ' + a.t + '"><p><b>' + (a.lado === "pro" ? T("A favor") + " · " : T("En contra") + " · ") + a.t + '</b><small>' + a.d + '</small></p><input type="range" min="1" max="3" value="' + a.w + '" aria-label="' + T("Peso del argumento") + '">';
      var ck = d.querySelector("input[type=checkbox]"), rg = d.querySelector("input[type=range]");
      ck.addEventListener("change", function () { estado[a.id].on = ck.checked; d.classList.toggle("off", !ck.checked); calc(); });
      rg.addEventListener("input", function () { estado[a.id].w = +rg.value; calc(); });
      bl.appendChild(d);
    });
    function calc() {
      var pro = 0, con = 0;
      AL.balanza.forEach(function (a) { var s = estado[a.id]; if (!s.on) return; if (a.lado === "pro") pro += s.w; else con += s.w; });
      var t = pro + con, v = t ? pro / t : .5;
      $("#aguja").style.transform = "rotate(" + ((v - .5) * 180) + "deg)";
      $("#arcoPro").setAttribute("stroke-dasharray", (v * 283) + " 400");
      var m = v >= .75 ? T("Para ti, el Tossal es con mucha probabilidad Ákra Leuké.") :
        v >= .58 ? T("Te inclinas, como el autor, por el Tossal: más razones aquí que en otro lugar, aunque sin certeza.") :
        v > .42 ? T("Para ti la cuestión queda en equilibrio: ni demostrada ni descartada.") :
        v > .25 ? T("Te inclinas a pensar que Ákra Leuké estuvo en otro lugar.") :
        T("Para ti, Ákra Leuké no estuvo en el Tossal.");
      $("#balanzaTxt").textContent = m;
    }
    calc();
  })();

  /* ---------- IX. Pestañas ---------- */
  $$("#pestanas button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#pestanas button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      $$(".pest").forEach(function (p) { p.hidden = p.id !== "p-" + b.dataset.p; });
    });
  });

  /* Cuestionario */
  (function () {
    var q = $("#quiz"), i = 0, ok = 0;
    function pinta() {
      if (i >= AL.quiz.length) {
        var n = ok / AL.quiz.length;
        q.innerHTML = '<p class="qn">' + T("Resultado") + '</p><p class="fin">' + ok + ' / ' + AL.quiz.length + '</p><p>' +
          (n >= .8 ? T("Excelente: podrías explicar la tesis en una visita guiada.") : n >= .5 ? T("Bien: tienes las claves. Vuelve a las salas de las preguntas que fallaste para afinar.") : T("Vuelve a recorrer las salas: el cuestionario te estará esperando.")) +
          '</p><button type="button" class="btn btn-peq" id="qOtra">' + T("Volver a empezar") + '</button>';
        $("#qOtra").addEventListener("click", function () { i = 0; ok = 0; pinta(); });
        return;
      }
      var p = AL.quiz[i];
      q.innerHTML = '<div class="barra-q"><span style="width:' + (i / AL.quiz.length * 100) + '%"></span></div><p class="qn">' + T("Pregunta {n} de {t}").replace("{n}", i + 1).replace("{t}", AL.quiz.length) + '</p><h4>' + p.q + '</h4><div class="ops"></div>';
      var ops = $(".ops", q);
      p.o.forEach(function (o, j) {
        var b = el("button", { type: "button" }, o);
        b.addEventListener("click", function () {
          $$("button", ops).forEach(function (x, k) { x.disabled = true; if (k === p.a) x.classList.add("ok"); });
          if (j === p.a) ok++; else b.classList.add("ko");
          var ex = el("div", { "class": "exp" }, (j === p.a ? "<b>" + T("¡Correcto!") + "</b> " : "<b>" + T("No exactamente.") + "</b> ") + p.e);
          var sg = el("button", { type: "button", "class": "btn btn-peq", style: "margin-top:1rem" }, i + 1 < AL.quiz.length ? T("Siguiente") : T("Ver resultado"));
          sg.addEventListener("click", function () { i++; pinta(); });
          q.appendChild(ex); q.appendChild(sg); sg.focus();
        });
        ops.appendChild(b);
      });
    }
    pinta();
  })();

  /* Personajes */
  var pers = $("#personas");
  AL.personas.forEach(function (p) {
    var ini = p.n.replace(/^(El|La|Conde de|Marqués de)\s+/, "").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2);
    pers.appendChild(el("article", { "class": "persona", "data-g": p.g }, '<div class="ini" aria-hidden="true">' + ini + '</div><h4>' + p.n + '</h4><p class="rol">' + p.r + '</p><p>' + p.d + '</p>'));
  });
  $("#filtrosPers").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $$("#filtrosPers button").forEach(function (x) { x.classList.toggle("on", x === b); });
    $$(".persona").forEach(function (p) { p.hidden = !(b.dataset.g === "todos" || p.dataset.g === b.dataset.g); });
  });

  /* Glosario */
  var gl = $("#glosario");
  AL.glosario.slice().sort(function (a, b) { return a[0].localeCompare(b[0], LANG); }).forEach(function (g) {
    var d = el("div", { "data-t": (g[0] + " " + g[1]).toLowerCase() }, "<dt>" + g[0] + "</dt><dd>" + g[1] + "</dd>");
    gl.appendChild(d);
  });
  var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
  $("#buscaGlos").addEventListener("input", function () {
    var v = norm(this.value.trim());
    $$("div", gl).forEach(function (d) { d.hidden = v && norm(d.dataset.t).indexOf(v) < 0; });
  });

  /* Galería */
  var gal = $("#galeria");
  Object.keys(AL.fig).forEach(function (k) {
    var f = AL.fig[k];
    gal.appendChild(el("figure", null, '<img src="' + img(k) + '" alt="' + f.t.replace(/"/g, "") + '" loading="lazy" data-fig="' + k + '"><figcaption>' + f.t + ' <span style="color:var(--terra)">' + f.f + '</span></figcaption>'));
  });

  /* Copiar referencia */
  $("#copiaCita").addEventListener("click", function () {
    var t = $("#cita").textContent, b = this;
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { b.textContent = T("Copiada"); setTimeout(function () { b.textContent = T("Copiar referencia"); }, 1800); });
  });
};
