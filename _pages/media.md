---
layout: page
title: media
permalink: /media/
nav: false
nav_order: 11
---

Publicaciones de Instagram de las cuentas de Daniel, en una lista curada en esta web con filtro por cuenta.

Nota técnica: Instagram no ofrece un feed de perfil embebible; por eso esta sección es una lista curada con embeds de publicaciones individuales seleccionadas, etiquetadas por cuenta para el filtro, actualizada periódicamente, tal como Daniel decidió el 2026-12-14. La curaduría de publicaciones individuales está en preparación para su visto bueno; aún no se ha seleccionado ninguna publicación concreta, por lo que de momento cada tarjeta enlaza al perfil de la cuenta.

<div id="media-filtros">
  <button data-filtro-cuenta="todas">Todas las cuentas</button>
  <button data-filtro-cuenta="d.sanchezandrade">@d.sanchezandrade</button>
  <button data-filtro-cuenta="drprotonmx">@drprotonmx</button>
  <button data-filtro-cuenta="neuroedu.mx">@neuroedu.mx</button>
  <button data-filtro-cuenta="omicademy">@omicademy</button>
</div>

<div class="media-card" data-cuenta="d.sanchezandrade">
  <p><strong>@d.sanchezandrade</strong> — cuenta médica de Daniel — <a href="https://www.instagram.com/d.sanchezandrade/">instagram.com/d.sanchezandrade</a></p>
</div>

<div class="media-card" data-cuenta="drprotonmx">
  <p><strong>@drprotonmx</strong> — Dr. Protón, medicina nuclear — <a href="https://www.instagram.com/drprotonmx/">instagram.com/drprotonmx</a></p>
</div>

<div class="media-card" data-cuenta="neuroedu.mx">
  <p><strong>@neuroedu.mx</strong> — NeuroEdu México — <a href="https://www.instagram.com/neuroedu.mx/">instagram.com/neuroedu.mx</a></p>
</div>

<div class="media-card" data-cuenta="omicademy">
  <p><strong>@omicademy</strong> — Omicademy — <a href="https://www.instagram.com/omicademy/">instagram.com/omicademy</a></p>
</div>

<script>
  var seleccionadas = {};
  document.querySelectorAll("[data-filtro-cuenta]").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = b.getAttribute("data-filtro-cuenta");
      if (c === "todas") {
        seleccionadas = {};
      } else if (seleccionadas[c]) {
        delete seleccionadas[c];
      } else {
        seleccionadas[c] = true;
      }
      var activas = Object.keys(seleccionadas);
      document.querySelectorAll("[data-cuenta]").forEach(function (card) {
        card.style.display = activas.length === 0 || seleccionadas[card.getAttribute("data-cuenta")] ? "" : "none";
      });
    });
  });
</script>
