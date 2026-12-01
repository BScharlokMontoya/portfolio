const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '../../..')
const dist = path.join(root, 'dist')
const origin = 'https://bscharlokmontoya.github.io'
const site = origin + '/portfolio/'
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const check = (name, passed, detail) => ({ name, passed, detail })
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'))?.[1]
const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0])
const linkTags = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0])
const getMeta = (name, value) => metaTags.find(tag => attr(tag, name)?.toLowerCase() === value.toLowerCase())
const canonical = linkTags.find(tag => /\brel=["']canonical["']/i.test(tag))
const jsonLdText = html.match(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i)?.[1]
assert.ok(jsonLdText, 'Initial HTML must contain Person JSON-LD')
const person = JSON.parse(jsonLdText)
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8')

const expectedDescription = 'Conoce mi portafolio profesional, proyectos de desarrollo de software, tecnologías, experiencia y formación académica. Brahyam Scharlok, desarrollador Full Stack en Medellín, Colombia.'
const ogImage = attr(getMeta('property', 'og:image'), 'content')
const png = filename => {
  const buffer = fs.readFileSync(path.join(dist, 'images', filename))
  assert.equal(buffer.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', filename + ' must be a PNG')
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20), bytes: buffer.length }
}

assert.match(html, /<html\s+lang=["']es["']/i)
assert.equal(canonical && attr(canonical, 'href'), site)
assert.match(html, /<title>Brahyam Scharlok \| Software Developer &amp; Full Stack<\/title>/)
assert.equal(attr(getMeta('name', 'description'), 'content'), expectedDescription)
assert.equal(attr(getMeta('property', 'og:url'), 'content'), site)
assert.equal(attr(getMeta('property', 'og:title'), 'content'), 'Brahyam Scharlok | Software Developer &amp; Full Stack')
assert.equal(attr(getMeta('name', 'twitter:card'), 'content'), 'summary_large_image')
assert.equal(person['@type'], 'Person')
assert.equal(person.name, 'Brahyam Scharlok')
assert.equal(person.url, site)
assert.deepEqual(person.sameAs, [
  'https://github.com/BScharlokMontoya',
  'https://www.linkedin.com/in/brahyam-alexander-scharlok-montoya-14340452',
])
assert.ok(sitemap.includes('<loc>' + site + '</loc>'))
assert.match(robots, /Sitemap:\s*https:\/\/bscharlokmontoya\.github\.io\/portfolio\/sitemap\.xml/)
assert.ok(ogImage.startsWith(origin + '/portfolio/images/'))

const artifacts = {
  generatedAt: new Date().toISOString(),
  site,
  source: 'dist/index.html and dist public assets',
  initialHtml: true,
  socialImageUrl: ogImage,
  assets: {
    social: png('og-brahyam-scharlok.png'),
    favicon: png('favicon-32.png'),
    appleTouchIcon: png('apple-touch-icon.png'),
  },
  checks: [
    check('canonical-and-title', true, site),
    check('spanish-description-in-initial-html', true, expectedDescription),
    check('open-graph-and-twitter-card', true, ogImage),
    check('person-json-ld-in-initial-html', true, person['@type']),
    check('sitemap-and-robots-build-output', true, { sitemapUrl: site + 'sitemap.xml', robotsSubpath: site + 'robots.txt' }),
    check('favicon-formats', true, { sizes: ['32x32', '180x180'], sourceMonogram: 'public/images/bs.svg' }),
  ],
}
assert.deepEqual(artifacts.assets.social.width, 1200)
assert.deepEqual(artifacts.assets.social.height, 630)
assert.deepEqual(artifacts.assets.favicon.width, 32)
assert.deepEqual(artifacts.assets.favicon.height, 32)
assert.deepEqual(artifacts.assets.appleTouchIcon.width, 180)
assert.deepEqual(artifacts.assets.appleTouchIcon.height, 180)

fs.writeFileSync(path.join(__dirname, 'seo-checks.json'), JSON.stringify(artifacts, null, 2) + '\n')
console.log(JSON.stringify(artifacts, null, 2))
