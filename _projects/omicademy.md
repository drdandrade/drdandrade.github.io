---
layout: page
title: Omicademy
description: Academia de entrenamiento profesional de inglés y de asignaturas de salud y derecho, fundada y dirigida por Daniel Sanchez Andrade. Esta es su sede temporal en la web personal de Daniel; a mediano plazo Omicademy tendrá su propio dominio.
importance: 1
category: work
---

<style>
  .om-hero {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
    padding: 2rem 1.5rem;
    margin-bottom: 1.5rem;
    color: #fff;
    background: linear-gradient(120deg, #0b3c5d, #14666b, #7a2e7f, #0b3c5d);
    background-size: 300% 300%;
    animation: om-gradiente 14s ease infinite;
  }
  @keyframes om-gradiente {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  .om-hero h2 { color: #fff; margin-top: 0; }
  .om-hero p { color: rgba(255, 255, 255, 0.92); }
  .om-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; }
  .om-chip {
    background: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 999px;
    padding: 0.25rem 0.8rem;
    font-size: 0.85rem;
    animation: om-flotar 5s ease-in-out infinite;
  }
  .om-chip:nth-child(2) { animation-delay: 0.6s; }
  .om-chip:nth-child(3) { animation-delay: 1.2s; }
  .om-chip:nth-child(4) { animation-delay: 1.8s; }
  @keyframes om-flotar {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
  .om-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin: 1rem 0 1.5rem 0; }
  .om-card {
    border: 1px solid var(--global-divider-color, #ddd);
    border-radius: 12px;
    padding: 1.1rem 1.2rem;
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.7s ease, transform 0.7s ease, box-shadow 0.25s ease;
  }
  .om-card.om-visible { opacity: 1; transform: translateY(0); }
  .om-card:hover { transform: translateY(-4px); box-shadow: 0 10px 24px rgba(0, 0, 0, 0.14); }
  .om-card h3 { margin-top: 0; }
  .om-nivel { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.06em; opacity: 0.75; }
  .om-socio-demo { border: 1px dashed var(--global-divider-color, #bbb); border-radius: 12px; padding: 1rem 1.2rem; margin: 1rem 0 1.5rem 0; text-align: center; }
  .om-socio-grande { font-size: 2rem; font-weight: 700; margin: 0.6rem 0; }
  .om-socio-demo button { margin: 0 0.25rem; }
  @media (prefers-reduced-motion: reduce) {
    .om-hero, .om-chip { animation: none; }
    .om-card { opacity: 1; transform: none; transition: none; }
  }
</style>

<div class="om-hero">
  <h2>Omicademy</h2>
  <p>Academia de entrenamiento profesional de <strong>inglés</strong> y de asignaturas de <strong>salud</strong> y <strong>derecho</strong> para colegas que lo requieran, además de cursos de alto rendimiento y material educativo. Fundada y dirigida por Daniel Sanchez Andrade, fundador, director general e instructor principal desde 2024, con un equipo multidisciplinario enfocado en bioingeniería, medicina y ciencia, divulgación científica e investigación independiente, y el objetivo de promover el talento científico-tecnológico joven en México.</p>
  <div class="om-chips">
    <span class="om-chip">Nivel superior</span>
    <span class="om-chip">Nivel medio superior</span>
    <span class="om-chip">Nivel básico</span>
    <span class="om-chip">Idiomas y formación docente</span>
  </div>
</div>

<p><em>Nota: esta sección es la sede temporal de Omicademy dentro de la página personal de Daniel. A mediano plazo, Omicademy se trasladará a su propio dominio web.</em></p>

<p style="margin: 1rem 0;">
  <a href="/omicademy/tematicas-posgrado/" class="btn btn-primary" role="button">Ver las temáticas de posgrado de Omicademy Edu →</a>
</p>

## Nivel superior

<div class="om-grid">
  <div class="om-card">
    <p class="om-nivel">Nivel superior · Investigación</p>
    <h3>Omicademy Research</h3>
    <p>Programas de formación en investigación. Cada programa cuenta con un curso al final del cual las y los estudiantes realizan un <strong>proyecto final</strong>, en el que eligen trabajar en <strong>bibliometría</strong> o en <strong>tecnovigilancia</strong>.</p>
  </div>
  <div class="om-card">
    <p class="om-nivel">Nivel superior · Internado</p>
    <h3>OmicadeMIP</h3>
    <p>Curso de preparación de <strong>dos meses</strong> para estudiantes que van a ingresar como <strong>Médicos Internos de Pregrado</strong> — de ahí sus siglas: <strong>MIP</strong>.</p>
  </div>
  <div class="om-card">
    <p class="om-nivel">Nivel superior · Educación continua</p>
    <h3>Omicademy Edu</h3>
    <p>Academia de educación continua con cursos en temáticas selectas de nivel <strong>posgrado</strong> y de nivel <strong>pregrado</strong> para Derecho y para Medicina: ciencias básicas, ciencias clínicas y materias interdisciplinarias entre medicina y derecho.</p>
    <p>Meta a futuro: que Omicademy Edu obtenga una <strong>primera certificación de la Red CONOCER</strong> de la Secretaría de Educación Pública, para que las y los estudiantes obtengan sus certificados y puedan agregarlos a su currículum y a su constancia de registro profesional.</p>
    <p>Dentro de sus temáticas selectas de nivel posgrado se incorporará <strong>Roadmap to ENARM</strong>, el curso para aspirantes a especialidad médica que presentan el ENARM (Examen Nacional para Aspirantes a Residencias Médicas).</p>
    <p>El catálogo completo de temáticas de posgrado está en su propia subpágina, para no saturar esta: <a href="/omicademy/tematicas-posgrado/"><strong>Temáticas selectas de posgrado →</strong></a></p>
  </div>
</div>

## Qué incluye cada paquete

<div class="om-grid">
  <div class="om-card">
    <p class="om-nivel">Posgrado · ENARM</p>
    <h3>Roadmap to ENARM</h3>
    <ul>
      <li>Videoclases y calendario de estudio.</li>
      <li>Flashcards digitales en formato Anki (y, si el estudiante lo desea, impresas sin costo adicional).</li>
      <li><strong>Todas las Guías de Práctica Clínica (GPC) mexicanas impresas</strong>, enviadas a su casa.</li>
      <li><strong>Las GPC internacionales del último año impresas</strong>, enviadas a su casa, por especialidad de referencia (las importantes).</li>
      <li>Libro de mapas conceptuales (<em>workbook</em>) de los temas del ENARM, esencialmente de todas las GPC.</li>
      <li>Manual de creación de mapas conceptuales, en videotutorial y en formato escrito sencillo, para usar CmapTools por su cuenta.</li>
    </ul>
  </div>
  <div class="om-card">
    <p class="om-nivel">Admisión · Medio superior y superior</p>
    <h3>Paquetes de admisión (EXANI-II)</h3>
    <ul>
      <li>Videoclases.</li>
      <li><em>Workbook</em> de mapas conceptuales.</li>
      <li>Manual de creación de mapas conceptuales.</li>
      <li>Flashcards digitales, únicamente en formato Anki.</li>
    </ul>
    <p>Además, los cursos de admisión se apoyan en sesiones en vivo, PowerPoints, OmiNotes interactivas, exámenes de revisión en Kahoot y asignaciones extra en Khan Academy.</p>
  </div>
</div>

<details>
  <summary><strong>Materias selectas de pregrado en Medicina — Omicademy Edu (33)</strong></summary>
  <p><strong>Ciencias básicas:</strong> Biología celular · Inmunología y microbiología · Bioquímica · Histología · Genética · Fisiología · Farmacología · Anatomía patológica.</p>
  <p><strong>Materias clínicas:</strong> Infectología · Ginecología y obstetricia · Traumatología y ortopedia · Pediatría · Medicina familiar · Geriatría · Urología · Anestesiología · Cardiología · Neumología · Psiquiatría · Neurología · Otorrinolaringología · Endocrinología · Medicina legal · Medicina forense · Nefrología · Hematología · Medicina de urgencia · Cirugía · Gastroenterología · Dermatología · Oftalmología · Oncología · Reumatología.</p>
</details>

## Nivel medio superior

<div class="om-grid">
  <div class="om-card">
    <p class="om-nivel">Medio superior · Admisión</p>
    <h3>Omicademy STEM+</h3>
    <p>Preparación preuniversitaria para estudiantes que buscan ingresar a <strong>ciencias de la salud</strong> y a carreras de <strong>ciencia y tecnología</strong>. STEM son las siglas de <em>Science, Technology, Engineering and Medicine</em>; el «+» es una cruz de salud y, en su logotipo, la T se sustituye por un estetoscopio: S🩺EM+.</p>
  </div>
  <div class="om-card">
    <p class="om-nivel">Medio superior · Admisión</p>
    <h3>Omicademy SocioLex</h3>
    <p>Curso de preparación preuniversitaria para aspirantes a licenciaturas en <strong>ciencias sociales y derecho</strong>.</p>
  </div>
</div>

<div class="om-socio-demo">
  <p><strong>Identidad visual en exploración — SocioLex:</strong> estamos probando cómo se ve «Socio» como superíndice antes de «Lex», o «Lex» como subíndice de «Socio». Pruébalo aquí:</p>
  <p class="om-socio-grande" id="om-socio-texto"><sup>Socio</sup>Lex</p>
  <button type="button" id="om-socio-sup">Socio como superíndice</button>
  <button type="button" id="om-socio-sub">Lex como subíndice</button>
</div>

## Nivel básico

<div class="om-grid">
  <div class="om-card">
    <p class="om-nivel">Nivel básico · Niños y adolescentes</p>
    <h3>Omicademy Kids&amp;Teens</h3>
    <p>División para la educación básica: <strong>cursos de verano en ciencia y tecnología</strong> y <strong>cursos de regularización por edades</strong> para niñas, niños y adolescentes.</p>
  </div>
</div>

## Idiomas

<div class="om-grid">
  <div class="om-card">
    <p class="om-nivel">División de idiomas</p>
    <h3>Omicademy Connect</h3>
    <p>La división de idiomas de Omicademy. Estos son los cursos de inglés que ofrece, por área (17 en total):</p>
    <p><strong>Medical English (10):</strong></p>
    <ul>
      <li>Clinical Medicine (Clark &amp; Clinical Diagnosis and Treatment)</li>
      <li>Medical Terminology</li>
      <li>Physical Examination</li>
      <li>English for Scientists in Biology</li>
      <li>Symptoms and Diagnosis (LANGE)</li>
      <li>Medical Interview and Consecutive Interpretation</li>
      <li>Basic Science Methods for Clinical Researchers</li>
      <li>English for Urgent Care and Emergency Medicine</li>
      <li>Pharmacology and Good Prescription</li>
      <li>Labs and Procedures</li>
    </ul>
    <p><strong>Legal English (5):</strong></p>
    <ul>
      <li>Health Law</li>
      <li>Crimes and Criminal Law</li>
      <li>Intellectual Property</li>
      <li>Common Law and Civil Law</li>
      <li>Introduction to Trials</li>
    </ul>
    <p><strong>General English (2):</strong></p>
    <ul>
      <li>Inglés Intensivo</li>
      <li>Material de Duolingo</li>
    </ul>
  </div>
</div>

<details>
  <summary><strong>Catálogo en preparación — cursos de salud (en español)</strong></summary>
  <p>Carpetas de cursos ya preparadas en el archivo de Omicademy, que alimentarán la oferta de salud y de derecho:</p>
  <p>Anestesiología · Anatomía clínica · Bioquímica clínica · Cardiología · Cirugía (principios) · Cuidados críticos · Endocrinología · Farmacología en nutrición · Farmacología en fisioterapia · Farmacología en medicina de emergencias · Fisiología · Gastroenterología · Genética clínica · Genómica clínica · Hematología · Histología · Historia de la enfermedad · Medicina de emergencias · Medicina forense · Medicina legal · Medicina nuclear · Medicina reproductiva · Microbiología e inmunología clínicas · Nanomedicina · Nefrología · Neuroimagen (fundamentos) · Neuroinmunoendocrinología · Neurología · Neurología clínica y neuroanatomía · Neumología · Patología humana · Radiología · Rehabilitación neurológica · Sistemas de salud · Toxicología · Ultrasonografía · Virología · Biología del desarrollo · Diseño de investigación (fundamentos) · Técnicas de investigación · NOMs en la práctica clínica · Medicina de redes · <em>Nobel Stories</em> · Diagnóstico y tratamiento de heridas · Administración de farmacia · <em>Blackbook: Approaches to Medical Presentations</em>.</p>
</details>

## Entrenamiento docente

<div class="om-grid">
  <div class="om-card">
    <p class="om-nivel">Formación docente · Material didáctico</p>
    <h3>Campus Omicademy</h3>
    <p>La división de entrenamiento docente. Se encarga de realizar el material didáctico de la academia:</p>
    <ul>
      <li>Diapositivas y traducciones de libros.</li>
      <li><strong>OmiNotes</strong>: los <em>handouts</em> (folletos) oficiales para las clases.</li>
      <li>Software de simulación.</li>
      <li><em>Workbooks</em>.</li>
      <li><em>Outlines</em> de cursos completos: guías para dar una clase, como un librillo de bolsillo para saber qué dar semana con semana o día con día.</li>
    </ul>
  </div>
</div>

<script>
  (function () {
    var cards = document.querySelectorAll(".om-card");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("om-visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(function (c) { c.classList.add("om-visible"); });
    }
    var texto = document.getElementById("om-socio-texto");
    var bSup = document.getElementById("om-socio-sup");
    var bSub = document.getElementById("om-socio-sub");
    if (texto && bSup && bSub) {
      bSup.addEventListener("click", function () { texto.innerHTML = "<sup>Socio</sup>Lex"; });
      bSub.addEventListener("click", function () { texto.innerHTML = "Socio<sub>Lex</sub>"; });
    }
  })();
</script>
