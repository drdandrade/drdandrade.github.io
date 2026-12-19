---
layout: page
permalink: /teaching/
title: teaching
description: Docencia, tutorías y divulgación de Daniel Sanchez Andrade.
nav: false
nav_order: 6
---

## Material didáctico interactivo

Aplicaciones interactivas creadas para mis estudiantes: simuladores, juegos y laboratorios virtuales. Elige un área o busca un tema.

<style>
.mdi-filters{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0 .75rem}
.mdi-btn{border:1px solid #101c2c;background:transparent;color:inherit;border-radius:999px;padding:.4rem 1rem;cursor:pointer;font-size:.9rem}
.mdi-btn.active{background:#101c2c;color:#fff}
.mdi-search{width:100%;max-width:26rem;padding:.5rem .9rem;border:1px solid #dde3e9;border-radius:999px;margin-bottom:1rem;font-size:.95rem}
.mdi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem;margin-bottom:2rem}
.mdi-card{display:flex;flex-direction:column;gap:.35rem;border:1px solid #dde3e9;border-top:6px solid #101c2c;border-radius:18px;padding:1rem 1.1rem;text-decoration:none;color:inherit;background:transparent}
.mdi-card:hover{transform:translateY(-2px)}
.mdi-card[data-cat="temas"]{border-top-color:#e14b3a}
.mdi-card[data-cat="janeway"]{border-top-color:#6d4bd8}
.mdi-card[data-cat="otros"]{border-top-color:#078475}
.mdi-tag{font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;opacity:.65}
.mdi-title{font-weight:800;font-size:1.05rem;line-height:1.25}
.mdi-desc{font-size:.9rem;opacity:.75;flex:1}
.mdi-open{font-weight:700;font-size:.9rem}
.mdi-none{display:none;opacity:.7;margin-bottom:2rem}
</style>

<div class="mdi-filters" role="group" aria-label="Filtrar material">
  <button class="mdi-btn active" data-filter="all" type="button">Todo</button>
  <button class="mdi-btn" data-filter="temas" type="button">Inmuno Interactiva · Temas</button>
  <button class="mdi-btn" data-filter="janeway" type="button">Serie Janeway por capítulos</button>
  <button class="mdi-btn" data-filter="otros" type="button">Otros materiales</button>
</div>
<input class="mdi-search" id="mdi-search" type="search" placeholder="Buscar un tema… (p. ej. complemento, MHC, vacunas)">

<div class="mdi-grid" id="mdi-grid">
  <a class="mdi-card" data-cat="temas" data-name="complemento: la cascada interactiva" href="/inmuno-interactiva/complemento-la-cascada-interactiva/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Complemento: la cascada interactiva</span>
    <span class="mdi-desc">Las tres vías, los reguladores y qué pasa cuando fallan.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="mhc i vs ii: la fábrica de presentación" href="/inmuno-interactiva/mhc-i-vs-ii-la-fabrica-de-presentacion/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">MHC I vs II: la fábrica de presentación</span>
    <span class="mdi-desc">Las dos rutas de presentación de antígenos, paso a paso.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="activación del linfocito t: las 3 señales" href="/inmuno-interactiva/activacion-del-linfocito-t-las-3-senales/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Activación del linfocito T: las 3 señales</span>
    <span class="mdi-desc">Señal 1, 2 y 3: activación, anergia o muerte.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="selección tímica: sobrevive al timo" href="/inmuno-interactiva/seleccion-timica-sobrevive-al-timo/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Selección tímica: sobrevive al timo</span>
    <span class="mdi-desc">El juego de la afinidad: positiva, negativa o Treg.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="inflamación: el viaje de un neutrófilo" href="/inmuno-interactiva/inflamacion-el-viaje-de-un-neutrofilo/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Inflamación: el viaje de un neutrófilo</span>
    <span class="mdi-desc">De la sangre al tejido: rodamiento, adhesión y salida.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="vacunas e inmunidad de rebaño" href="/inmuno-interactiva/vacunas-e-inmunidad-de-rebano/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Vacunas e inmunidad de rebaño</span>
    <span class="mdi-desc">Cobertura, eficacia y R₀: ¿cuándo se protege el rebaño?</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="centro germinal: hipermutación y cambio de clase" href="/inmuno-interactiva/centro-germinal-hipermutacion-y-cambio-de-clase/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Centro germinal: hipermutación y cambio de clase</span>
    <span class="mdi-desc">Maduración de afinidad con AID y cambio de isotipo.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="construye tu anticuerpo" href="/inmuno-interactiva/construye-tu-anticuerpo/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Construye tu anticuerpo</span>
    <span class="mdi-desc">Laboratorio de isotipos y la lotería V(D)J.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="hipersensibilidades i–iv: el reloj del mecanismo" href="/inmuno-interactiva/hipersensibilidades-i-iv-el-reloj-del-mecanismo/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Hipersensibilidades I–IV: el reloj del mecanismo</span>
    <span class="mdi-desc">Gell y Coombs sobre una escala de tiempo logarítmica.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="tolerancia vs autoinmunidad: la balanza treg" href="/inmuno-interactiva/tolerancia-vs-autoinmunidad-la-balanza-treg/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Tolerancia vs autoinmunidad: la balanza Treg</span>
    <span class="mdi-desc">El equilibrio Treg–efector y sus fallos monogénicos.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="rechazo de trasplante en el tiempo" href="/inmuno-interactiva/rechazo-de-trasplante-en-el-tiempo/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Rechazo de trasplante en el tiempo</span>
    <span class="mdi-desc">Hiperagudo, agudo y crónico: minutos a años.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="temas" data-name="checkpoint del cáncer: quita el freno" href="/inmuno-interactiva/checkpoint-del-cancer-quita-el-freno/">
    <span class="mdi-tag">Inmuno Interactiva</span>
    <span class="mdi-title">Checkpoint del cáncer: quita el freno</span>
    <span class="mdi-desc">CTLA-4 y PD-1: soltar el freno de la célula T.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 1 conceptos básicos en inmunología" href="/inmuno-interactiva/janeway-cap-1-conceptos-basicos-en-inmunologia/">
    <span class="mdi-tag">Serie Janeway · Cap. 1</span>
    <span class="mdi-title">Conceptos básicos en inmunología</span>
    <span class="mdi-desc">Capítulo 1 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 2 inmunidad innata: las primeras líneas de defensa" href="/inmuno-interactiva/janeway-cap-2-inmunidad-innata-las-primeras-lineas-de-defensa/">
    <span class="mdi-tag">Serie Janeway · Cap. 2</span>
    <span class="mdi-title">Inmunidad innata: las primeras líneas de defensa</span>
    <span class="mdi-desc">Capítulo 2 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 3 mecanismos celulares de la inmunidad innata" href="/inmuno-interactiva/janeway-cap-3-mecanismos-celulares-de-la-inmunidad-innata/">
    <span class="mdi-tag">Serie Janeway · Cap. 3</span>
    <span class="mdi-title">Mecanismos celulares de la inmunidad innata</span>
    <span class="mdi-desc">Capítulo 3 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 4 reconocimiento de antígenos por receptores b y t" href="/inmuno-interactiva/janeway-cap-4-reconocimiento-de-antigenos-por-receptores-b-y-t/">
    <span class="mdi-tag">Serie Janeway · Cap. 4</span>
    <span class="mdi-title">Reconocimiento de antígenos por receptores B y T</span>
    <span class="mdi-desc">Capítulo 4 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 5 generación de los receptores de linfocitos" href="/inmuno-interactiva/janeway-cap-5-generacion-de-los-receptores-de-linfocitos/">
    <span class="mdi-tag">Serie Janeway · Cap. 5</span>
    <span class="mdi-title">Generación de los receptores de linfocitos</span>
    <span class="mdi-desc">Capítulo 5 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 6 presentación de antígenos a los linfocitos t" href="/inmuno-interactiva/janeway-cap-6-presentacion-de-antigenos-a-los-linfocitos-t/">
    <span class="mdi-tag">Serie Janeway · Cap. 6</span>
    <span class="mdi-title">Presentación de antígenos a los linfocitos T</span>
    <span class="mdi-desc">Capítulo 6 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 7 señalización de los receptores de linfocitos" href="/inmuno-interactiva/janeway-cap-7-senalizacion-de-los-receptores-de-linfocitos/">
    <span class="mdi-tag">Serie Janeway · Cap. 7</span>
    <span class="mdi-title">Señalización de los receptores de linfocitos</span>
    <span class="mdi-desc">Capítulo 7 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 8 desarrollo de los linfocitos b y t" href="/inmuno-interactiva/janeway-cap-8-desarrollo-de-los-linfocitos-b-y-t/">
    <span class="mdi-tag">Serie Janeway · Cap. 8</span>
    <span class="mdi-title">Desarrollo de los linfocitos B y T</span>
    <span class="mdi-desc">Capítulo 8 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 9 inmunidad mediada por células t" href="/inmuno-interactiva/janeway-cap-9-inmunidad-mediada-por-celulas-t/">
    <span class="mdi-tag">Serie Janeway · Cap. 9</span>
    <span class="mdi-title">Inmunidad mediada por células T</span>
    <span class="mdi-desc">Capítulo 9 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 10 la respuesta inmune humoral" href="/inmuno-interactiva/janeway-cap-10-la-respuesta-inmune-humoral/">
    <span class="mdi-tag">Serie Janeway · Cap. 10</span>
    <span class="mdi-title">La respuesta inmune humoral</span>
    <span class="mdi-desc">Capítulo 10 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 11 dinámica integrada de la inmunidad innata y adaptativa" href="/inmuno-interactiva/janeway-cap-11-dinamica-integrada-de-la-inmunidad-innata-y-adaptativa/">
    <span class="mdi-tag">Serie Janeway · Cap. 11</span>
    <span class="mdi-title">Dinámica integrada de la inmunidad innata y adaptativa</span>
    <span class="mdi-desc">Capítulo 11 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 12 el sistema inmune de barrera" href="/inmuno-interactiva/janeway-cap-12-el-sistema-inmune-de-barrera/">
    <span class="mdi-tag">Serie Janeway · Cap. 12</span>
    <span class="mdi-title">El sistema inmune de barrera</span>
    <span class="mdi-desc">Capítulo 12 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 13 fallos de los mecanismos de defensa del huésped" href="/inmuno-interactiva/janeway-cap-13-fallos-de-los-mecanismos-de-defensa-del-huesped/">
    <span class="mdi-tag">Serie Janeway · Cap. 13</span>
    <span class="mdi-title">Fallos de los mecanismos de defensa del huésped</span>
    <span class="mdi-desc">Capítulo 13 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 14 enfermedades alérgicas y reacciones de hipersensibilidad" href="/inmuno-interactiva/janeway-cap-14-enfermedades-alergicas-y-reacciones-de-hipersensibilidad/">
    <span class="mdi-tag">Serie Janeway · Cap. 14</span>
    <span class="mdi-title">Enfermedades alérgicas y reacciones de hipersensibilidad</span>
    <span class="mdi-desc">Capítulo 14 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 15 autoinmunidad y trasplante" href="/inmuno-interactiva/janeway-cap-15-autoinmunidad-y-trasplante/">
    <span class="mdi-tag">Serie Janeway · Cap. 15</span>
    <span class="mdi-title">Autoinmunidad y trasplante</span>
    <span class="mdi-desc">Capítulo 15 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="janeway" data-name="capitulo 16 manipulación de la respuesta inmune" href="/inmuno-interactiva/janeway-cap-16-manipulacion-de-la-respuesta-inmune/">
    <span class="mdi-tag">Serie Janeway · Cap. 16</span>
    <span class="mdi-title">Manipulación de la respuesta inmune</span>
    <span class="mdi-desc">Capítulo 16 de Janeway's Immunobiology, 10.ª ed., en versión interactiva.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="otros" data-name="oct desde cero — ruta tipo duolingo" href="/recomendaciones/oct-ruta-duolingo/">
    <span class="mdi-tag">Material didáctico</span>
    <span class="mdi-title">OCT desde Cero — Ruta tipo Duolingo</span>
    <span class="mdi-desc">Aprende a leer la tomografía de coherencia óptica paso a paso.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="otros" data-name="oct clínico — atlas y casos" href="/recomendaciones/oct-atlas-casos/">
    <span class="mdi-tag">Material didáctico</span>
    <span class="mdi-title">OCT Clínico — Atlas y Casos</span>
    <span class="mdi-desc">Atlas interactivo y casos clínicos de OCT.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="otros" data-name="cellgemma y car-t" href="/recomendaciones/cellgemma-car-t/">
    <span class="mdi-tag">Material didáctico</span>
    <span class="mdi-title">CellGemma y CAR-T</span>
    <span class="mdi-desc">Juego interactivo sobre terapia celular CAR-T.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="otros" data-name="derecho sanitario y médico" href="/recomendaciones/derecho-sanitario-y-medico/">
    <span class="mdi-tag">Material didáctico</span>
    <span class="mdi-title">Derecho Sanitario y Médico</span>
    <span class="mdi-desc">Material interactivo de derecho sanitario y médico.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
  <a class="mdi-card" data-cat="otros" data-name="escalera terapéutica" href="/recomendaciones/escalera-terapeutica/">
    <span class="mdi-tag">Material didáctico</span>
    <span class="mdi-title">Escalera Terapéutica</span>
    <span class="mdi-desc">Referencia de tratamientos por escalones para México.</span>
    <span class="mdi-open">Abrir →</span>
  </a>
</div>
<p class="mdi-none" id="mdi-none">Ningún material coincide con ese filtro.</p>

<script>
(function(){
  var btns=document.querySelectorAll('.mdi-btn'), cards=document.querySelectorAll('.mdi-card'),
      search=document.getElementById('mdi-search'), none=document.getElementById('mdi-none'), f='all';
  function apply(){var q=(search.value||'').toLowerCase(), vis=0;
    cards.forEach(function(c){var ok=(f==='all'||c.dataset.cat===f)&&(!q||c.dataset.name.indexOf(q)>-1);
      c.style.display=ok?'':'none'; if(ok)vis++;});
    none.style.display=vis?'none':'block';}
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.classList.remove('active')}); b.classList.add('active'); f=b.dataset.filter; apply();});});
  search.addEventListener('input',apply);
})();
</script>

