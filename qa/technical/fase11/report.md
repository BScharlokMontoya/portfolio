# Fase 11 — Revisión técnica

Fecha: 30 de noviembre de 2026
Rama: `experiment/fase11-optimizacion-tecnica`
Respaldo previo: etiqueta `portfolio-v2-pre-fase11` (HEAD inicial `8cb6222b1ca2ea12f01b2668ddf9d3dc3777855e`)

## Resultado

Se corrigieron cuatro nombres accesibles que no coincidían con su texto visible: el enlace de marca y tres referencias de LinkedIn. La marca deriva ahora su nombre accesible del texto que ya muestra; los enlaces de LinkedIn incluyen el texto visible `in` en su etiqueta accesible. No se tocaron estilos ni se cambió la apariencia.

No hice cambios de rendimiento: las mediciones no mostraron una mejora que justificara alterar el código visual o dividir componentes compartidos. Las imágenes principales ya usan WebP, CSS y JavaScript salen minificados, y el LCP se mantuvo por debajo de un segundo. Sigue una oportunidad moderada de JavaScript no utilizado y TBT móvil elevado; queda documentada para una optimización aislada futura.

## Lighthouse: antes y después

Compilación de producción local, mismo endpoint y preset de Lighthouse. Son mediciones individuales; el TBT varía entre corridas y no hubo cambios de código que debieran afectar al rendimiento.

| Perfil | Rendimiento antes → después | Accesibilidad después | LCP antes → después | CLS antes → después | TBT antes → después |
| --- | ---: | ---: | ---: | ---: | ---: |
| Escritorio | 99 → 96 | 100 | 0,8 s → 0,8 s | 0,003 → 0,003 | 70 → 150 ms |
| Móvil | 92 → 90 | 100 | 0,9 s → 0,9 s | 0,006 → 0,006 | 350 → 390 ms |

La revisión de nombres accesibles pasó de cuatro elementos con discrepancia a cero. Contraste de color y textos alternativos pasaron en Lighthouse. La diferencia de puntuación de rendimiento no se considera una regresión atribuible a la corrección ARIA: la geometría, LCP y CLS no cambiaron; TBT sí fluctuó en estas corridas. No se debe presentar esto como una mejora de rendimiento.

## Validaciones

- `npm.cmd run build`: correcto; incluye `tsc --noEmit` y `vite build`.
- `npm.cmd audit`: cero vulnerabilidades reportadas.
- Escaneo local de patrones conocidos de credenciales privadas: sin coincidencias. El endpoint público de Formspree permanece como configuración pública del formulario.
- Navegación, sección Experiencia, catálogo (10 proyectos), seis proyectos destacados, ficha LivingMax, filtro Frontend, lightbox con Escape, menú móvil y burbujas de contacto por teclado: correctos.
- Descarga del CV: `Brahyam_Scharlok_CV.pdf`.
- Formspree: éxito y error simulados interceptando la petición; el POST y `Accept: application/json` se observaron, se limpiaron los campos en éxito y se conservaron en error. No se envió ningún formulario real.
- Responsive: sin desbordamiento horizontal a 320, 390, 768, 960, 1024, 1440 y 1920 px. El viewport de 960 px se usó como equivalente de ancho CSS al 200 % sobre una ventana de 1920 px; no se verificó el control de zoom nativo del navegador.
- Movimiento reducido: las transiciones quedan en `0s`.
- GitHub Pages: la compilación conserva `base: /portfolio/`; el preview de producción carga con HTTP 200 y sus rutas/assets usan esa base.
- Servidor de desarrollo: `http://127.0.0.1:5173/portfolio/` responde HTTP 200.
- No hay script `test` en `package.json`; se ejecutó el recorrido automatizado de Playwright guardado en `functional-checks.cjs`. Las respuestas de error del formulario fueron simuladas y la traza de consola de 500 corresponde únicamente a esa prueba.

## Pendiente

- TBT móvil quedó en 390 ms en la medición final; rendimiento Lighthouse final: 90 móvil y 96 escritorio. No se aplicó una división de módulos porque requiere separar componentes grandes compartidos y el beneficio no se comprobó en esta revisión.
- No se hizo una publicación ni una comprobación de despliegue real en GitHub Pages.
- La comprobación de 200 % fue mediante el ancho CSS equivalente, no mediante zoom nativo del navegador.

## Evidencias

- `baseline/desktop.json`, `baseline/mobile.json`: mediciones iniciales.
- `final/desktop.json`, `final/mobile.json`: mediciones finales.
- `functional-checks.json` y `functional-checks.cjs`: recorrido local sobre preview.
- `screenshots/`: capturas del build final en escritorio y móvil.
