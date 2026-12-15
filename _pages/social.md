---
layout: page
title: social
permalink: /social/
nav: false
nav_order: 12
---

Publicaciones de Daniel en LinkedIn: originales y reposts, en una lista curada en esta web.

Nota técnica: LinkedIn no ofrece un feed de perfil embebible ni embeds para reposts; por eso esta sección es una lista curada (embeds individuales de publicaciones públicas originales y tarjetas con enlace para los reposts), actualizada periódicamente, tal como Daniel decidió el 2026-12-14. La curaduría de publicaciones individuales está en preparación para su visto bueno; aún no se ha seleccionado ninguna publicación concreta.

<div id="social-filtros">
  <button data-filtro-social="todos">Ambos</button>
  <button data-filtro-social="original">Originales</button>
  <button data-filtro-social="repost">Reposts</button>
</div>

<div class="social-card" data-tipo-social="original">
  <p><strong>Perfil de Daniel en LinkedIn</strong> — <a href="https://www.linkedin.com/in/daniel-sanchez-andrade/">linkedin.com/in/daniel-sanchez-andrade/</a></p>
  <p>Desde el perfil se enlazarán aquí las publicaciones originales y los reposts seleccionados, cada uno etiquetado para el filtro.</p>
</div>

<script>
  document.querySelectorAll("[data-filtro-social]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filtro-social");
      document.querySelectorAll("[data-tipo-social]").forEach(function (c) {
        c.style.display = f === "todos" || c.getAttribute("data-tipo-social") === f ? "" : "none";
      });
    });
  });
</script>
