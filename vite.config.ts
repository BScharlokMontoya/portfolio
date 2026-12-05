import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { publicName } from './src/identity.ts'
import { projects } from './src/projects/data.ts'

const siteUrl = 'https://bscharlokmontoya.github.io/portfolio/'

function escapeAttribute(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function setMeta(html: string, kind: 'name' | 'property', key: string, value: string) {
  const expression = new RegExp(`(<meta\\s+${kind}="${key}"\\s+content=")[^"]*("\\s*/?>)`)
  return html.replace(expression, (_match: string, before: string, after: string) => `${before}${escapeAttribute(value)}${after}`)
}

function staticProjectPages(): Plugin {
  return {
    name: 'portfolio-static-project-pages',
    apply: 'build' as const,
    enforce: 'post',
    generateBundle(_options, bundle) {
      const indexAsset = bundle['index.html']
      if (!indexAsset || indexAsset.type !== 'asset') throw new Error('Vite did not emit the base HTML document')
      const baseHtml = String(indexAsset.source)
      const pages = [
        {
          path: 'proyectos/',
          title: 'Proyectos de Brahyam Scharlok | Software Developer',
          description: 'Explora proyectos de desarrollo de software, aplicaciones web y soluciones tecnológicas de Brahyam Scharlok.',
          image: new URL('images/og-brahyam-scharlok-v2.jpg', siteUrl).href,
          imageAlt: 'Brahyam Scharlok, Software Developer Full Stack',
        },
        ...projects.map(project => {
          const imagePath = project.mainImage && /\.(?:webp|png|jpe?g)$/i.test(project.mainImage.src)
            ? `projects/${project.mainImage.src}`
            : 'images/og-brahyam-scharlok-v2.jpg'
          return {
            path: `proyectos/${project.slug}/`,
            title: `${project.name} | Brahyam Scharlok — ${project.title}`,
            description: project.description ?? project.summary,
            image: new URL(imagePath, siteUrl).href,
            imageAlt: project.mainImage?.alt ?? `Proyecto ${project.name} de Brahyam Scharlok`,
          }
        }),
      ]

      for (const page of pages) {
        const canonical = new URL(page.path, siteUrl).href
        let html = baseHtml
        html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeAttribute(page.title)}</title>`)
        html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, (_match, before: string, after: string) => `${before}${canonical}${after}`)
        html = setMeta(html, 'name', 'description', page.description)
        html = setMeta(html, 'property', 'og:url', canonical)
        html = setMeta(html, 'property', 'og:title', page.title)
        html = setMeta(html, 'property', 'og:description', page.description)
        html = setMeta(html, 'property', 'og:image', page.image)
        html = setMeta(html, 'property', 'og:image:alt', page.imageAlt)
        html = setMeta(html, 'name', 'twitter:title', page.title)
        html = setMeta(html, 'name', 'twitter:description', page.description)
        html = setMeta(html, 'name', 'twitter:image', page.image)
        html = setMeta(html, 'name', 'twitter:image:alt', page.imageAlt)
        const isPortfolioPreview = page.image.endsWith('/images/og-brahyam-scharlok-v2.jpg')
        if (isPortfolioPreview) {
          html = setMeta(html, 'property', 'og:image:type', 'image/jpeg')
        } else {
          html = html.replace(/^[ \t]*<meta property="og:image:(?:width|height|type)" content="[^"]*" \/>[ \t]*\r?\n/gm, '')
        }
        this.emitFile({ type: 'asset', fileName: `${page.path}index.html`, source: html })
      }
    },
  }
}

export default defineConfig({
  base: '/portfolio/',
  plugins: [
    react(),
    tailwindcss(),
    staticProjectPages(),
    { name: 'portfolio-public-name', transformIndexHtml: html => html.replaceAll('%PUBLIC_NAME%', publicName) },
  ],
})
