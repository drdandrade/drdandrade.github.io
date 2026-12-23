/* ==========================================================================
   dsa-sidebar.js — Construye el menú lateral izquierdo en todas las páginas
   Daniel Sanchez Andrade · danielsanchezandrade.me
   ========================================================================== */
(function () {
  "use strict";

  var NAV = [
    { label: "inicio", url: "/" },
    { label: "blog", url: "/blog/" },
    {
      group: "my academy",
      children: [
        { label: "Omicademy — inicio", url: "/omicademy/inicio/" },
        { label: "Omicademy Connect — clases de inglés", url: "/omicademy/connect/" },
        { label: "Omicademy Research", url: "/omicademy/research/" },
        { label: "Omicademy Edu", url: "/omicademy/edu/" },
        { label: "OmicadeMIP", url: "/omicademy/omicademip/" },
        { label: "Omicademy STEM", url: "/omicademy/stem/" },
        { label: "Omicademy SocioLex", url: "/omicademy/sociolex/" },
        { label: "Omicademy Kids&Teens", url: "/omicademy/kids-teens/" },
        { label: "Campus Omicademy", url: "/omicademy/campus/" },
        { label: "temáticas de posgrado", url: "/omicademy/tematicas-posgrado/" },
      ],
    },
    { label: "projects", url: "/projects/" },
    { label: "repositories", url: "/repositories/" },
    { label: "news", url: "/news/" },
    {
      group: "académico",
      children: [
        { label: "publications", url: "/publications/" },
        { label: "teaching", url: "/teaching/" },
        { label: "people", url: "/people/" },
        { label: "CV", url: "/cv/" },
        { label: "medicine reading list", url: "/medicine-reading-list/" },
        { label: "law reading list", url: "/law-reading-list/" },
        { label: "Derecho SUAyED — Plan 2125", url: "/derecho-suayed/" },
      ],
    },
    {
      group: "recomendaciones",
      children: [
        { label: "recomendaciones", url: "/recomendaciones/" },
        { label: "material de estudio de medicina", url: "/recomendaciones/material-medicina/" },
        { label: "material de estudio de derecho", url: "/recomendaciones/material-derecho/" },
        { label: "los 14 sellos del cáncer", url: "/recomendaciones/hallmarks-del-cancer/" },
        { label: "Human Myeloid Cell Atlas", url: "/recomendaciones/human-myeloid-cell-atlas/" },
        { label: "Investigaciones Connectomics", url: "/recomendaciones/investigaciones-connectomics/" },
        { label: "Radiómica gratis", url: "/recomendaciones/radiomica-gratis/" },
        { label: "OCT desde cero — ruta", url: "/recomendaciones/oct-ruta-duolingo/" },
        { label: "OCT clínico — atlas y casos", url: "/recomendaciones/oct-atlas-casos/" },
        { label: "Derecho Sanitario y Médico", url: "/recomendaciones/derecho-sanitario-y-medico/" },
        { label: "CellGemma y CAR-T", url: "/recomendaciones/cellgemma-car-t/" },
        { label: "Escalera Terapéutica", url: "/recomendaciones/escalera-terapeutica/" },
        { label: "guías EUBL 2027", url: "/guias-eubl/" },
      ],
    },
    {
      group: "electricidad y electrónica",
      children: [
        { label: "portal — aprende electricidad y electrónica", url: "/electricidad-y-electronica/" },
        { label: "Parte 1 — Fundamentos", url: "/electricidad-y-electronica/parte-1-fundamentos/" },
        { label: "Parte 2 — El circuito eléctrico", url: "/electricidad-y-electronica/parte-2-el-circuito-electrico/" },
        { label: "Parte 3 — Corriente alterna", url: "/electricidad-y-electronica/parte-3-corriente-alterna/" },
        { label: "Parte 4 — Vectores y circuitos LCR", url: "/electricidad-y-electronica/parte-4-vectores-y-circuitos-lcr/" },
        { label: "Parte 5 — Equipo de prueba y medición", url: "/electricidad-y-electronica/parte-5-equipo-de-prueba-y-medicion/" },
        { label: "Parte 6 — Fuentes de energía", url: "/electricidad-y-electronica/parte-6-fuentes-de-energia/" },
        { label: "Parte 7 — Motores eléctricos", url: "/electricidad-y-electronica/parte-7-motores-electricos/" },
        { label: "Electrónica Parte 1 — Señales electrónicas", url: "/electricidad-y-electronica/electronica-parte-1-senales-electronicas/" },
        { label: "Electrónica Parte 2 — Circuitos electrónicos", url: "/electricidad-y-electronica/electronica-parte-2-circuitos-electronicos/" },
        { label: "Electrónica Parte 3 — Tubos electrónicos", url: "/electricidad-y-electronica/electronica-parte-3-tubos-electronicos/" },
        { label: "Electrónica Parte 4 — Dispositivos semiconductores", url: "/electricidad-y-electronica/electronica-parte-4-dispositivos-semiconductores/" },
        { label: "Electrónica Parte 5 — Fuentes y amplificadores", url: "/electricidad-y-electronica/electronica-parte-5-fuentes-y-amplificadores/" },
        { label: "Electrónica Parte 6 — Osciladores y moduladores", url: "/electricidad-y-electronica/electronica-parte-6-osciladores-y-moduladores/" },
        { label: "Electrónica Parte 7 — Circuitos auxiliares y antenas", url: "/electricidad-y-electronica/electronica-parte-7-circuitos-auxiliares-y-antenas/" },
      ],
    },
    {
      group: "más",
      children: [
        { label: "english", url: "/english/" },
        { label: "faqs", url: "/faqs/" },
        { label: "media", url: "/media/" },
        { label: "social", url: "/social/" },
        { label: "consultas", url: "/consultas/" },
        { label: "eventos", url: "/eventos/" },
        { label: "cursos", url: "/cursos/" },
        { label: "bookshelf", url: "/books/" },
      ],
    },
  ];

  function norm(p) {
    if (!p) return "/";
    if (p.length > 1 && p.charAt(p.length - 1) !== "/") p += "/";
    return p;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function build() {
    if (document.querySelector(".dsa-sb")) return;
    var path = norm(window.location.pathname);

    // Marca el documento como «con barra lateral»: la CSS solo desplaza el
    // contenido en escritorio cuando esta clase está presente.
    document.documentElement.classList.add("dsa-sb-on");

    // Restaura la preferencia de colapso en escritorio.
    var collapsed = false;
    try {
      collapsed = window.localStorage.getItem("dsa-sb-collapsed") === "1";
    } catch (e) {}
    if (collapsed) document.documentElement.classList.add("dsa-sb-collapsed");

    // Si la página no tiene barra superior, la lateral llega hasta arriba.
    if (!document.querySelector(".sitenav") && !document.querySelector("header .navbar")) {
      document.documentElement.classList.add("dsa-sb-fulltop");
    }

    var toggle = el("button", "dsa-sb-toggle");
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Mostrar u ocultar el menú lateral");
    toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    toggle.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';

    var overlay = el("div", "dsa-sb-overlay");

    var aside = el("aside", "dsa-sb");
    aside.setAttribute("aria-label", "Navegación principal del sitio");

    var head = el("div", "dsa-sb-head");
    var brand = el("a", "dsa-sb-brand");
    brand.href = "/";
    brand.innerHTML = "Daniel <strong>Sanchez Andrade</strong>";
    var close = el("button", "dsa-sb-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Cerrar menú");
    head.appendChild(brand);
    head.appendChild(close);
    aside.appendChild(head);

    var nav = el("nav", "dsa-sb-nav");
    NAV.forEach(function (item) {
      if (item.url) {
        var a = el("a", "dsa-sb-link", item.label);
        a.href = item.url;
        if (norm(item.url) === path) a.classList.add("dsa-sb-current");
        nav.appendChild(a);
        return;
      }
      var details = el("details", "dsa-sb-group");
      var summary = el("summary", null, item.group);
      details.appendChild(summary);
      var sub = el("div", "dsa-sb-sub");
      var anyCurrent = false;
      item.children.forEach(function (child) {
        var ca = el("a", "dsa-sb-link", child.label);
        ca.href = child.url;
        if (norm(child.url) === path) {
          ca.classList.add("dsa-sb-current");
          anyCurrent = true;
        }
        sub.appendChild(ca);
      });
      details.appendChild(sub);
      if (anyCurrent || window.innerWidth >= 992) details.open = true;
      nav.appendChild(details);
    });
    aside.appendChild(nav);

    var foot = el("div", "dsa-sb-foot");
    var themeBtn = el("button", "dsa-sb-theme", "Cambiar tema");
    themeBtn.type = "button";
    themeBtn.addEventListener("click", function () {
      var t = document.getElementById("light-toggle");
      if (t) {
        t.click();
        return;
      }
      // Páginas estáticas: alterna data-theme en <html> (la CSS lo respeta).
      var cur = document.documentElement.getAttribute("data-theme");
      if (!cur) {
        cur =
          window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      document.documentElement.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
    });
    var map = el("a", "dsa-sb-map", "Mapa del sitio");
    map.href = "/mapa-del-sitio/";
    foot.appendChild(themeBtn);
    foot.appendChild(map);
    // Texto legal del antiguo pie de página (copyright y créditos de
    // hospedaje), incorporado a la barra lateral.
    var legal = el("div", "dsa-sb-legal");
    legal.innerHTML =
      '© Copyright 2026 Daniel Sanchez Andrade. Powered by <a href="https://jekyllrb.com/" target="_blank" rel="external nofollow noopener">Jekyll</a> with <a href="https://github.com/alshedivat/al-folio" target="_blank" rel="external nofollow noopener">al-folio</a> theme. Hosted by <a href="https://pages.github.com/" target="_blank" rel="external nofollow noopener">GitHub Pages</a>. Photos from <a href="https://unsplash.com" target="_blank" rel="external nofollow noopener">Unsplash</a>.';
    foot.appendChild(legal);
    aside.appendChild(foot);

    function isDesktop() {
      return window.innerWidth >= 992;
    }
    function setCollapsed(v) {
      document.documentElement.classList.toggle("dsa-sb-collapsed", v);
      try {
        window.localStorage.setItem("dsa-sb-collapsed", v ? "1" : "0");
      } catch (e) {}
      toggle.setAttribute("aria-expanded", v ? "false" : "true");
    }
    function openSb() {
      aside.classList.add("dsa-sb-open");
      overlay.classList.add("dsa-sb-show");
      toggle.setAttribute("aria-expanded", "true");
    }
    function closeSb() {
      aside.classList.remove("dsa-sb-open");
      overlay.classList.remove("dsa-sb-show");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function () {
      if (isDesktop()) {
        setCollapsed(!document.documentElement.classList.contains("dsa-sb-collapsed"));
      } else if (aside.classList.contains("dsa-sb-open")) {
        closeSb();
      } else {
        openSb();
      }
    });
    close.addEventListener("click", function () {
      if (isDesktop()) setCollapsed(true);
      else closeSb();
    });
    overlay.addEventListener("click", closeSb);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (isDesktop()) setCollapsed(true);
      else closeSb();
    });

    document.body.appendChild(toggle);
    document.body.appendChild(overlay);
    document.body.appendChild(aside);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
