# frozen_string_literal: true

# dsa_sidebar.rb — Inyecta el menú lateral izquierdo (CSS + JS) en todas las
# páginas generadas por Jekyll y, solo en la portada, la sección del grafo
# del sitio estilo Obsidian. Las páginas HTML estáticas autocontenidas
# (guias-eubl/, omicademy/, recomendaciones/, inmuno-interactiva/, …)
# enlazan los mismos archivos directamente en su <head>.
#
# Archivos: assets/css/dsa-sidebar.css · assets/js/dsa-sidebar.js ·
#           assets/js/dsa-graph.js

module DsaSidebar
  HEAD_TAGS = <<~HTML.freeze
    <link rel="stylesheet" href="/assets/css/dsa-sidebar.css">
    <script defer src="/assets/js/dsa-sidebar.js"></script>
  HTML

  GRAPH_TAGS = <<~HTML.freeze
    <script defer src="/assets/js/dsa-graph.js"></script>
  HTML

  GRAPH_SECTION = <<~HTML.freeze
    <section class="dsa-graph-section" aria-label="Mapa visual del sitio">
      <h2 class="dsa-graph-title">Mapa del sitio</h2>
      <p class="dsa-graph-sub">Mis páginas como nodos, conectadas por sus enlaces — al estilo de la vista de grafo de Obsidian. Arrastra para explorar y toca un nodo para ir a esa página.</p>
      <div class="dsa-graph-box"><canvas data-dsa-graph aria-label="Grafo interactivo de las páginas del sitio"></canvas></div>
      <p class="dsa-graph-note"><a href="/mapa-del-sitio/">Ver el mapa completo con la lista de todas las páginas</a></p>
    </section>
  HTML

  def self.inject(page)
    output = page.output
    return unless output.is_a?(String) && page.output_ext == ".html"
    return if output.include?("dsa-sidebar.css")
    return if output.include?('http-equiv="refresh"')
    return unless output.include?("</head>")

    tags = HEAD_TAGS.dup
    tags << GRAPH_TAGS if page.url == "/"
    output = output.sub("</head>", "#{tags}</head>")

    if page.url == "/" && output.include?("<footer")
      output = output.sub("<footer", "#{GRAPH_SECTION}<footer")
    end

    page.output = output
  end
end

Jekyll::Hooks.register :pages, :post_render do |page|
  DsaSidebar.inject(page)
end

Jekyll::Hooks.register :documents, :post_render do |doc|
  DsaSidebar.inject(doc)
end
