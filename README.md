# Portafolio profesional

## Desarrollo local

Ejecuta `npm ci` y después `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Abre `http://127.0.0.1:5173/portfolio/`.

`npm run build` comprueba los tipos y genera el sitio en `dist/`.

## Rutas de proyectos

El portafolio usa la ruta base `/portfolio/` de Vite. `#proyectos` desplaza a la sección de la portada. `#/proyectos` abre el catálogo y `#/proyectos/<slug>` abre una ficha. GitHub Pages siempre recibe la solicitud de `/portfolio/` porque el navegador conserva el fragmento. Así los enlaces directos y las recargas no requieren redirecciones ni una configuración adicional del servidor.

Los proyectos se editan en `src/projects/data.ts`. Para incorporar una imagen, guarda el WebP en `public/projects/<slug>/` y registra el archivo y su texto alternativo. Los enlaces a repositorios privados se omiten en las fichas.

## Evidencia de la Fase 02

| Proyecto | Fuente revisada | Evidencia utilizada |
| --- | --- | --- |
| LivingMax | `livingmax-web`, rama de backend propio `562a3b4`, y sitio público | Portada, destinos y promociones públicos. Evidencias etiquetadas del panel en QA aislada. PostgreSQL, Prisma y NestJS corresponden al backend propio en desarrollo. |
| ByteFix | `bytefix`, `e938d5d` | Evidencias del entorno académico con datos ficticios y diagrama C4 de la entrega. El acceso público a una demostración queda pendiente. |
| SCHARLOK | `scharlok-web`, `325cb1c`, y sitio público | Portada, servicios, planes web, sección corporativa y vista móvil. |
| La Magia es el Amor | `la-magia-es-el-amor`, `release/public-preview`, `d3f2b3b` | Portada de la vista previa pública. Academia, terapias y móvil capturados en una ejecución local de esa rama. |
| Elite Trading | `EA-CRT-Elite-Trading`, documentación remota y evidencias locales del EA | Recorte del gráfico del probador visual. El recorte excluye las anotaciones de estrategia y el panel de operaciones. |
| Gestión de Turnos | `PM3-BScharlokMontoya`, `6e21fc6` | Acceso y registro de la interfaz ejecutada localmente. Las vistas que requieren sesión y una demostración pública quedan pendientes. |
| Otros proyectos | `PM4BE-BScharlokMontoya`, `PM2-BScharlokMontoya`, `proyecto_gestion_profesoral1` y este repositorio | Código y dependencias de los cuatro proyectos de catálogo. Captura de acceso público para Gestión Profesoral. |

Las capturas se obtuvieron de interfaces reales y de evidencia original de los proyectos. Las tarjetas muestran capturas frontales con marcos cian y una vista ampliada. Los proyectos de catálogo sin captura muestran un espacio reservado.
# Activar el formulario de contacto

1. Crea un formulario en Formspree y configura y verifica `brahyammontoya@hotmail.com` como correo de destino.
2. Copia el endpoint oficial de la pestaña **Integration**. Crea `.env.local` a partir de `.env.example` y pega el endpoint en `VITE_CONTACT_FORM_ENDPOINT`. Reinicia Vite.
3. Envía un mensaje de prueba y confirma que aparece en Formspree y llega al correo.
4. Cuando se apruebe una publicación, incluye la misma variable pública en el entorno que ejecuta `npm run build` para GitHub Pages. Vite incorpora su valor al compilar.

El endpoint tiene el formato `https://formspree.io/f/<id>`. El formulario usa el campo oculto `_gotcha` para el filtro contra spam. Mientras falte el endpoint, se muestran los accesos directos por correo y WhatsApp.
