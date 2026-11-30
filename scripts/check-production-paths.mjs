import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const config = require('../next.config.js')
const mode = process.env.SITE_MODE === 'test' ? 'test' : 'production'
const errors = []
let files = 0
if (mode === 'production' && (config.basePath || config.assetPrefix)) errors.push('Production config must serve from the domain root')
if (mode === 'test' && (config.basePath !== '/NEW-SITE-BANI' || config.assetPrefix !== '/NEW-SITE-BANI')) errors.push('Test config must use the GitHub Pages project path')
function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) scan(file)
    else if (/\.(?:html|css|js|ts|tsx|xml|txt)$/.test(entry.name)) {
      files++
      const text = fs.readFileSync(file, 'utf8')
      if (mode === 'production' && /morzzes\.github\.io/.test(text)) errors.push(`${file}: test host leaked into production`)
      if (mode === 'production' && entry.name.endsWith('.html') && /\/NEW-SITE-BANI\//.test(text)) errors.push(`${file}: test basePath leaked into production`)
      if (dir.startsWith(config.distDir) && entry.name.endsWith('.css')) {
        for (const match of text.matchAll(/url\((['"]?)([^)'"\s]+)\1\)/g)) {
          const url = match[2]
          if (/^(data:|https?:|#)/.test(url)) continue
          const localUrl = config.basePath && url.startsWith(config.basePath + '/') ? url.slice(config.basePath.length) : url
          const target = localUrl.startsWith('/') ? path.join(config.distDir, localUrl) : path.resolve(path.dirname(file), localUrl)
          if (!fs.existsSync(target.split(/[?#]/)[0])) errors.push(`${file}: missing CSS resource ${url}`)
        }
      }
    }
  }
}
scan('src')
scan(config.distDir)
console.log(JSON.stringify({ productionPathAudit: errors.length ? 'FAIL' : 'PASS', files, errors }, null, 2))
if (errors.length) process.exitCode = 1
