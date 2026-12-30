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
# 2. En la portada ("/", página About) agrega la clase .daniel-heading al
#    <h1 class="post-title"> con su nombre, para que se vea en su letra como
#    logotipo personal. NO toca el título de la barra de navegación ni los
#    <h1> de ninguna otra página (incluidos los títulos de entradas del blog).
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

    # Nombre en la portada: solo el H1 de la página About ("/").
    if page.url == "/"
      output = output.sub('<h1 class="post-title">', '<h1 class="post-title daniel-heading">')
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
