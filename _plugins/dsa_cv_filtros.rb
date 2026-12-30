# frozen_string_literal: true

# dsa_cv_filtros.rb — Filtros por área del conocimiento en la página /cv/
# (pedido de Daniel, 29 dic 2026): botones para ver solo las entradas del CV
# de un área (Medicina, Derecho, Tecnología e Ingeniería, Educación y
# docencia, Investigación, Idiomas) u «Todo».
#
# Este plugin solo inyecta en /cv/ el CSS y el JS propios de los filtros
# (assets/css/dsa-cv-filtros.css y assets/js/dsa-cv-filtros.js). La barra de
# filtros, la clasificación de cada entrada y la lógica de filtrado viven en
# el JS; el contenido del CV (assets/json/resume.json) no se toca.

module DsaCvFiltros
  TAGS = <<~HTML.freeze
    <link rel="stylesheet" href="/assets/css/dsa-cv-filtros.css">
    <script defer src="/assets/js/dsa-cv-filtros.js"></script>
  HTML

  def self.inject(page)
    output = page.output
    return unless output.is_a?(String) && page.output_ext == ".html"
    return unless page.url == "/cv/"
    return unless output.include?("</head>")
    return if output.include?("dsa-cv-filtros.js")

    page.output = output.sub("</head>", "#{TAGS}</head>")
  end
end

Jekyll::Hooks.register :pages, :post_render do |page|
  DsaCvFiltros.inject(page)
end
