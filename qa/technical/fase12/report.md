# Fase 12 — SEO e identidad digital

Fecha: 30 de noviembre de 2026
Rama: `experiment/fase12-seo`
Respaldo Fase 11: etiqueta `portfolio-v2-pre-fase12` en `e2bc1357146192a7893a2b08457951cbb2685b19`
URL pública comprobada: <https://bscharlokmontoya.github.io/portfolio/> (HTTP 200 antes de esta fase).

## Cambios

- Metadatos estáticos en `index.html`: título sugerido, descripción natural en español, autor, canonical, Open Graph, Twitter Card y JSON-LD `Person` con solo la identidad proporcionada.
- Imagen social PNG de 1200 × 630, compuesta con el monograma SVG original y la fotografía existente sin filtros ni retoque. También se añadieron favicon PNG de 32 × 32 y apple-touch-icon de 180 × 180; el SVG original se conserva como favicon principal.
- Sitemap con la única URL indexable que entrega esta SPA estática: la portada canónica. Se agregó `robots.txt` en los recursos públicos del proyecto.
- Instrucciones de Search Console en `search-console.md`; no se creó una cuenta ni se generó un código de verificación.

No se modificaron estilos, componentes visuales ni el flujo de Formspree.

## Validaciones

- `npm.cmd run build`: correcto; incluye `tsc --noEmit` y la compilación Vite.
- Lighthouse, categoría SEO: **100/100**. Canonical, descripción, rastreabilidad y datos estructurados pasaron.
- El HTML inicial de `dist/index.html` contiene título, descripción, canonical, Open Graph, Twitter Cards y JSON-LD; no dependen de React para estar disponibles.
- Los recursos del build local responden HTTP 200: sitemap, robots bajo la ruta del proyecto, SVG, favicon PNG, icono Apple y PNG social. Dimensiones verificadas: 1200 × 630, 32 × 32 y 180 × 180.
- Formspree: envío de éxito verificado con respuesta interceptada localmente; POST y `Accept: application/json` intactos. No se hizo ningún envío real.
- Servidor de desarrollo conservado en `http://127.0.0.1:5173/portfolio/` (HTTP 200).

## Pendientes y límites

- No se publicó, por lo tanto el nuevo PNG social, `sitemap.xml` y `robots.txt` aún responden HTTP 404 en la URL pública. Tras publicar, comprobar la imagen en redes y las tres rutas públicas antes de compartir enlaces.
- GitHub Pages sirve este sitio de proyecto bajo `/portfolio/`. Google exige que `robots.txt` esté en la raíz del host y no en un subdirectorio; el archivo del build queda disponible en `/portfolio/robots.txt`, pero no controla por sí solo el rastreo del host. Para uno efectivo hace falta servirlo desde `https://bscharlokmontoya.github.io/robots.txt` mediante un sitio raíz que controles o un dominio propio.
- Catálogo y fichas usan fragmentos `#/proyectos/...` y el mismo HTML de Vite. No hay HTML inicial separado por proyecto; por ello no se añadieron falsos metadatos por ficha ni fragmentos al sitemap. Para SEO individual se necesitaría prerenderizado o una ruta que entregue HTML por URL.
- El favicon SVG y sus variantes PNG quedaron servidos en el build y se validaron visualmente como recursos; no se probó en un dispositivo físico.
- Search Console queda pendiente hasta después de publicar: registrar una propiedad de prefijo URL, verificarla con el valor que Google genere, enviar el sitemap e inspeccionar/solicitar indexación de la portada.

## Evidencias

- `seo-checks.json`: comprobaciones sobre HTML inicial, JSON-LD, rutas y dimensiones PNG.
- `functional-checks.json`: prueba del build y Formspree interceptado.
- `lighthouse-seo.json`: reporte Lighthouse.
- `social-assets.json`: tamaños de imágenes generadas.
- `generate-social-assets.cjs`: generador reproducible que reutiliza los dos archivos originales.
- `search-console.md`: pasos posteriores a publicación y limitaciones documentadas.
