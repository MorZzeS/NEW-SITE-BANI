import fs from 'node:fs'
import path from 'node:path'

if (process.env.SITE_MODE !== 'test') throw new Error('Refusing to prefix a non-test build')
const root = 'dist'
const prefix = '/NEW-SITE-BANI'
let updated = 0

function rewrite(content) {
  return content
    .replace(/(["'])\/(images\/[^"']*|favicon\.ico(?:[?#][^"']*)?|icon\.svg(?:[?#][^"']*)?|icon-\d+\.png(?:[?#][^"']*)?|apple-touch-icon\.png(?:[?#][^"']*)?)\1/g,
      (whole, quote, value) => `${quote}${prefix}/${value}${quote}`)
    .replace(/url\(\s*(["']?)\/(images\/[^)'"\s]+)\1\s*\)/g,
      (whole, quote, value) => `url(${quote}${prefix}/${value}${quote})`)
}

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(file)
    else if (/\.(?:html|css|js)$/.test(entry.name)) {
      const before = fs.readFileSync(file, 'utf8')
      const after = rewrite(before)
      if (before !== after) { fs.writeFileSync(file, after); updated++ }
    }
  }
}

walk(root)
console.log(`Prefixed test asset paths in ${updated} exported files (${prefix}).`)
