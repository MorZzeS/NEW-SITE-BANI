import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const origin = 'https://banger.su'
const delayMs = Number(process.env.BANGER_MONITOR_DELAY_MS || 1000)
const timeoutMs = 20000
const errors = []
const warnings = []
const checkedPages = []
const imageUrls = new Set()
const startedAt = new Date().toISOString()
const execFileAsync = promisify(execFile)
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'banger-monitor-'))
const reportPath = process.env.BANGER_MONITOR_REPORT_PATH
let requestNumber = 0
let retryCount = 0

function pause(ms) { return new Promise(resolve => setTimeout(resolve, ms)) }
function htmlAttr(tag, name) {
  return tag.match(new RegExp(`\\b${name}=["']([^"']+)["']`, 'i'))?.[1]?.replaceAll('&amp;', '&')
}
function internalUrl(raw, base = origin) {
  try {
    const url = new URL(raw, base)
    return url.protocol === 'https:' && url.origin === origin ? url : null
  } catch { return null }
}
function normalizeUrl(value) {
  const url = new URL(value)
  if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/$/, '')
  return url.href
}
async function request(url, method = 'GET') {
  const id = requestNumber++
  const bodyFile = path.join(tempDir, `${id}.body`)
  const headerFile = path.join(tempDir, `${id}.headers`)
  const args = ['--location', '--silent', '--show-error', '--max-time', `${timeoutMs / 1000}`,
    '--user-agent', 'BANGER.SU-Technical-Monitor/1.0 (+https://banger.su)', '--dump-header', headerFile, '--output', bodyFile,
    '--write-out', '%{http_code}', url]
  if (method === 'HEAD') args.unshift('--head')
  const result = await execFileAsync('curl', args, { timeout: timeoutMs + 2000, maxBuffer: 1024 * 1024 })
  const status = Number(result.stdout.trim().split(/\s+/).at(-1))
  const headersText = fs.existsSync(headerFile) ? fs.readFileSync(headerFile, 'utf8') : ''
  const finalBlock = headersText.split(/\r?\n\r?\n/).filter(Boolean).at(-1) || ''
  const headerMap = new Map([...finalBlock.matchAll(/^([^:\r\n]+):\s*(.*?)\s*$/gm)].map(match => [match[1].toLowerCase(), match[2]]))
  const body = fs.existsSync(bodyFile) ? fs.readFileSync(bodyFile, 'utf8') : ''
  return { status, ok: status >= 200 && status < 300, headers: { get: key => headerMap.get(key.toLowerCase()) || null }, text: async () => body }
}
async function requestWithRetry(url, method = 'GET') {
  for (let attempt = 0; ; attempt++) {
    const response = await request(url, method)
    if (response.status < 429 || attempt >= 2) return response
    retryCount++
    await pause(1500 * (attempt + 1))
  }
}
function jsonLd(html) {
  const schemas = []
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { schemas.push(JSON.parse(match[1])) }
    catch { errors.push('Encountered invalid JSON-LD on a sitemap page') }
  }
  return schemas.flatMap(schema => schema['@graph'] || [schema])
}
function typeIs(schema, type) {
  const types = Array.isArray(schema?.['@type']) ? schema['@type'] : [schema?.['@type']]
  return types.includes(type)
}
function hasAgentRule(robots, agent, directive) {
  const groups = robots.split(/\r?\n\s*\r?\n/)
  const group = groups.find(item => new RegExp(`^User-agent:\\s*${agent === '*' ? '\\*' : agent}\\s*$`, 'im').test(item))
  return Boolean(group && new RegExp(`^${directive}:\\s*\\/$`, 'im').test(group))
}

