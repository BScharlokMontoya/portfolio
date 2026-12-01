const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

const site = 'https://bscharlokmontoya.github.io/portfolio/'
const dist = path.resolve(__dirname, '../../../dist')
const evidencePath = path.join(__dirname, 'production-checks.json')

function filesIn(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolute = path.join(directory, entry.name)
    return entry.isDirectory() ? filesIn(absolute) : [absolute]
  })
}

async function mapLimit(items, limit, action) {
  const output = new Array(items.length)
  let next = 0
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++
      output[index] = await action(items[index])
    }
  }))
  return output
}

async function fetchWithRetry(url, options) {
  let lastError
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await fetch(url, options)
    } catch (error) {
      lastError = error
      await new Promise(resolve => setTimeout(resolve, 400 * (attempt + 1)))
    }
  }
  throw lastError
}

async function main() {
  const html = await (await fetchWithRetry(site + '?release=fase13', { cache: 'no-store' })).text()
  assert.match(html, /<title>Brahyam Scharlok \| Software Developer &amp; Full Stack<\/title>/)
  assert.match(html, /<html lang="es"/)
  assert.match(html, /rel="canonical" href="https:\/\/bscharlokmontoya\.github\.io\/portfolio\/"/)
  assert.match(html, /og:image" content="https:\/\/bscharlokmontoya\.github\.io\/portfolio\/images\/og-brahyam-scharlok\.png"/)
  assert.match(html, /name="twitter:card" content="summary_large_image"/)
  assert.match(html, /application\/ld\+json/)
  assert.match(html, /"name"\s*:\s*"Brahyam Scharlok"/)

  const distFiles = filesIn(dist).filter(file => path.basename(file) !== '.nojekyll')
  const resources = await mapLimit(distFiles, 8, async file => {
    const relative = path.relative(dist, file).split(path.sep).map(encodeURIComponent).join('/')
    const url = site + relative
    const response = await fetchWithRetry(url, { method: 'HEAD', cache: 'no-store' })
    return { path: relative, status: response.status }
  })
  const failures = resources.filter(resource => resource.status !== 200)
  assert.deepEqual(failures, [], 'Every built production resource should return HTTP 200')

  const jsFile = distFiles.find(file => /^index-.*\.js$/.test(path.basename(file)))
  assert.ok(jsFile, 'Vite production JavaScript bundle should exist')
  const jsPath = path.relative(dist, jsFile).split(path.sep).map(encodeURIComponent).join('/')
  const bundle = await (await fetchWithRetry(site + jsPath, { cache: 'no-store' })).text()
  assert.ok(bundle.includes('Brahyam_Scharlok_CV.pdf?v=20261130'), 'CV link should use the cache-busting version')
  assert.ok(bundle.includes('Brahyam_Scharlok_CV.pdf'), 'CV download filename should remain professional')
  assert.ok(bundle.includes('https://formspree.io/f/xbgovwlk'), 'Formspree endpoint should be present in the production bundle')
  assert.ok(bundle.includes('mailto:brahyammontoya@hotmail.com'))
  assert.ok(bundle.includes('https://github.com/BScharlokMontoya'))
  assert.ok(bundle.includes('https://www.linkedin.com/in/brahyam-alexander-scharlok-montoya-14340452'))
  assert.ok(bundle.includes('https://wa.me/573046680511'))

  const cvPath = path.join(dist, 'documents', 'Brahyam_Scharlok_CV.pdf')
  const cvUrl = site + 'documents/Brahyam_Scharlok_CV.pdf?v=20261130'
  const cvResponse = await fetchWithRetry(cvUrl, { cache: 'no-store' })
  assert.equal(cvResponse.status, 200)
  const publishedCv = Buffer.from(await cvResponse.arrayBuffer())
  const expectedCv = fs.readFileSync(cvPath)
  const publishedCvSha256 = crypto.createHash('sha256').update(publishedCv).digest('hex')
  const expectedCvSha256 = crypto.createHash('sha256').update(expectedCv).digest('hex')
  assert.equal(publishedCvSha256, expectedCvSha256, 'Published CV should match the supplied PDF byte-for-byte')
  assert.equal(cvResponse.headers.get('content-type'), 'application/pdf')

  const result = {
    checkedAt: new Date().toISOString(),
    site,
    commit: '7463bb7',
    checks: {
      initialHtmlMetadata: true,
      builtResources: resources.length,
      resourcesHttp200: true,
      cv: { url: cvUrl, contentType: cvResponse.headers.get('content-type'), bytes: publishedCv.length, sha256: publishedCvSha256, matchesSuppliedFile: true },
      cacheBustedCvLink: true,
      formspreeConfiguredInProductionBundle: true,
      contactLinksInProductionBundle: true,
      realFormSubmission: false,
    },
  }
  fs.writeFileSync(evidencePath, JSON.stringify(result, null, 2) + '\n')
  console.log(JSON.stringify(result, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
