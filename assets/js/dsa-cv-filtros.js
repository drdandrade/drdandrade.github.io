/* dsa-cv-filtros.js — Filtros por área del conocimiento para /cv/
 *
 * Pedido de Daniel (29 dic 2026): que quien visite su CV pueda ver solo lo
 * que ha hecho en un área (Medicina, Derecho, Tecnología e Ingeniería,
 * Educación y docencia, Investigación, Idiomas) o todo junto.
 *
 * Cómo funciona:
 * - La clasificación de cada entrada vive abajo (CLASIFICACION), hecha a
 *   mano a partir del contenido real de assets/json/resume.json. El CV en
 *   sí no se modifica: este script solo etiqueta en el navegador cada
 *   entrada renderizada con sus áreas (data-areas) y muestra/oculta.
 * - Las entradas se localizan por sección (título de la tarjeta) y por una
 *   clave de texto distintiva (organización, institución, nombre…), así el
 *   orden en que el tema renderiza cada sección no importa. Las
 *   publicaciones se localizan por posición dentro de su sección porque
 *   el tema no renderiza sus títulos, solo la sede; cuando la sede es
 *   distintiva se usa además como verificación.
 * - Si una entrada no se reconoce (p. ej. si el CV cambia), queda SIN
 *   etiqueta y se muestra con todos los filtros (fail-open): es preferible
 *   mostrar de más que ocultar información del CV por error.
 * - Las entradas sin área asignada (GGA Solutions, Scouts, Catedral de
 *   Puebla, Caballeros de Colón) solo aparecen con «Todo».
 * - Contact Information, Professional Summary y Languages: el resumen y el
 *   contacto nunca se filtran; los idiomas pertenecen al área «Idiomas».
 */
