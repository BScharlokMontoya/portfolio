# Fase 13 — publicación del portafolio

**Revisión:** 30 de noviembre de 2026 (hora de Colombia).

**Sitio:** <https://bscharlokmontoya.github.io/portfolio/>

## Publicación y respaldos

- Se partió de `experiment/fase12-seo` (`833e22f`) y se creó `experiment/fase13-publicacion`.
- La etiqueta `portfolio-production-before-fase13` apunta al commit que estaba publicado: `21ecb1d5478146266ab76a7ea7115a975aecf296`.
- El build estático se aplicó como fast-forward sobre `main`, mediante `7463bb7` (`deploy: publish phase 13 portfolio build`). No se reescribió el historial ni se eliminaron etiquetas o ramas.
- GitHub Pages ya servía el sitio desde los archivos estáticos en la raíz de `main`. La pantalla Settings de Pages no se pudo consultar desde este entorno (la API devolvió 404 y el navegador integrado no estaba disponible); el push fast-forward a `main` publicó correctamente la compilación en la misma URL, lo cual confirma el mecanismo existente en la práctica.

## Hoja de vida

- Se sustituyó `public/documents/Brahyam_Scharlok_CV.pdf` usando únicamente el PDF proporcionado, sin modificarlo.
- SHA-256 del original y del archivo público: `c418af6bf9344defcf5f69641ce3831222bf3e1563ac567c07a24515f6a300c2` (74 200 bytes, PDF 1.7, una página).
- Los enlaces del encabezado y del pie descargan `Brahyam_Scharlok_CV.pdf`. Se agregó `?v=20261130` al recurso para renovar la clave de caché sin cambiar el nombre descargado.
- Los datos de contacto, el perfil junior Full Stack, los cargos y periodos laborales, la formación y los proyectos principales del CV coinciden con el portafolio. El CV especifica sexto semestre; el sitio muestra que los estudios están en curso. No se detectaron contradicciones relevantes.

## Validaciones

- `npm.cmd run build`: correcto; incluye `tsc --noEmit` y `vite build`.
- `node qa/technical/fase12/seo-checks.cjs`: correcto; metadatos del HTML inicial, JSON-LD, sitemap, robots, favicon e imagen social.
- La comprobación de producción consultó 94 recursos del build; todos devolvieron HTTP 200. El HTML público incluye canonical, Open Graph, Twitter Card y JSON-LD en español.
- El CV público respondió `application/pdf` y su SHA-256 coincidió con el adjunto. El JavaScript de producción conserva el endpoint Formspree, el correo y los enlaces públicos de GitHub, LinkedIn y WhatsApp.
- El servidor local `http://127.0.0.1:5173/portfolio/` respondió HTTP 200.
- No se envió ningún mensaje real a Formspree; por tanto, no se afirma que el servicio haya aceptado o entregado un correo.

## Límites de verificación

- `package.json` no define un script de pruebas. La suite visual de Playwright de Fase 11 no se pudo repetir porque este checkout no tiene instalado el paquete `playwright`; no se añadió una dependencia. La validación de esta fase fue de compilación, HTTP, metadatos y recursos. No se hizo una inspección visual de producción ni se verificó en un navegador móvil.
- La integración Formspree se comprobó en la compilación publicada, pero no se confirmó la recepción de un mensaje real.
- `robots.txt` está disponible en `/portfolio/robots.txt`, pero GitHub Pages no puede hacer que ese archivo de subruta controle el rastreo del host; Google espera `/robots.txt` en la raíz. Las fichas y secciones usan fragmentos hash (`#/...`) y no son URLs independientes del sitemap. Ver `search-console.md` de Fase 12.

## Google Search Console

1. Después de la publicación, abre Google Search Console y agrega la propiedad de prefijo URL `https://bscharlokmontoya.github.io/portfolio/`.
2. Completa la verificación con el método que Google ofrezca y el valor que genere para esa propiedad; no hay códigos precargados en este proyecto.
3. En **Sitemaps**, envía `https://bscharlokmontoya.github.io/portfolio/sitemap.xml`.
4. En **Inspección de URL**, consulta `https://bscharlokmontoya.github.io/portfolio/` y selecciona **Solicitar indexación** si Google lo permite.

## Reversión

Para revertir la publicación sin mover `main` hacia atrás ni reescribir historial, crea un commit de reversión en `main` con `git revert 7463bb7` y publícalo mediante el mismo flujo. La etiqueta `portfolio-production-before-fase13` conserva el snapshot anterior para consulta o recuperación.
