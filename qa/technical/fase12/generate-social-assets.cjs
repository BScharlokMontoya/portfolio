const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')

const root = path.resolve(__dirname, '../../..')
const publicImages = path.join(root, 'public', 'images')
const logo = fs.readFileSync(path.join(publicImages, 'bs.svg')).toString('base64')
const portrait = fs.readFileSync(path.join(publicImages, 'brahyam.webp')).toString('base64')
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#020a16"/><stop offset=".55" stop-color="#06182c"/><stop offset="1" stop-color="#031022"/></linearGradient>
  <radialGradient id="glow"><stop stop-color="#007ab4" stop-opacity=".35"/><stop offset="1" stop-color="#007ab4" stop-opacity="0"/></radialGradient>
  <linearGradient id="line" x1="0" x2="1"><stop stop-color="#00d7f5" stop-opacity="0"/><stop offset=".5" stop-color="#00d7f5"/><stop offset="1" stop-color="#168bff" stop-opacity="0"/></linearGradient>
  <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#19bfff" opacity=".18"/></pattern>
  <linearGradient id="frame" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0b4360" stop-opacity=".5"/><stop offset="1" stop-color="#07213b" stop-opacity=".12"/></linearGradient>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<ellipse cx="1000" cy="300" rx="430" ry="410" fill="url(#glow)"/>
<rect width="1200" height="630" fill="url(#dots)" opacity=".55"/>
<path d="M0 552 C205 480 332 612 535 545S903 476 1200 562" fill="none" stroke="#087add" stroke-opacity=".28" stroke-width="2"/>
<path d="M0 578 C211 506 327 636 550 575S916 506 1200 591" fill="none" stroke="#00d7f5" stroke-opacity=".22" stroke-width="1.5"/>
<path d="M695 78 L770 42 H1083 L1150 115 V510 L1080 586 H768 L697 510Z" fill="url(#frame)" stroke="#00c9f4" stroke-width="3"/>
<path d="M713 84 L783 54 H1076 L1132 116 V503 L1072 569 H780 L714 503Z" fill="none" stroke="#0c77c7" stroke-opacity=".65" stroke-width="1"/>
<image href="data:image/svg+xml;base64,${logo}" x="72" y="60" width="126" height="66"/>
<path d="M226 59V128" stroke="#66e9ff" stroke-width="2" opacity=".8"/>
<text x="252" y="85" fill="#f7fbff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="27" font-weight="700">Brahyam Scharlok</text>
<text x="253" y="116" fill="#45dff4" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="3.5">SOFTWARE DEVELOPER</text>
<path d="M72 183H478" stroke="url(#line)" stroke-width="2"/>
<text x="72" y="232" fill="#5ce7ff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="3">PORTAFOLIO PROFESIONAL</text>
<text x="72" y="309" fill="#f7fbff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="53" font-weight="750" letter-spacing="-1.8">Brahyam <tspan fill="#00d7f5">Scharlok</tspan></text>
<text x="74" y="366" fill="#f7fbff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="29" font-weight="600">Software Developer <tspan fill="#18d5f2">| Full Stack</tspan></text>
<path d="M74 398H576" stroke="#00cce9" stroke-width="3"/>
<circle cx="83" cy="449" r="5" fill="#00d7f5"/>
<text x="101" y="456" fill="#dcefff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="23" font-weight="500">Medellín, Colombia</text>
<text x="74" y="512" fill="#9bb7d1" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="18">Desarrollo de software · Proyectos · Experiencia</text>
<image href="data:image/webp;base64,${portrait}" x="713" y="42" width="420" height="545" preserveAspectRatio="xMidYMid meet"/>
<path d="M765 598H1086" stroke="url(#line)" stroke-width="2"/>
</svg>`

const iconSvg = size => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 180 180"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#06182c"/><stop offset="1" stop-color="#020a16"/></linearGradient></defs><rect width="180" height="180" rx="34" fill="url(#bg)"/><image href="data:image/svg+xml;base64,${logo}" x="18" y="61" width="144" height="76"/></svg>`

async function render(page, svg, filename, width, height) {
  await page.setViewportSize({ width, height, deviceScaleFactor: 1 })
  await page.setContent(`<html><body style="margin:0;width:${width}px;height:${height}px;overflow:hidden">${svg}</body></html>`)
  await page.screenshot({ path: path.join(publicImages, filename), type: 'png' })
}

async function main() {
  const browser = await chromium.launch({ channel: 'msedge', headless: true })
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
    await render(page, social, 'og-brahyam-scharlok.png', 1200, 630)
    await render(page, iconSvg(32), 'favicon-32.png', 32, 32)
    await render(page, iconSvg(180), 'apple-touch-icon.png', 180, 180)
  } finally {
    await browser.close()
  }
  const manifest = {}
  for (const name of ['og-brahyam-scharlok.png', 'favicon-32.png', 'apple-touch-icon.png']) {
    const file = path.join(publicImages, name)
    manifest[name] = { bytes: fs.statSync(file).size }
  }
  manifest['og-brahyam-scharlok.png'].dimensions = '1200x630'
  manifest['favicon-32.png'].dimensions = '32x32'
  manifest['apple-touch-icon.png'].dimensions = '180x180'
  fs.writeFileSync(path.join(__dirname, 'social-assets.json'), JSON.stringify(manifest, null, 2) + '\n')
}

main().catch(error => { console.error(error); process.exitCode = 1 })
