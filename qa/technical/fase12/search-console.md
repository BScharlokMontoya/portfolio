# Preparación de Google Search Console

Sitio público verificado: <https://bscharlokmontoya.github.io/portfolio/>. No se creó una cuenta ni se añadió un código de verificación.

## Pasos después de publicar esta fase

1. En Search Console, agrega una propiedad de prefijo de URL con `https://bscharlokmontoya.github.io/portfolio/`. El prefijo debe incluir HTTPS y la ruta `/portfolio/`.
2. Completa la verificación que Search Console indique. Para una propiedad de prefijo se puede usar una etiqueta HTML en el `<head>` o el archivo HTML de verificación publicado bajo esa ruta. Copia el valor generado por Google cuando se cree la propiedad; no lo inventes.
3. En el informe **Sitemaps**, envía `https://bscharlokmontoya.github.io/portfolio/sitemap.xml` y revisa su estado.
4. En **Inspección de URL**, prueba `https://bscharlokmontoya.github.io/portfolio/`. Tras publicar y confirmar que la prueba en vivo la ve accesible, pulsa **Solicitar indexación**.
5. Vuelve al informe de Sitemaps e Inspección de URL para revisar errores y el estado de rastreo. Enviar el sitemap o pedir indexación no garantiza que Google indexe la URL.

## Límites pendientes de GitHub Pages

La URL activa es un sitio de proyecto y vive bajo `/portfolio/`. Esta compilación puede servir `robots.txt` en `/portfolio/robots.txt`, pero ese archivo no controla el rastreo del host: Google requiere que `robots.txt` esté en la raíz del host (`https://bscharlokmontoya.github.io/robots.txt`) y no permite colocarlo en un subdirectorio. Para publicar un `robots.txt` efectivo, se necesitaría una configuración que controle esa raíz o un dominio propio.

Los proyectos y fichas usan rutas hash (`#/proyectos/...`) dentro de una única SPA estática. Vite entrega un mismo HTML inicial para esas rutas, y las URL con fragmentos no son páginas independientes del sitemap. Por eso se dejó una única URL canónica y un único registro de sitemap. Metadatos SEO/Open Graph únicos por ficha requieren páginas HTML prerenderizadas o una arquitectura que entregue HTML por URL; no se agregaron etiquetas de cliente que los rastreadores sociales no recibirían en el HTML inicial.

## Documentación oficial

- [Verificar la propiedad de un sitio](https://support.google.com/webmasters/answer/9008080?hl=es)
- [Informe de sitemaps](https://support.google.com/webmasters/answer/7451001?hl=es)
- [Inspección de URL y solicitud de indexación](https://support.google.com/webmasters/answer/9012289?hl=es)
- [Reglas oficiales de ubicación de robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)
