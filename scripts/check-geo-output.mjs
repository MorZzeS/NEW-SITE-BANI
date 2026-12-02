import fs from 'node:fs'
import path from 'node:path'

const mode = process.argv[2]
if (!['test', 'production'].includes(mode)) throw new Error('Expected: node scripts/check-geo-output.mjs test|production')

const root = path.resolve(mode === 'test' ? 'dist-pages' : 'dist')
const expectedBasePath = mode === 'test' ? '/NEW-SITE-BANI' : ''
const errors = []
const htmlFiles = []
const htmlByRoute = new Map()

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(file)
    else if (entry.name.endsWith('.html')) {
      const relative = path.relative(root, file).split(path.sep).join('/')
      const route = relative === 'index.html' ? '/' : `/${relative.replace(/\.html$/, '')}`
      htmlFiles.push({ file, relative, route })
      htmlByRoute.set(route, fs.readFileSync(file, 'utf8'))
    }
  }
}

if (!fs.existsSync(root)) throw new Error(`Build output not found: ${root}`)
walk(root)
if (!htmlFiles.length) errors.push('No exported HTML files were found')

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(match => [match[1].toLowerCase(), match[2].replaceAll('&amp;', '&')]))
}

function getMeta(html, name) {
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = attributes(match[0])
    if (attrs.name?.toLowerCase() === name.toLowerCase()) return attrs.content || ''
  }
  return ''
}

function getCanonical(html) {
  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const attrs = attributes(match[0])
    if (attrs.rel?.toLowerCase().split(/\s+/).includes('canonical')) return attrs.href || ''
  }
  return ''
}

function getSchemas(html, label) {
  const parsed = []
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { parsed.push(JSON.parse(match[1])) }
    catch { errors.push(`${label}: invalid JSON-LD`) }
  }
  return parsed
}

function schemaType(value) {
  return Array.isArray(value?.['@type']) ? value['@type'] : [value?.['@type']]
}

