const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const path = require('node:path')
const { chromium } = require('playwright')

const base = 'http://127.0.0.1:4176/portfolio/'
const out = path.join(__dirname, 'functional-checks.json')

async function main() {
  const browser = await chromium.launch({ channel: 'msedge', headless: true })
  const checks = []
  const check = (name, detail) => checks.push({ name, passed: true, detail })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    const response = await page.goto(base)
    assert.equal(response.status(), 200)
    assert.equal(await page.title(), 'Brahyam Scharlok | Software Developer & Full Stack')
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://bscharlokmontoya.github.io/portfolio/')
    check('built-page-and-initial-seo', { status: response.status(), title: await page.title() })

    const assets = ['sitemap.xml', 'robots.txt', 'images/bs.svg', 'images/favicon-32.png', 'images/apple-touch-icon.png', 'images/og-brahyam-scharlok.png']
    const assetStatuses = []
    for (const asset of assets) {
      const assetResponse = await page.request.get(base + asset)
      assert.equal(assetResponse.status(), 200, asset)
      assetStatuses.push({ path: asset, status: assetResponse.status(), contentType: assetResponse.headers()['content-type'] })
    }
    check('published-build-asset-routes', assetStatuses)

    let formRequest
    await page.route('https://formspree.io/f/xbgovwlk', async route => {
      const request = route.request()
      formRequest = { url: request.url(), method: request.method(), accept: request.headers()['accept'] }
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) })
    })
    const form = page.locator('.contact-form')
    await form.locator('[name=name]').fill('Fase 12 QA')
    await form.locator('[name=email]').fill('qa@example.com')
    await form.locator('[name=subject]').selectOption('Consulta general')
    await form.locator('[name=message]').fill('Verificación local automatizada; petición interceptada, no enviada a Formspree.')
    await form.getByRole('button', { name: 'Enviar mensaje' }).click()
    await page.getByRole('status').getByText(/Mensaje enviado correctamente/).waitFor()
    assert.deepEqual(formRequest, { url: 'https://formspree.io/f/xbgovwlk', method: 'POST', accept: 'application/json' })
    assert.equal(await form.locator('[name=name]').inputValue(), '')
    check('formspree-preserved-with-intercepted-success', { ...formRequest, realSubmission: false, fieldsCleared: true })
    assert.deepEqual(errors, [])
    check('browser-errors', errors)

    const result = { base, productionPreview: true, checks }
    await fs.writeFile(out, JSON.stringify(result, null, 2) + '\n')
    console.log(JSON.stringify(result, null, 2))
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
