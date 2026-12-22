/* ==========================================================================
   dsa-graph.js — Grafo de nodos del sitio, estilo Obsidian Publish
   Nodos = páginas/secciones reales; aristas = enlaces reales entre ellas.
   Sin librerías externas: canvas 2D + simulación de fuerzas propia.
   Se activa en cualquier <canvas data-dsa-graph>.
   ========================================================================== */
(function () {
  "use strict";

  var GROUPS = {
    principal: { name: "principal", color: "#c026d3" },
    menu: { name: "menú", color: "#2563eb" },
    academy: { name: "my academy", color: "#7c3aed" },
    academico: { name: "académico", color: "#0e9594" },
    reco: { name: "recomendaciones", color: "#ea8600" },
    guias: { name: "guías y apps interactivas", color: "#e05260" },
    elec: { name: "electricidad y electrónica", color: "#4d7c0f" },
    mas: { name: "más", color: "#64748b" },
  };

  // [id, etiqueta, url, grupo]
  var NODES = [
    ["inicio", "Inicio", "/", "principal"],
    ["blog", "blog", "/blog/", "menu"],
    ["projects", "projects", "/projects/", "menu"],
    ["repositories", "repositories", "/repositories/", "menu"],
    ["news", "news", "/news/", "menu"],
    ["mapa", "mapa del sitio", "/mapa-del-sitio/", "menu"],

    ["omi-inicio", "Omicademy", "/omicademy/inicio/", "academy"],
    ["omi-connect", "Connect", "/omicademy/connect/", "academy"],
    ["omi-research", "Research", "/omicademy/research/", "academy"],
    ["omi-edu", "Edu", "/omicademy/edu/", "academy"],
    ["omi-mip", "OmicadeMIP", "/omicademy/omicademip/", "academy"],
    ["omi-stem", "STEM", "/omicademy/stem/", "academy"],
    ["omi-sociolex", "SocioLex", "/omicademy/sociolex/", "academy"],
    ["omi-kids", "Kids&Teens", "/omicademy/kids-teens/", "academy"],
    ["omi-campus", "Campus", "/omicademy/campus/", "academy"],
    ["omi-posgrado", "Posgrado", "/omicademy/tematicas-posgrado/", "academy"],

    ["publications", "publications", "/publications/", "academico"],
    ["teaching", "teaching", "/teaching/", "academico"],
    ["people", "people", "/people/", "academico"],
    ["cv", "CV", "/cv/", "academico"],
    ["med-list", "Medicine Reading List", "/medicine-reading-list/", "academico"],
    ["law-list", "Law Reading List", "/law-reading-list/", "academico"],

    ["recomendaciones", "recomendaciones", "/recomendaciones/", "reco"],
    ["mat-med", "Material de Medicina", "/recomendaciones/material-medicina/", "reco"],
    ["mat-der", "Material de Derecho", "/recomendaciones/material-derecho/", "reco"],
    ["hallmarks", "Los 14 sellos del cáncer", "/recomendaciones/hallmarks-del-cancer/", "reco"],
    ["myeloid", "Human Myeloid Cell Atlas", "/recomendaciones/human-myeloid-cell-atlas/", "reco"],
    ["connectomics", "Connectomics", "/recomendaciones/investigaciones-connectomics/", "reco"],
    ["radiomica", "Radiómica gratis", "/recomendaciones/radiomica-gratis/", "reco"],
    ["oct-ruta", "OCT desde cero", "/recomendaciones/oct-ruta-duolingo/", "reco"],
    ["oct-atlas", "OCT clínico", "/recomendaciones/oct-atlas-casos/", "reco"],
    ["der-sanitario", "Derecho Sanitario", "/recomendaciones/derecho-sanitario-y-medico/", "reco"],
    ["cellgemma", "CellGemma y CAR-T", "/recomendaciones/cellgemma-car-t/", "reco"],
    ["escalera", "Escalera Terapéutica", "/recomendaciones/escalera-terapeutica/", "reco"],

    ["eubl", "Guías EUBL 2027", "/guias-eubl/", "guias"],
    ["eubl-basica", "Guía básica de bioinformática", "/guias-eubl/guia-basica-bioinformatica/", "guias"],
    ["eubl-practice", "Practice Pack EUBL", "/guias-eubl/practice-pack-juego/", "guias"],
    ["inmuno-anticuerpo", "Construye tu anticuerpo", "/inmuno-interactiva/construye-tu-anticuerpo/", "guias"],
    ["inmuno-hiper", "Hipersensibilidades I–IV", "/inmuno-interactiva/hipersensibilidades-i-iv-el-reloj-del-mecanismo/", "guias"],
    ["inmuno-complemento", "Complemento interactivo", "/inmuno-interactiva/complemento-la-cascada-interactiva/", "guias"],
    ["inmuno-vacunas", "Vacunas e inmunidad", "/inmuno-interactiva/vacunas-e-inmunidad-de-rebano/", "guias"],

    ["elec", "Electricidad y Electrónica", "/electricidad-y-electronica/", "elec"],
    ["elec-1", "P1 · Fundamentos", "/electricidad-y-electronica/parte-1-fundamentos/", "elec"],
    ["elec-2", "P2 · El circuito eléctrico", "/electricidad-y-electronica/parte-2-el-circuito-electrico/", "elec"],
    ["elec-3", "P3 · Corriente alterna", "/electricidad-y-electronica/parte-3-corriente-alterna/", "elec"],
    ["elec-4", "P4 · Vectores y LCR", "/electricidad-y-electronica/parte-4-vectores-y-circuitos-lcr/", "elec"],
    ["elec-5", "P5 · Equipo de prueba", "/electricidad-y-electronica/parte-5-equipo-de-prueba-y-medicion/", "elec"],
    ["elec-6", "P6 · Fuentes de energía", "/electricidad-y-electronica/parte-6-fuentes-de-energia/", "elec"],
    ["elec-7", "P7 · Motores eléctricos", "/electricidad-y-electronica/parte-7-motores-electricos/", "elec"],

    ["english", "english", "/english/", "mas"],
    ["faqs", "faqs", "/faqs/", "mas"],
    ["media", "media", "/media/", "mas"],
    ["social", "social", "/social/", "mas"],
    ["consultas", "consultas", "/consultas/", "mas"],
    ["eventos", "eventos", "/eventos/", "mas"],
    ["cursos", "cursos", "/cursos/", "mas"],
    ["books", "bookshelf", "/books/", "mas"],
  ];

  // Aristas = enlaces reales (menú global, menús desplegables y enlaces de contenido)
  var EDGES = [
    ["inicio", "blog"], ["inicio", "projects"], ["inicio", "repositories"], ["inicio", "news"],
    ["inicio", "omi-inicio"], ["inicio", "publications"], ["inicio", "teaching"], ["inicio", "people"],
    ["inicio", "cv"], ["inicio", "recomendaciones"], ["inicio", "english"], ["inicio", "faqs"],
    ["inicio", "media"], ["inicio", "social"], ["inicio", "consultas"], ["inicio", "eventos"],
    ["inicio", "cursos"], ["inicio", "books"], ["inicio", "mapa"],
    ["omi-inicio", "omi-connect"], ["omi-inicio", "omi-research"], ["omi-inicio", "omi-edu"],
    ["omi-inicio", "omi-mip"], ["omi-inicio", "omi-stem"], ["omi-inicio", "omi-sociolex"],
    ["omi-inicio", "omi-kids"], ["omi-inicio", "omi-campus"], ["omi-edu", "omi-posgrado"],
    ["cv", "med-list"], ["cv", "law-list"],
    ["teaching", "inmuno-anticuerpo"], ["teaching", "inmuno-hiper"],
    ["teaching", "inmuno-complemento"], ["teaching", "inmuno-vacunas"],
    ["recomendaciones", "mat-med"], ["recomendaciones", "mat-der"], ["recomendaciones", "hallmarks"],
    ["recomendaciones", "myeloid"], ["recomendaciones", "connectomics"], ["recomendaciones", "radiomica"],
    ["recomendaciones", "oct-ruta"], ["recomendaciones", "oct-atlas"], ["recomendaciones", "der-sanitario"],
    ["recomendaciones", "cellgemma"], ["recomendaciones", "escalera"],
    ["eubl", "eubl-basica"], ["eubl", "eubl-practice"],
    ["mat-med", "eubl"],
    ["inicio", "elec"],
    ["elec", "elec-1"], ["elec", "elec-2"], ["elec", "elec-3"], ["elec", "elec-4"],
    ["elec", "elec-5"], ["elec", "elec-6"], ["elec", "elec-7"],
  ];

  function init(canvas) {
    var ctx = canvas.getContext("2d");
    var nodes = NODES.map(function (n, i) {
      var ang = (i / NODES.length) * Math.PI * 2;
      return {
        id: n[0], label: n[1], url: n[2], group: n[3],
        x: Math.cos(ang) * 160, y: Math.sin(ang) * 160,
        vx: 0, vy: 0, deg: 0, r: 6,
      };
    });
    var byId = {};
    nodes.forEach(function (n) { byId[n.id] = n; });
    var edges = EDGES.filter(function (e) { return byId[e[0]] && byId[e[1]]; }).map(function (e) {
      byId[e[0]].deg++; byId[e[1]].deg++;
      return [byId[e[0]], byId[e[1]]];
    });
    nodes.forEach(function (n) { n.r = 5 + Math.min(9, n.deg * 0.85); });

    var W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
    var scale = 1, ox = 0, oy = 0;
    var hover = null, drag = null, pan = null, downAt = null;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var running = true, visible = true;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    resize();
    window.addEventListener("resize", resize);

    function colors() {
      var host = canvas.closest(".dsa-graph-section") || document.documentElement;
      var cs = getComputedStyle(host);
      return {
        line: cs.getPropertyValue("--dsa-graph-line").trim() || "rgba(128,128,128,.3)",
        label: cs.getPropertyValue("--dsa-graph-label").trim() || "#888",
      };
    }

    function step() {
      var i, j, a, b, dx, dy, d2, f;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          dx = a.x - b.x; dy = a.y - b.y;
          d2 = dx * dx + dy * dy || 1;
          f = 2600 / d2;
          var d = Math.sqrt(d2);
          dx /= d; dy /= d;
          a.vx += dx * f; a.vy += dy * f;
          b.vx -= dx * f; b.vy -= dy * f;
        }
      }
      edges.forEach(function (e) {
        a = e[0]; b = e[1];
        dx = b.x - a.x; dy = b.y - a.y;
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        f = (d - 95) * 0.012;
        dx /= d; dy /= d;
        a.vx += dx * f * d * 0.06; a.vy += dy * f * d * 0.06;
        b.vx -= dx * f * d * 0.06; b.vy -= dy * f * d * 0.06;
      });
      nodes.forEach(function (n) {
        if (n === drag) return;
        n.vx += -n.x * 0.004; n.vy += -n.y * 0.004;
        n.vx *= 0.86; n.vy *= 0.86;
        n.x += n.vx; n.y += n.vy;
      });
    }

    function draw() {
      var c = colors();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(W / 2 + ox, H / 2 + oy);
      ctx.scale(scale, scale);
      ctx.lineWidth = 1 / scale;
      ctx.strokeStyle = c.line;
      ctx.beginPath();
      edges.forEach(function (e) {
        ctx.moveTo(e[0].x, e[0].y);
        ctx.lineTo(e[1].x, e[1].y);
      });
      ctx.stroke();
      nodes.forEach(function (n) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * (n === hover ? 1.35 : 1), 0, Math.PI * 2);
        ctx.fillStyle = GROUPS[n.group].color;
        ctx.fill();
        if (n === hover) {
          ctx.lineWidth = 2 / scale;
          ctx.strokeStyle = c.label;
          ctx.stroke();
        }
      });
      ctx.fillStyle = c.label;
      ctx.font = "11px Roboto, Helvetica, Arial, sans-serif";
      ctx.textAlign = "center";
      nodes.forEach(function (n) {
        if (n.deg >= 3 || n === hover) {
          ctx.fillText(n.label, n.x, n.y + n.r + 13);
        }
      });
      if (hover) {
        ctx.font = "bold 12px Roboto, Helvetica, Arial, sans-serif";
        ctx.fillText(hover.label, hover.x, hover.y + hover.r + 14);
      }
      ctx.restore();
    }

    function loop() {
      if (running && visible) {
        step();
        draw();
      }
      if (!reduced) requestAnimationFrame(loop);
    }

    if (reduced) {
      for (var k = 0; k < 240; k++) step();
      draw();
      window.addEventListener("resize", draw);
    } else {
      requestAnimationFrame(loop);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
    }
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
    });

    function toWorld(ev) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: (ev.clientX - rect.left - W / 2 - ox) / scale,
        y: (ev.clientY - rect.top - H / 2 - oy) / scale,
        px: ev.clientX - rect.left,
        py: ev.clientY - rect.top,
      };
    }

    function pick(w) {
      var best = null, bd = 1e9;
      nodes.forEach(function (n) {
        var dx = n.x - w.x, dy = n.y - w.y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = n; }
      });
      return bd <= Math.pow(best.r + 7, 2) ? best : null;
    }

    canvas.addEventListener("pointerdown", function (ev) {
      var w = toWorld(ev);
      downAt = { x: ev.clientX, y: ev.clientY };
      var n = pick(w);
      if (n) {
        drag = n;
        drag.vx = 0; drag.vy = 0;
      } else {
        pan = { x: w.px - ox, y: w.py - oy };
      }
      canvas.setPointerCapture(ev.pointerId);
    });

    canvas.addEventListener("pointermove", function (ev) {
      var w = toWorld(ev);
      if (drag) {
        drag.x = w.x; drag.y = w.y;
        if (reduced) draw();
        return;
      }
      if (pan) {
        ox = w.px - pan.x; oy = w.py - pan.y;
        if (reduced) draw();
        return;
      }
      hover = pick(w);
      canvas.style.cursor = hover ? "pointer" : "grab";
      if (reduced) draw();
    });

    canvas.addEventListener("pointerup", function (ev) {
      var moved = downAt ? Math.hypot(ev.clientX - downAt.x, ev.clientY - downAt.y) : 99;
      if (drag && moved < 6) {
        window.location.href = drag.url;
      }
      drag = null; pan = null; downAt = null;
    });

    canvas.addEventListener("pointerleave", function () {
      hover = null;
      if (reduced) draw();
    });

    canvas.addEventListener("wheel", function (ev) {
      ev.preventDefault();
      var f = ev.deltaY < 0 ? 1.1 : 0.9;
      scale = Math.min(2.4, Math.max(0.45, scale * f));
      if (reduced) draw();
    }, { passive: false });

    // Leyenda
    var box = canvas.closest(".dsa-graph-box");
    var section = box ? box.parentElement : null;
    if (section && !section.querySelector(".dsa-graph-legend")) {
      var legend = document.createElement("div");
      legend.className = "dsa-graph-legend";
      Object.keys(GROUPS).forEach(function (k) {
        var s = document.createElement("span");
        var dot = document.createElement("i");
        dot.className = "dsa-graph-dot";
        dot.style.background = GROUPS[k].color;
        s.appendChild(dot);
        s.appendChild(document.createTextNode(GROUPS[k].name));
        legend.appendChild(s);
      });
      box.parentNode.insertBefore(legend, box.nextSibling);
    }
  }

  function boot() {
    document.querySelectorAll("canvas[data-dsa-graph]").forEach(init);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