const robotsFile = path.join(root, 'robots.txt')
if (!fs.existsSync(robotsFile)) errors.push('robots.txt is missing from static output')
else {
  const robots = fs.readFileSync(robotsFile, 'utf8')
  for (const agent of ['*', 'OAI-SearchBot', 'ChatGPT-User', 'Googlebot', 'YandexBot', 'YandexAdditional', 'YandexAdditionalBot', 'Bingbot', 'PerplexityBot']) {
    const group = robots.split(/\r?\n\s*\r?\n/).find(block => new RegExp(`^User-agent:\\s*${agent === '*' ? '\\*' : agent}\\s*$`, 'im').test(block)) || ''
    if (!group || !/Allow:\s*\//i.test(group)) errors.push(`robots.txt must allow ${agent}`)
  }
  for (const agent of ['GPTBot', 'Google-Extended']) {
    const group = robots.split(/\r?\n\s*\r?\n/).find(block => new RegExp(`^User-agent:\\s*${agent}\\s*$`, 'im').test(block)) || ''
    if (!group || !/Disallow:\s*\//i.test(group)) errors.push(`robots.txt must disallow ${agent} pending the owner's training/grounding decision`)
  }
  if (!/Sitemap:\s*https:\/\/banger\.su\/sitemap\.xml/i.test(robots)) errors.push('robots.txt must reference the production sitemap')
}

const sitemapFile = path.join(root, 'sitemap.xml')
if (!fs.existsSync(sitemapFile)) errors.push('sitemap.xml is missing from static output')
let sitemapUrls = []
if (fs.existsSync(sitemapFile)) {
  const sitemap = fs.readFileSync(sitemapFile, 'utf8')
  sitemapUrls = [...sitemap.matchAll(/<loc>\s*(.*?)\s*<\/loc>/gi)].map(match => match[1].trim())
  const unique = new Set(sitemapUrls)
  if (unique.size !== sitemapUrls.length) errors.push('sitemap.xml contains duplicate URLs')
  for (const rawUrl of sitemapUrls) {
    try {
      const url = new URL(rawUrl)
      if (url.origin !== 'https://banger.su') errors.push(`sitemap URL is not on production host: ${rawUrl}`)
      if (url.pathname.includes('/NEW-SITE-BANI')) errors.push(`test path leaked into sitemap: ${rawUrl}`)
      const route = url.pathname === '/' ? '/' : url.pathname.replace(/\/$/, '')
      const html = htmlByRoute.get(route)
      if (!html) { errors.push(`sitemap route has no exported page: ${route}`); continue }
      if (mode === 'production' && /\bnoindex\b/i.test(getMeta(html, 'robots'))) errors.push(`indexable sitemap route has noindex: ${route}`)
      const canonical = getCanonical(html)
      if (!canonical) errors.push(`sitemap route has no canonical: ${route}`)
      else {
        const canonicalUrl = new URL(canonical)
        const expectedPath = url.pathname.replace(/\/$/, '') || '/'
        const canonicalPath = canonicalUrl.pathname.replace(/\/$/, '') || '/'
        if (canonicalUrl.origin !== url.origin || canonicalPath !== expectedPath) errors.push(`canonical mismatch on ${route}: ${canonical}`)
      }
    } catch { errors.push(`invalid sitemap URL: ${rawUrl}`) }
  }
}

const productUrls = sitemapUrls.filter(rawUrl => {
  try { return new URL(rawUrl).pathname.startsWith('/banya/') } catch { return false }
})
if (productUrls.length !== 14) errors.push(`Expected 14 published bath pages in sitemap, found ${productUrls.length}`)
if (sitemapUrls.some(rawUrl => { try { return new URL(rawUrl).pathname.startsWith('/dom/') } catch { return false } })) {
  errors.push('The current approved catalog has no published home models; remove stale house pages from sitemap')
}

let productSchemaCount = 0
let organizationCount = 0
let websiteCount = 0
let articleCount = 0
let breadcrumbCount = 0
for (const { relative, route } of htmlFiles) {
  const html = fs.readFileSync(path.join(root, relative), 'utf8')
  if (mode === 'test' && !/\bnoindex\b/i.test(getMeta(html, 'robots'))) errors.push(`${relative}: test page is missing meta robots noindex`)
  if (html.includes('morzzes.github.io') || html.includes('/NEW-SITE-BANI/https://')) errors.push(`${relative}: test deployment host/path leaked into content`)
  const canonical = getCanonical(html)
  if (canonical) {
    try {
      const url = new URL(canonical)
      if (url.origin !== 'https://banger.su') errors.push(`${relative}: canonical must point to banger.su`)
      if (url.pathname.includes('/NEW-SITE-BANI')) errors.push(`${relative}: test basePath leaked into canonical`)
    } catch { errors.push(`${relative}: canonical is not an absolute URL`) }
  } else if (route !== '/404') errors.push(`${relative}: canonical is missing`)

  if (mode === 'production' && /\bnoindex\b/i.test(getMeta(html, 'robots')) && sitemapUrls.some(rawUrl => {
    try { return new URL(rawUrl).pathname.replace(/\/$/, '') === route.replace(/\/$/, '') } catch { return false }
  })) errors.push(`${relative}: noindex leaked onto an indexable sitemap page`)

  const schemas = getSchemas(html, relative).flatMap(schema => schema['@graph'] || [schema])
  for (const schema of schemas) {
    const types = schemaType(schema)
    if (types.includes('Organization')) organizationCount++
    if (types.includes('WebSite')) websiteCount++
    if (types.includes('Article') || types.includes('BlogPosting')) articleCount++
    if (types.includes('BreadcrumbList')) breadcrumbCount++
    if (!types.includes('Product')) continue
    productSchemaCount++
    const offer = Array.isArray(schema.offers) ? schema.offers[0] : schema.offers
    const visibleBasePrice = Number(html.match(/data-model-base-price=["'](\d+)["']/i)?.[1])
    if (!schema.name || !schema.sku || !schema.image?.length) errors.push(`${relative}: Product schema lacks name, SKU, or image`)
    if (!offer || offer['@type'] !== 'Offer' || offer.priceCurrency !== 'RUB') errors.push(`${relative}: Product schema lacks a RUB Offer`)
    if (!Number.isFinite(Number(offer?.price)) || Number(offer.price) !== visibleBasePrice) errors.push(`${relative}: Offer price differs from the visible calculator base price`)
    if (offer?.availability || schema.aggregateRating || schema.review) errors.push(`${relative}: unsupported availability, rating, or review data must not be added`)
    const breadcrumb = schemas.find(item => schemaType(item).includes('BreadcrumbList'))
    if (!breadcrumb || breadcrumb.itemListElement?.length !== 3) errors.push(`${relative}: Product page needs a three-level BreadcrumbList`)
  }
}

if (!organizationCount) errors.push('Organization JSON-LD is missing')
if (!websiteCount) errors.push('WebSite JSON-LD is missing')
if (productSchemaCount !== 14) errors.push(`Expected 14 Product schemas, found ${productSchemaCount}`)
if (articleCount < 1) errors.push('Article/BlogPosting JSON-LD is missing')
if (breadcrumbCount < 14) errors.push(`Expected product breadcrumbs in JSON-LD, found ${breadcrumbCount}`)

const releaseFile = path.join(root, 'release.json')
try {
  const release = JSON.parse(fs.readFileSync(releaseFile, 'utf8'))
  if (release.basePath !== expectedBasePath) errors.push(`${mode} release.json has an incorrect basePath`)
  if (release.geoSchemaVersion !== 1) errors.push(`${mode} release.json does not identify the validated structured-data schema version`)
  if (release.crawlerPolicyVersion !== 1) errors.push(`${mode} release.json does not identify the crawler policy version`)
  if (mode === 'test') {
    for (const key of ['onlineLeads', 'analytics', 'webvisor', 'clickmap', 'linkmap']) if (release[key] !== false) errors.push(`GitHub Pages release.json must keep ${key}=false`)
  }
} catch { errors.push(`${mode} release.json is missing or invalid`) }

console.log(JSON.stringify({ mode, output: path.relative(process.cwd(), root), htmlPages: htmlFiles.length, sitemapUrls: sitemapUrls.length, publishedBaths: productUrls.length, productSchemas: productSchemaCount, organizationSchemas: organizationCount, websiteSchemas: websiteCount, articleSchemas: articleCount, breadcrumbs: breadcrumbCount, basePath: expectedBasePath, errors }, null, 2))
if (errors.length) process.exitCode = 1