## Docencia actual

- **Instructor Honorario del Departamento de Inmunología**, Universidad de la Salud del Estado de Puebla (USEP). Apoyo docente e instructor del Curso de Inmunología Humana.
- **Fundador, director general e instructor principal de Omicademy** (2024–presente), escuela online de idiomas para profesionales de la salud y el derecho, con un equipo multidisciplinario enfocado en bioingeniería, medicina y ciencia.
- **Profesor particular de ciencias y matemáticas** (2020–presente) para estudiantes de diversos niveles.

## Idiomas

- **Embajador Global y Experto en Idiomas, Duolingo Inc.** (2022–2023): organización y facilitación de eventos virtuales de intercambio de idiomas para una comunidad global.
- Profesor de español, inglés y esperanto para estudiantes de todos los niveles en Duolingo: más de 10,000 estudiantes, más de 450 clases en directo y valoración media de 4.97/5.00.
- **Komencu!** (enero–marzo 2019): curso de esperanto para promover la comunicación internacional.

## Preparación universitaria e internacional

- Instructor de **Biología AP, Historia AP y Cálculo AB AP** para aspirantes universitarios en México.
- Instructor principal de **Métodos estadísticos avanzados para la investigación** en el Programa del Diploma del Bachillerato Internacional "5 de Mayo".
- **Revisor de trabajos de investigación** para la Organización del Bachillerato Internacional en Biología y Fisiología Humana, y asistente de docencia y laboratorio en clases de Biología Nivel Medio y Superior.
- **Biología** (mayo–octubre 2019): curso intensivo de biología avanzada para estudiantes de secundaria, rumbo a las evaluaciones externas del Bachillerato Internacional.

## Ponencias y divulgación

- Ponente invitado y organizador, *Toxicología en Nanotecnología y Nanotecnología Farmacéutica*, Permanente Seminar on Nanomedicine, EMBS BUAP (2025).
- Ponente invitado, *¿Por qué IEEE en 2026?*, IEEE BUAP Nova.
- Ponente invitado, *Cómo elegir tu carrera ideal en STEM*, Sociedad Científica Juvenil (2023).
- Comunicación científica en YouTube e Instagram con contenidos interactivos sobre medicina nuclear, farmacología, fisiología, política científica y ciencia de la ciencia.
- Actividades y ponencias en la Semana Mundial de Concienciación sobre la Resistencia a los Antimicrobianos (OMS) en la USEP.
