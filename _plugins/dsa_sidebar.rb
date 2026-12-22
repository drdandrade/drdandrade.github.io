# frozen_string_literal: true

# dsa_sidebar.rb — Ajuste de navegación (21 dic 2026): la barra lateral
# izquierda SOLO vive en las páginas nuevas de apps y recursos (páginas
# HTML estáticas autocontenidas: inmuno-interactiva/, guias-eubl/,
# electricidad-y-electronica/, mapa-del-sitio/ y subpáginas de
# recomendaciones/), que enlazan assets/css/dsa-sidebar.css y
# assets/js/dsa-sidebar.js directamente en su <head>.
#
# Las páginas generadas por Jekyll (about, blog, projects, news, CV,
# Omicademy, recomendaciones, …) ya NO reciben la barra lateral: conservan
# únicamente su barra superior original de la plantilla.
#
# Este plugin solo mantiene, en la portada, la sección del grafo del sitio
# estilo Obsidian (sus estilos viven en dsa-sidebar.css, clases dsa-graph-*).

module DsaSidebar
  GRAPH_TAGS = <<~HTML.freeze
    <link rel="stylesheet" href="/assets/css/dsa-sidebar.css">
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
    return if output.include?('http-equiv="refresh"')
    return unless output.include?("</head>")

    # Sin barra lateral en páginas de plantilla: solo la portada recibe el
    # grafo (CSS de la familia dsa- + JS del grafo, sin dsa-sidebar.js).
    return unless page.url == "/"
    return if output.include?("dsa-graph.js")

    output = output.sub("</head>", "#{GRAPH_TAGS}</head>")

    if output.include?("<footer")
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
