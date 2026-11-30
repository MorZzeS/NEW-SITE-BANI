import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const config = require('../next.config.js')
const mode = process.argv[2] || process.env.SITE_MODE || 'production'
if (!['test', 'production'].includes(mode)) throw new Error('Expected environment: test or production')

const dist = config.distDir || 'dist'
const prefix = mode === 'test' ? '/NEW-SITE-BANI' : ''
const errors = []
const pages = []
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(file)
    else if (entry.name.endsWith('.html')) pages.push(file)
  }
}
if (!fs.existsSync(dist)) throw new Error(`Build output not found: ${dist}`)
walk(dist)
if (!pages.length) errors.push('No exported HTML pages found')
if ((config.basePath || '') !== prefix) errors.push(`Unexpected basePath for ${mode}: ${config.basePath || '(empty)'}`)
if (mode === 'test' && config.assetPrefix !== prefix) errors.push(`Test assetPrefix must be ${prefix}`)
if (mode === 'production' && config.assetPrefix) errors.push(`Production assetPrefix must be empty`)

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8')
  const rel = path.relative(dist, file)
  const modeMarker = `data-site-mode="${mode}"`
  if (!html.includes('<html id="__next_error__"') && !html.includes(modeMarker)) errors.push(`${rel}: missing ${modeMarker}`)
  const robots = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"[^>]*>/i)?.[1] || ''
  if (mode === 'test' && !/\bnoindex\b/i.test(robots)) errors.push(`${rel}: test page is missing meta robots noindex`)
  if (mode === 'production') {
    const intentionallyNoindex = rel === 'katalog.html' || rel === '404.html' || rel.startsWith(`model-sheet${path.sep}`)
    if (/\bnoindex\b/i.test(robots) && !intentionallyNoindex) errors.push(`${rel}: unexpected noindex in production build`)
    if (rel === 'index.html' && !/\bindex\b/i.test(robots)) errors.push(`${rel}: production homepage must remain indexable`)
  }
  if (rel !== '404.html') {
    const canonicalTag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0]
    const canonical = canonicalTag && canonicalTag.match(/\bhref=["']([^"']+)["']/i)?.[1]
    if (!canonical) errors.push(`${rel}: canonical is missing`)
    else {
      try {
        const canonicalUrl = new URL(canonical)
        if (canonicalUrl.origin !== 'https://banger.su') errors.push(`${rel}: canonical must point to production banger.su`)
        if (canonicalUrl.pathname.includes('/NEW-SITE-BANI/')) errors.push(`${rel}: canonical contains test basePath`)
      } catch { errors.push(`${rel}: canonical is not an absolute URL`) }
    }
  }
  if (/morzzes\.github\.io/i.test(html)) errors.push(`${rel}: test host leaked into page`)
  for (const tag of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(tag[1]) } catch { errors.push(`${rel}: invalid JSON-LD`) }
  }
  for (const match of html.matchAll(/\b(?:href|src|poster|srcset)="([^"]+)"/gi)) {
    const value = match[1].replaceAll('&amp;', '&')
    if (!value.startsWith('/') || value.startsWith('//')) continue
    if (prefix && !value.startsWith(`${prefix}/`) && value !== prefix) {
      // Canonical path references are absolute and never enter this branch.
      errors.push(`${rel}: path is missing test basePath: ${value}`)
    }
    if (!prefix && value.startsWith('/NEW-SITE-BANI/')) errors.push(`${rel}: test basePath leaked into production`)
  }
}

const robotsFile = path.join(dist, 'robots.txt')
if (!fs.existsSync(robotsFile)) errors.push('robots.txt is missing')
else {
  const robots = fs.readFileSync(robotsFile, 'utf8')
  if (!/User-agent:\s*\*/i.test(robots) || !/Allow:\s*\//i.test(robots)) errors.push('robots.txt must allow general crawling')
  if (!/User-agent:\s*GPTBot[\s\S]*?Disallow:\s*\//i.test(robots)) errors.push('robots.txt must keep GPTBot training access disabled')
  if (!/User-agent:\s*Google-Extended[\s\S]*?Disallow:\s*\//i.test(robots)) errors.push('robots.txt must keep Google-Extended access disabled')
}
const sitemapFile = path.join(dist, 'sitemap.xml')
if (!fs.existsSync(sitemapFile)) errors.push('sitemap.xml is missing')
else {
  const sitemap = fs.readFileSync(sitemapFile, 'utf8')
  if (/<loc>https?:\/\/(?!banger\.su(?:\/|<))/.test(sitemap)) errors.push('sitemap contains a non-production host')
  if (/morzzes\.github\.io|NEW-SITE-BANI/.test(sitemap)) errors.push('sitemap contains a test host/path')
}

console.log(JSON.stringify({ environment: mode, pages: pages.length, basePath: config.basePath || '', errors }, null, 2))
if (errors.length) process.exitCode = 1
