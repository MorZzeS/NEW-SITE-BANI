import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import ts from 'typescript'
import sharp from 'sharp'

const jsx = (type, props) => ({ type, props })
const nodes = node => !node || typeof node !== 'object' ? [] : [node, ...[node.props?.children].flat(Infinity).flatMap(nodes)]
function load(file, requireModule = id => { throw new Error(`Unexpected dependency: ${id}`) }, scope = {}) {
  const exports = {}
  const result = ts.transpileModule(fs.readFileSync(file, 'utf8'), { reportDiagnostics: true, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX } })
  assert.equal(result.diagnostics?.length, 0, `Syntax diagnostics: ${file}`)
  vm.runInNewContext(result.outputText, { exports, require: requireModule, ...scope })
  return exports
}

const { additionalOptions } = load('src/data/options.ts')
const { optionGuidance } = load('src/data/option-guidance.ts')
const pendingIds = new Set([
  'ermak', 'ermak-base', 'ermak-16-ps', 'ermak-16-premium-steel', 'ermak-16-premium-cast-iron',
  'wc', 'guard', 'furniture', 'external-light', 'stove-fireproof-boards', 'steam-gun',
])
const imagePaths = []
for (const option of additionalOptions) {
  const help = optionGuidance[option.id]
  assert(help?.explanation && help.notes && help.caption, `Missing option guidance: ${option.id}`)
  if (pendingIds.has(option.id)) {
    assert.equal(help.image, undefined, `${option.id}: no unapproved image may be used`)
    assert.equal(help.visualKind, 'pending', option.id + ': pending state is explicit')
    if (option.id === 'steam-gun') assert.equal(option.enabled, false, 'steam-gun stays disabled pending exact equipment confirmation')
    continue
  }
  assert(help.image, `Missing option image: ${option.id}`)
  imagePaths.push(help.image)
  const absolute = `public${help.image}`
  assert(fs.existsSync(absolute), `Missing image file: ${option.id} -> ${absolute}`)
  if (help.image.endsWith('.svg')) {
    const svg = fs.readFileSync(absolute, 'utf8')
    assert(svg.includes('<svg') && svg.includes('viewBox='), `${option.id}: invalid SVG diagram`)
  } else {
    const metadata = await sharp(absolute).metadata()
    assert.equal(metadata.format, 'webp', `${option.id}: image must be WebP`)
    assert.equal(metadata.width, 832, option.id + ': width')
    assert.equal(metadata.height, 624, option.id + ': height')
  }
}
assert.equal(imagePaths.length, 38, '38 option visuals remain approved and connected')
assert.equal(pendingIds.size, 11, 'Unconfirmed visuals are explicitly withheld')
assert.equal(new Set(imagePaths).size, imagePaths.length, 'Two options must not reuse the same image path')
for (const [id, file] of Object.entries({ 'exterior-imitation-board': 'exterior-imitation-board.webp', 'exterior-blockhouse': 'exterior-blockhouse.webp', 'exterior-profile-sheet': 'exterior-profile-sheet.webp' })) {
  const visual = optionGuidance[id]
  assert.equal(visual.image, `/images/options/guidance/${file}`, `${id}: configured guidance path`)
  assert.equal(visual.visualKind, 'illustration', `${id}: AI generated material must be labeled as illustration`)
  assert.match(visual.caption, /Иллюстрация материала/)
}

let hookState = [], hookIndex = 0
const react = {
  useState: initial => { const index = hookIndex++; return [hookState[index] ?? initial, next => { hookState[index] = typeof next === 'function' ? next(hookState[index] ?? initial) : next }] },
  useRef: value => ({ current: value }), useEffect: () => {},
}
const styles = { default: new Proxy({}, { get: (_, key) => String(key) }) }
const { ConfigurationOption, OptionImagePreview } = load('src/components/catalog/ConfigurationOption.tsx', id => {
  if (id === 'react') return react
  if (id === 'react/jsx-runtime') return { jsx, jsxs: jsx, Fragment: 'fragment' }
  if (id === 'next/image') return { __esModule: true, default: 'image' }
  if (id === 'lucide-react') return new Proxy({}, { get: (_, key) => key })
  if (id === '@/data/option-guidance') return { optionGuidance }
  if (id === '@/data/options') return { additionalOptions }
  if (id === '@/lib/site-path') return { withBasePath: value => value }
  if (id === '@/lib/equipment-selection') return { isExteriorFinishOption: value => value.startsWith('exterior-') }
  if (id.endsWith('.module.css')) return styles
  throw new Error(`Unexpected UI dependency: ${id}`)
})

for (const option of additionalOptions) {
  let toggles = 0
  const id = `verify-${option.id}`
  const rendered = nodes(ConfigurationOption({ option, checked: false, inputId: id, price: 'test', onToggle: () => toggles++ }))
  const toggleLabel = rendered.find(node => node.type === 'label' && node.props.className === 'toggle')
  const input = rendered.find(node => node.type === 'input')
  assert(toggleLabel && input, `${option.id}: selection control is present`)
  const previewNode = rendered.find(node => node.type === OptionImagePreview)
  if (optionGuidance[option.id].image) {
    assert(previewNode, `${option.id}: image preview is available`)
    assert(!nodes(toggleLabel).includes(previewNode), `${option.id}: preview does not select the option`)
    hookState = []; hookIndex = 0
    const preview = nodes(OptionImagePreview(previewNode.props))
    const zoom = preview.find(node => node.type === 'button' && node.props['aria-label']?.startsWith('Увеличить изображение'))
    const close = preview.find(node => node.type === 'button' && node.props['aria-label'] === 'Закрыть изображение')
    const dialog = preview.find(node => node.type === 'dialog')
    assert.equal(zoom?.props.type, 'button')
    assert(close && dialog?.props['aria-label'], `${option.id}: accessible dialog and close control`)
    zoom.props.onClick()
    assert.equal(hookState[0], true, `${option.id}: preview opens`)
    assert.equal(toggles, 0, `${option.id}: opening preview does not change selection`)
    close.props.onClick()
    assert.equal(hookState[0], false, `${option.id}: preview closes`)
  } else {
    assert.equal(previewNode, undefined, option.id + ': text-only item has no false image')
    assert(!rendered.some(node => node.type === 'span' && String(node.props.className).includes('pendingVisual')), option.id + ': no service placeholder is shown')
    const details = rendered.find(node => node.type === 'label' && String(node.props.className).includes('details'))
    assert(details && String(details.props.className).includes('noVisualDetails'), option.id + ': text-only card uses the available width')
    assert(!rendered.some(node => node.type === 'span' && String(node.props.children).includes('ожидает')), option.id + ': no waiting-for-image message appears')
  }
  input.props.onChange()
  assert.equal(toggles, 1, `${option.id}: selection control still works`)
}

console.log(JSON.stringify({ status: 'PASS', options: additionalOptions.length, enabledOptions: additionalOptions.filter(option => option.enabled).length, disabledOptions: additionalOptions.filter(option => !option.enabled).map(option => option.id), uniqueImages: imagePaths.length, withheldProductImages: [...pendingIds] }, null, 2))