(function () {
  "use strict";

  var AREAS = [
    { id: "medicina", label: "Medicina" },
    { id: "derecho", label: "Derecho" },
    { id: "tecnologia", label: "Tecnología e Ingeniería" },
    { id: "educacion", label: "Educación y docencia" },
    { id: "investigacion", label: "Investigación" },
    { id: "idiomas", label: "Idiomas" },
  ];

  /* Claves normalizadas (minúsculas, sin acentos). El orden importa: se
   * aplica la primera clave que coincida dentro de la sección. */
  var CLAVES = {
    /* Experience = work + volunteer mezclados por el tema */
    experience: [
      { clave: "modelo de naciones unidas", areas: ["derecho"] }, // MUNB5M (antes que la clave del Bachillerato Internacional)
      { clave: "organizacion del bachillerato internacional", areas: ["educacion", "investigacion", "medicina"] },
      { clave: "omicademy", areas: ["educacion", "idiomas", "medicina", "derecho"] },
      { clave: "languageline", areas: ["medicina", "idiomas"] },
      { clave: "embs", areas: ["medicina", "tecnologia", "investigacion"] },
      { clave: "gga solutions", areas: [] },
      { clave: "duolingo", areas: ["idiomas", "educacion"] },
      { clave: "clases particulares", areas: ["educacion"] },
      { clave: "mexsabi", areas: ["medicina", "educacion", "investigacion"] },
      { clave: "dendritic", areas: ["medicina", "tecnologia", "investigacion"] },
      { clave: "nuclear and plasma", areas: ["tecnologia", "medicina", "investigacion"] },
      { clave: "senado de la republica", areas: ["medicina", "derecho"] },
      { clave: "clubes de ciencia", areas: ["investigacion", "educacion"] },
      { clave: "atencion prehospitalaria sos", areas: ["medicina"] },
      { clave: "asociacion de scouts", areas: [] },
      { clave: "catedral de puebla", areas: [] },
      { clave: "caballeros de colon", areas: [] },
      { clave: "vamos a la escuela", areas: ["educacion"] },
      { clave: "komencu", areas: ["educacion", "idiomas", "medicina"] },
    ],
    education: [
      { clave: "universidad de la salud", areas: ["medicina", "educacion"] }, // USEP (también instructor de Inmunología)
      { clave: "universidad nacional autonoma", areas: ["derecho"] }, // UNAM
      { clave: "university of the people", areas: ["tecnologia"] },
      { clave: "benemerita universidad autonoma de puebla", areas: ["medicina", "investigacion"] }, // BUAP, Ciencias Biomédicas
      { clave: "bachillerato internacional", areas: ["investigacion"] },
    ],
    /* Publications: por posición (el tema no renderiza los títulos).
     * `clave` verifica la sede cuando es distintiva. */
    publications: [
      { clave: "microbiologia", areas: ["medicina", "investigacion"] },
      { clave: "rehabilitacion", areas: ["medicina", "investigacion"] },
      { clave: "historia y filosofia de la medicina", areas: ["medicina", "investigacion"] },
      { clave: "calgary", areas: ["medicina", "idiomas", "investigacion"] }, // Blackbook, traducción al español
      { clave: null, areas: ["medicina", "tecnologia", "investigacion"] }, // LLM y trato deshumano
      { clave: null, areas: ["medicina", "tecnologia", "investigacion"] }, // Alfabetización tecnológica en salud
      { clave: null, areas: ["medicina", "tecnologia", "educacion", "investigacion"] }, // Programas híbridos medicina/ciencia/tecnología
    ],
    certificates: [
      { clave: "salud publica y clinica", areas: ["medicina"] },
      { clave: "habilidades clinicas", areas: ["medicina"] },
      { clave: "inteligencia artificial y tecnologia", areas: ["tecnologia"] },
      { clave: "interpretacion medica", areas: ["medicina", "idiomas"] },
      { clave: "ingenieria biomedica", areas: ["tecnologia", "medicina", "investigacion"] },
      { clave: "ciencias biomedicas y datos", areas: ["medicina", "tecnologia", "investigacion"] },
      { clave: "laboratorio clinico", areas: ["medicina"] },
      { clave: "soporte vital", areas: ["medicina"] },
      { clave: "docencia e idiomas", areas: ["educacion", "idiomas"] },
      { clave: "membresias ieee", areas: ["tecnologia", "medicina"] },
    ],
    skills: [
      { clave: "investigacion:", areas: ["investigacion", "medicina", "tecnologia"] },
      { clave: "membresias:", areas: ["medicina", "tecnologia", "educacion"] },
      { clave: "traduccion e interpretacion:", areas: ["idiomas", "medicina", "derecho"] },
      { clave: "comunicacion cientifica:", areas: ["medicina", "investigacion", "educacion"] },
      { clave: "programas y reconocimientos:", areas: ["investigacion", "medicina", "tecnologia"] },
    ],
  };

  var SECCIONES = {
    experience: { tipo: "lista" },
    education: { tipo: "lista" },
    publications: { tipo: "publicaciones" },
    certificates: { tipo: "lista" },
    skills: { tipo: "items", selector: ".skill-item" },
    languages: { tipo: "idiomas", selector: ".language-item" },
  };

  function normalizar(texto) {
    return (texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function seccionDe(titulo) {
    var t = normalizar(titulo);
    for (var id in SECCIONES) {
      if (t === id) return id;
    }
    return null;
  }

  function areasPorClave(seccion, texto) {
    var reglas = CLAVES[seccion] || [];
    for (var i = 0; i < reglas.length; i++) {
      if (reglas[i].clave && texto.indexOf(reglas[i].clave) !== -1) return reglas[i].areas;
    }
    return null;
  }

  function iniciar() {
    var tarjetas = Array.prototype.slice.call(document.querySelectorAll(".card.mt-3.p-3"));
    var entradas = []; // {el, tarjeta, areas|null}
    var conteo = {};
    AREAS.forEach(function (a) {
      conteo[a.id] = 0;
    });

    tarjetas.forEach(function (tarjeta) {
      var h3 = tarjeta.querySelector("h3.card-title");
      if (!h3) return;
      var seccion = seccionDe(h3.textContent);
      if (!seccion) return; // Contact Information / Professional Summary: nunca se filtran
      var cfg = SECCIONES[seccion];
      var items;
      if (cfg.tipo === "lista" || cfg.tipo === "publicaciones") {
        items = tarjeta.querySelectorAll("li.list-group-item");
      } else {
        items = tarjeta.querySelectorAll(cfg.selector);
      }
      Array.prototype.forEach.call(items, function (el, idx) {
        var areas = null;
        if (cfg.tipo === "idiomas") {
          areas = ["idiomas"];
        } else if (cfg.tipo === "publicaciones") {
          var regla = (CLAVES.publications || [])[idx];
          if (regla) {
            var texto = normalizar(el.textContent);
            if (!regla.clave || texto.indexOf(regla.clave) !== -1) areas = regla.areas;
          }
        } else {
          areas = areasPorClave(seccion, normalizar(el.textContent));
        }
        if (areas) {
          el.setAttribute("data-areas", areas.join(" "));
          areas.forEach(function (a) {
            conteo[a] = (conteo[a] || 0) + 1;
          });
        } else if (areas === null) {
          el.setAttribute("data-areas-desconocida", "1");
          if (window.console) console.warn("[cv-filtros] Entrada no reconocida en " + seccion + ":", el.textContent.slice(0, 80));
        }
        entradas.push({ el: el, tarjeta: tarjeta });
      });
    });

    if (!entradas.length) return;

    /* Barra de filtros: se inserta antes de la primera tarjeta del CV. */
    var barra = document.createElement("div");
    barra.className = "dsa-cv-filtros";
    barra.setAttribute("role", "group");
    barra.setAttribute("aria-label", "Filtrar el currículum por área del conocimiento");

    var etiqueta = document.createElement("span");
    etiqueta.className = "dsa-cv-filtros-label";
    etiqueta.textContent = "Ver solo:";
    barra.appendChild(etiqueta);

    function boton(id, texto) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dsa-cv-chip";
      b.setAttribute("data-filtro", id);
      b.setAttribute("aria-pressed", id === "todo" ? "true" : "false");
      if (id === "todo") b.classList.add("activo");
      b.textContent = texto;
      b.addEventListener("click", function () {
        aplicar(id);
      });
      barra.appendChild(b);
      return b;
    }

    boton("todo", "Todo (" + entradas.length + ")");
    AREAS.forEach(function (a) {
      boton(a.id, a.label + " (" + (conteo[a.id] || 0) + ")");
    });

    var nota = document.createElement("p");
    nota.className = "dsa-cv-filtros-nota";
    nota.setAttribute("hidden", "");
    barra.appendChild(nota);

    var primera = tarjetas[0];
    primera.parentNode.insertBefore(barra, primera);

    var SIN_AREA = 0;
    entradas.forEach(function (e) {
      if (e.el.getAttribute("data-areas") === "") SIN_AREA++;
    });

    function aplicar(filtro) {
      barra.querySelectorAll(".dsa-cv-chip").forEach(function (chip) {
        var activo = chip.getAttribute("data-filtro") === filtro;
        chip.classList.toggle("activo", activo);
        chip.setAttribute("aria-pressed", activo ? "true" : "false");
      });
      var visiblesPorTarjeta = new Map();
      entradas.forEach(function (e) {
        var areas = e.el.getAttribute("data-areas");
        var desconocida = e.el.hasAttribute("data-areas-desconocida");
        var visible = filtro === "todo" || desconocida || (areas !== null && areas !== "" && areas.split(" ").indexOf(filtro) !== -1);
        e.el.style.display = visible ? "" : "none";
        visiblesPorTarjeta.set(e.tarjeta, (visiblesPorTarjeta.get(e.tarjeta) || 0) + (visible ? 1 : 0));
      });
      /* Ocultar las tarjetas de sección que queden vacías. */
      visiblesPorTarjeta.forEach(function (n, tarjeta) {
        tarjeta.style.display = n === 0 ? "none" : "";
      });
      if (filtro !== "todo" && SIN_AREA > 0) {
        nota.textContent =
          "Nota: " + SIN_AREA + (SIN_AREA === 1 ? " entrada no pertenece" : " entradas no pertenecen") + " a un área en concreto y solo se muestran en «Todo».";
        nota.removeAttribute("hidden");
      } else {
        nota.setAttribute("hidden", "");
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
