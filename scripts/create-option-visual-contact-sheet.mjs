import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
import sharp from 'sharp'

function load(file) {
  const exports = {}
  const result = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } })
  vm.runInNewContext(result.outputText, { exports, require: () => { throw new Error('Unexpected module') } })
  return exports
}
const { additionalOptions } = load('src/data/options.ts')
const { optionGuidance } = load('src/data/option-guidance.ts')
const items = additionalOptions.filter(option => optionGuidance[option.id]?.image)
const columns = 5, tileW = 500, tileH = 392, imageW = 480, imageH = 360
const composites = []
for (let index = 0; index < items.length; index++) {
  const option = items[index], guidance = optionGuidance[option.id]
  const source = `public${guidance.image}`
  const image = await sharp(source).resize(imageW, imageH, { fit: 'contain', background: '#f5f3ee' }).png().toBuffer()
  const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const label = `<svg width="${tileW}" height="${tileH}"><rect x="0" y="367" width="${tileW}" height="25" fill="#fff"/><rect x="3" y="3" width="${tileW-6}" height="${tileH-6}" rx="8" fill="none" stroke="#d6d2ca" stroke-width="2"/><text x="12" y="388" textLength="476" lengthAdjust="spacingAndGlyphs" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#14242f">${esc(option.name)}</text><text x="12" y="359" font-family="Arial, sans-serif" font-size="15" fill="#66737b">${esc(option.id)} · ${esc(guidance.visualKind ?? 'diagram')}</text></svg>`
  const left = (index % columns) * tileW + 5
  const top = Math.floor(index / columns) * tileH + 5
  composites.push({ input: image, left: left + 10, top: top + 6 })
  composites.push({ input: Buffer.from(label), left, top })
}
const root = ['D:', String.fromCharCode(92), 'Максим', String.fromCharCode(92), 'Memory', String.fromCharCode(92), 'Projects', String.fromCharCode(92), 'BANGER.SU', String.fromCharCode(92), 'Work', String.fromCharCode(92), '2026-11-28', String.fromCharCode(92), 'Options-visual-update'].join('')
const rows = Math.ceil(items.length / columns)
await sharp({ create: { width: columns * tileW, height: rows * tileH, channels: 3, background: '#e9e6df' } }).composite(composites).jpeg({ quality: 93, chromaSubsampling: '4:4:4' }).toFile(`${root}${String.fromCharCode(92)}evidence${String.fromCharCode(92)}options-contact-sheet-highres.jpg`)
console.log(`Saved ${items.length} mapped option images to Memory contact sheet`)
