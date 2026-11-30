import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const origin = 'https://banger.su'
const delayMs = Number(process.env.BANGER_MONITOR_DELAY_MS || 1000)
const timeoutMs = 15000
const errors = []
const checkedPages = []
const imageUrls = new Set()
const startedAt = new Date().toISOString()
const execFileAsync = promisify(execFile)
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'banger-monitor-'))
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
async function request(url, method = 'GET') {
  const id = requestNumber++
  const bodyFile = path.join(tempDir, `${id}.body`)
  const headerFile = path.join(tempDir, `${id}.headers`)
  const args = ['--location', '--silent', '--show-error', '--max-time', `${timeoutMs / 1000}`,
    '--user-agent', 'BANGER.SU-Monitor/1.0 (+https://banger.su)', '--dump-header', headerFile, '--output', bodyFile,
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

let robotsText = ''
let sitemapText = ''
try {
  const [home, robots, sitemap] = await Promise.all([
    requestWithRetry(`${origin}/`), requestWithRetry(`${origin}/robots.txt`), requestWithRetry(`${origin}/sitemap.xml`),
  ])
  if (home.status !== 200) errors.push(`Homepage HTTP ${home.status}`)
  const homepage = await home.text()
  if (!/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']https:\/\/banger\.su\/?["']/i.test(homepage)) errors.push('Homepage canonical is missing or does not point to banger.su')
  if (/<meta\b[^>]*\bname=["']robots["'][^>]*\bcontent=["'][^"']*noindex/i.test(homepage)) errors.push('Production homepage has noindex')
  if (robots.status !== 200) errors.push(`robots.txt HTTP ${robots.status}`)
  robotsText = await robots.text()
  if (!/^User-agent:\s*\*\s*$/im.test(robotsText) || !/^Allow:\s*\/\s*$/im.test(robotsText)) errors.push('robots.txt does not allow general crawl')
  if (!/Sitemap:\s*https:\/\/banger\.su\/sitemap\.xml/i.test(robotsText)) errors.push('robots.txt does not link the production sitemap')
  if (sitemap.status !== 200) errors.push(`sitemap.xml HTTP ${sitemap.status}`)
  sitemapText = await sitemap.text()
} catch (error) {
  errors.push(`Initial endpoint request failed: ${error.message}`)
}

const pageUrls = [...new Set([...sitemapText.matchAll(/<loc>\s*(.*?)\s*<\/loc>/gi)]
  .map(match => match[1].trim()).filter(url => url.startsWith(`${origin}/`) || url === origin))]
if (!pageUrls.length) errors.push('Sitemap contains no production URLs')
if (pageUrls.length !== new Set([...sitemapText.matchAll(/<loc>\s*(.*?)\s*<\/loc>/gi)].map(match => match[1].trim())).size) errors.push('Sitemap contains URLs outside banger.su')
if (new Set(pageUrls).size !== pageUrls.length) errors.push('Sitemap contains duplicate URLs')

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
    if (canonical !== url) errors.push(`${url}: canonical mismatch (${canonical || 'missing'})`)
    const robotsTag = body.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0]
    const robotsContent = robotsTag && htmlAttr(robotsTag, 'content')
    if (robotsContent?.toLowerCase().includes('noindex')) errors.push(`${url}: meta robots noindex`)
    for (const match of body.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try { JSON.parse(match[1]) } catch { errors.push(`${url}: invalid JSON-LD`) }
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

// A bounded image sample checks availability while keeping the scheduled crawl gentle.
const imageSample = [...imageUrls].slice(0, 40)
for (const [index, url] of imageSample.entries()) {
  if (index) await pause(delayMs)
  try {
    const response = await requestWithRetry(url, 'HEAD')
    if (!response.ok) errors.push(`${url}: image HTTP ${response.status}`)
  } catch (error) {
    errors.push(`${url}: image request failed (${error.message})`)
  }
}

const report = {
  startedAt,
  origin,
  sitemapPages: pageUrls.length,
  checkedPages: checkedPages.length,
  transientRetries: retryCount,
  imageCandidates: imageUrls.size,
  checkedImages: imageSample.length,
  imagesNotChecked: Math.max(0, imageUrls.size - imageSample.length),
  errors,
}
const markdown = `## BANGER.SU production monitor\n\n- Время UTC: ${startedAt}\n- Sitemap URLs: ${pageUrls.length}; checked HTML pages: ${checkedPages.length}\n- Изображения: проверено ${imageSample.length} из ${imageUrls.size} уникальных кандидатов\n- Ошибки: ${errors.length}\n${errors.length ? `\n${errors.map(error => `- ${error}`).join('\n')}\n` : ''}`
console.log(JSON.stringify(report, null, 2))
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown)
fs.rmSync(tempDir, { recursive: true, force: true })
if (errors.length) process.exitCode = 1
