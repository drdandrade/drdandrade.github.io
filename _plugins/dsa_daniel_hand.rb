# frozen_string_literal: true

# dsa_daniel_hand.rb — Tipografía DanielHand (la letra de Daniel), pedida el
# 29 dic 2026 y aprobada para publicarse el 30 dic 2026 en «todo lo acordado»:
#
# 1. Inyecta el enlace a assets/css/daniel-hand.css (que declara el
#    @font-face 'DanielHand' y las clases .daniel-hand, .daniel-signature,
#    .daniel-heading, .daniel-quote y .daniel-note) en TODAS las páginas
#    generadas por Jekyll (plantilla), para que la fuente cargue en todo el
#    sitio. Las páginas HTML estáticas autocontenidas (secciones de apps y
#    recursos) no pasan por estos hooks y no lo reciben.
# 2. Agrega la clase .daniel-heading al <h1 class="post-title"> de la
#    portada ("/", página About, su nombre como logotipo personal) y, desde
#    el 30 dic 2026 a petición de Daniel, también al título de CADA entrada
#    del blog (colección posts). NO toca el título de la barra de navegación
#    ni los <h1> de ninguna otra página. El título y el subtítulo de la
#    página del blog (/blog/) llevan .daniel-heading directamente en
#    _pages/blog.md, con los textos de _config.yml (blog / baúl de
#    pensamientos).
# 3. En cada entrada del blog (colección posts) agrega su firma
#    (.daniel-signature) al final del <article> del contenido. La firma no
#    altera la distinción ya aprobada del blog (texto original en negro,
#    texto asistido en morado): va después del contenido, como firma.
#
# Los títulos cortos de secciones personales de la portada llevan la clase
# .daniel-heading directamente en _pages/about.md (atributo kramdown).
# .daniel-quote y .daniel-note quedan listas en el CSS para citas y notas
# futuras; su safelist en purgecss.config.js (/^daniel-/) evita que
# PurgeCSS las elimine por no aparecer todavía en el HTML.

module DsaDanielHand
  LINK_TAG = '<link rel="stylesheet" href="/assets/css/daniel-hand.css">'.freeze
  SIGNATURE = '<div class="daniel-signature">Daniel Sanchez Andrade</div>'.freeze

  def self.inject(page)
    output = page.output
    return unless output.is_a?(String) && page.output_ext == ".html"
    return if output.include?('http-equiv="refresh"')
    return unless output.include?("</head>")
    return if output.include?("daniel-hand.css")

    output = output.sub("</head>", "    #{LINK_TAG}\n  </head>")

    # Títulos con la letra de Daniel: TODOS los <h1 class="post-title">
    # del sitio (nombre en la portada, títulos de sección y títulos de
    # cada entrada/elemento: blog, projects, news, teachings, books y
    # demás páginas generadas por Jekyll). Alcance amplio confirmado por
    # Daniel el 30 dic 2026: ninguna sección con este patrón queda fuera.
    # Solo se toca ese H1; el cuerpo de texto nunca lleva esta fuente.
    output = output.sub('<h1 class="post-title">', '<h1 class="post-title daniel-heading">')

    # Títulos de cada elemento dentro de las páginas índice de Projects
    # (nombre de cada proyecto) y Publications (título de cada entrada).
    if page.url == "/projects/"
      output = output.gsub('<h2 class="card-title">', '<h2 class="card-title daniel-heading">')
    end
    if page.url == "/publications/"
      output = output.gsub('<div class="title">', '<div class="title daniel-heading">')
    end

    # Firma al final de cada entrada del blog.
    if page.respond_to?(:collection) && page.collection&.label == "posts"
      if output.include?("</article>") && !output.include?("daniel-signature")
        output = output.sub("</article>", "    #{SIGNATURE}\n  </article>")
      end
    end

    page.output = output
  end
end

Jekyll::Hooks.register :pages, :post_render do |page|
  DsaDanielHand.inject(page)
end

Jekyll::Hooks.register :documents, :post_render do |doc|
  DsaDanielHand.inject(doc)
end
