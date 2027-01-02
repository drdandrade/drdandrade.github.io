# frozen_string_literal: true

# dsa_ondel_home.rb — Diseño Ondel de la portada, aprobado por Daniel
# Sanchez Andrade el 2 ene 2027 tras probarlo en un Space local:
# gama oscura azul marino profundo con un sistema de partículas vivas
# de fondo que mutan de forma en silencio (sin rótulos ni botones).
#
# Alcance: SOLO la página principal ("/"). En esa página:
# 1. Inyecta assets/css/ondel-home.css y assets/js/ondel-particles.js
#    en el <head>.
# 2. Agrega la clase "ondel-home" al <body> (todo el CSS va prefijado
#    con body.ondel-home, así que ninguna otra página se ve afectada).
# 3. Inserta el <canvas id="ondel-particles"> y el velo de contraste
#    (.ondel-veil, ajuste del 2 ene 2027: partículas atenuadas + cajas
#    mate al 25% para que el texto se lea sobre el fondo vivo)
#    justo al abrir el <body>.
#
# No toca el menú del tema, ni el contenido, ni el pie: solo el
# ambiente visual de la portada. Mismo patrón post_render que
# dsa_sidebar.rb y dsa_daniel_hand.rb.

module DsaOndelHome
  HEAD_TAGS = <<~HTML.freeze
    <link rel="stylesheet" href="/assets/css/ondel-home.css">
    <script defer src="/assets/js/ondel-particles.js"></script>
  HTML

  CANVAS_TAG = '<canvas id="ondel-particles" aria-hidden="true"></canvas><div class="ondel-veil" aria-hidden="true"></div>'.freeze

  def self.inject(page)
    return unless page.url == "/"

    output = page.output
    return unless output.is_a?(String) && page.output_ext == ".html"
    return if output.include?("ondel-home.css")
    return if output.include?('http-equiv="refresh"')
    return unless output.include?("</head>") && output.include?("<body")

    output = output.sub("</head>", "#{HEAD_TAGS}</head>")
    output = output.sub(/<body([^>]*)>/) do
      attrs = Regexp.last_match(1)
      if attrs.include?('class="')
        "<body#{attrs.sub('class="', 'class="ondel-home ')}>\n    #{CANVAS_TAG}"
      else
        "<body class=\"ondel-home\"#{attrs}>\n    #{CANVAS_TAG}"
      end
    end

    page.output = output
  end
end

Jekyll::Hooks.register :pages, :post_render do |page|
  DsaOndelHome.inject(page)
end

Jekyll::Hooks.register :documents, :post_render do |doc|
  DsaOndelHome.inject(doc)
end