let homepage = ''
let robotsText = ''
let sitemapText = ''
let release = null
try {
  const [home, robots, sitemap, releaseResponse] = await Promise.all([
    requestWithRetry(`${origin}/`), requestWithRetry(`${origin}/robots.txt`), requestWithRetry(`${origin}/sitemap.xml`), requestWithRetry(`${origin}/release.json`),
  ])
  if (home.status !== 200) errors.push(`Homepage HTTP ${home.status}`)
  homepage = await home.text()
  if (!/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']https:\/\/banger\.su\/?["']/i.test(homepage)) errors.push('Homepage canonical is missing or does not point to banger.su')
  if (/<meta\b[^>]*\bname=["']robots["'][^>]*\bcontent=["'][^"']*noindex/i.test(homepage)) errors.push('Production homepage has noindex')
  if (robots.status !== 200) errors.push(`robots.txt HTTP ${robots.status}`)
  robotsText = await robots.text()
  if (!hasAgentRule(robotsText, '*', 'Allow')) errors.push('robots.txt does not allow general crawl')
  if (!/Sitemap:\s*https:\/\/banger\.su\/sitemap\.xml/i.test(robotsText)) errors.push('robots.txt does not link the production sitemap')
  if (releaseResponse.status === 200) {
    try { release = JSON.parse(await releaseResponse.text()) }
    catch { warnings.push('release.json is not valid JSON') }
  } else warnings.push(`release.json HTTP ${releaseResponse.status}`)
  if (sitemap.status !== 200) errors.push(`sitemap.xml HTTP ${sitemap.status}`)
  sitemapText = await sitemap.text()
} catch (error) {
  errors.push(`Initial endpoint request failed: ${error.message}`)
}

for (const agent of ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Google-Extended', 'Googlebot', 'YandexBot', 'YandexAdditional', 'YandexAdditionalBot', 'Bingbot', 'PerplexityBot']) {
  const expected = agent === 'GPTBot' || agent === 'Google-Extended' ? 'Disallow' : 'Allow'
  if (!hasAgentRule(robotsText, agent, expected)) {
    if (release?.crawlerPolicyVersion >= 1) errors.push(`robots.txt is missing ${expected} for ${agent}`)
    else warnings.push(`Current deployed release has no explicit ${expected} rule for ${agent}`)
  }
}

const sitemapRawUrls = [...sitemapText.matchAll(/<loc>\s*(.*?)\s*<\/loc>/gi)].map(match => match[1].trim())
const pageUrls = [...new Set(sitemapRawUrls.filter(url => {
  try { return new URL(url).origin === origin } catch { return false }
}))]
if (!pageUrls.length) errors.push('Sitemap contains no production URLs')
if (pageUrls.length !== sitemapRawUrls.length) errors.push('Sitemap contains URLs outside banger.su or malformed locations')
if (new Set(sitemapRawUrls).size !== sitemapRawUrls.length) errors.push('Sitemap contains duplicate URLs')

const products = []
for (const [index, url] of pageUrls.entries()) {
  if (index) await pause(delayMs)
  try {
    const response = await requestWithRetry(url)
    const body = await response.text()
    checkedPages.push({ url, status: response.status })
    if (response.status !== 200) { errors.push(`${url}: HTTP ${response.status}`); continue }
    if (response.headers.get('x-robots-tag')?.toLowerCase().includes('noindex')) errors.push(`${url}: X-Robots-Tag noindex`)
    const canonicalTag = body.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0]
    const canonical = canonicalTag && htmlAttr(canonicalTag, 'href')
    if (!canonical || normalizeUrl(canonical) !== normalizeUrl(url)) errors.push(`${url}: canonical mismatch (${canonical || 'missing'})`)
    const robotsTag = body.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0]
    const robotsContent = robotsTag && htmlAttr(robotsTag, 'content')
    if (robotsContent?.toLowerCase().includes('noindex')) errors.push(`${url}: meta robots noindex`)
    const schemas = jsonLd(body)
    for (const schema of schemas) {
      if (typeIs(schema, 'Product')) {
        const offer = Array.isArray(schema.offers) ? schema.offers[0] : schema.offers
        const visibleBasePrice = Number(body.match(/data-model-base-price=["'](\d+)["']/i)?.[1])
        products.push({ url, name: schema.name, sku: schema.sku, price: offer?.price, priceCurrency: offer?.priceCurrency })
        if (!schema.name || !schema.sku || !schema.image?.length) errors.push(`${url}: Product schema is missing name, SKU, or image`)
        if (offer?.['@type'] !== 'Offer' || offer.priceCurrency !== 'RUB') errors.push(`${url}: Product schema is missing a RUB Offer`)
        if (release?.geoSchemaVersion >= 1 && (!Number.isFinite(Number(offer?.price)) || Number(offer.price) !== visibleBasePrice)) errors.push(`${url}: Product Offer price differs from the visible base price`)
      }
    }
    for (const tag of body.matchAll(/<(?:img|source)\b[^>]*>/gi)) {
      const src = htmlAttr(tag[0], 'src')
      const srcset = htmlAttr(tag[0], 'srcset')
      for (const raw of [src, ...(srcset || '').split(',').map(part => part.trim().split(/\s+/)[0])]) {
        const image = raw && internalUrl(raw, url)
        if (image && image.pathname.startsWith('/images/')) imageUrls.add(image.href)
      }
    }
  } catch (error) {
    errors.push(`${url}: request failed (${error.message})`)
  }
}

const organizationPresent = jsonLd(homepage).some(schema => typeIs(schema, 'Organization'))
if (release?.geoSchemaVersion >= 1 && !organizationPresent) errors.push('Organization JSON-LD is missing from production homepage')
else if (!organizationPresent) warnings.push('Current deployed release has no Organization JSON-LD on the homepage')
if (products.length !== 14) {
  const note = `Found ${products.length} Product JSON-LD model pages; expected 14 published sauna models`
  if (release?.geoSchemaVersion >= 1) errors.push(note)
  else warnings.push(note)
}

// Keep the recurring crawl light: a serial 1-second interval and a fixed 40-image sample.
const imageSample = [...imageUrls].slice(0, 40)
const checkedImages = []
for (const [index, url] of imageSample.entries()) {
  if (index) await pause(delayMs)
  try {
    const response = await requestWithRetry(url, 'HEAD')
    checkedImages.push({ url, status: response.status })
    if (!response.ok) errors.push(`${url}: image HTTP ${response.status}`)
  } catch (error) { errors.push(`${url}: image request failed (${error.message})`) }
}

const report = {
  startedAt,
  origin,
  deployedSha: release?.sha || null,
  deployedGeoSchemaVersion: release?.geoSchemaVersion || 0,
  deployedCrawlerPolicyVersion: release?.crawlerPolicyVersion || 0,
  sitemapPages: pageUrls.length,
  checkedPages,
  transientRetries: retryCount,
  imageCandidates: imageUrls.size,
  checkedImages,
  imagesNotChecked: Math.max(0, imageUrls.size - imageSample.length),
  productSchemas: products,
  robotsPolicy: Object.fromEntries(['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Google-Extended', 'Googlebot', 'YandexBot', 'YandexAdditional', 'YandexAdditionalBot', 'Bingbot', 'PerplexityBot'].map(agent => [agent, {
    allow: hasAgentRule(robotsText, agent, 'Allow'),
    disallow: hasAgentRule(robotsText, agent, 'Disallow'),
  }])),
  warnings,
  errors,
  result: errors.length ? 'FAIL' : warnings.length ? 'PASS_WITH_WARNINGS' : 'PASS',
}
const markdown = `## BANGER.SU production SEO/GEO monitor\n\n- Время UTC: ${startedAt}\n- Release SHA: ${report.deployedSha || 'не указан'}\n- Sitemap: ${pageUrls.length} URL, HTML проверено ${checkedPages.length}\n- Модели с Product JSON-LD: ${products.length}/14\n- Изображения: проверено ${imageSample.length} из ${imageUrls.size}\n- Итог: ${report.result}; предупреждений ${warnings.length}; ошибок ${errors.length}\n${warnings.length ? `\n### Предупреждения\n${warnings.map(error => `- ${error}`).join('\n')}\n` : ''}${errors.length ? `\n### Ошибки\n${errors.map(error => `- ${error}`).join('\n')}\n` : ''}`
console.log(JSON.stringify(report, null, 2))
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown)
if (reportPath) fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`)
fs.rmSync(tempDir, { recursive: true, force: true })
if (errors.length) process.exitCode = 1
