import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import ts from 'typescript'
import sharp from 'sharp'

const jsx = (type, props) => ({ type, props })
const nodes = node => !node || typeof node !== 'object' ? [] : [node, ...[node.props?.children].flat(Infinity).flatMap(nodes)]
const content = node => typeof node === 'string' || typeof node === 'number' ? String(node) : !node || typeof node !== 'object' ? '' : [node.props?.children].flat(Infinity).map(content).join(' ')
let catalogCardGalleryModule
function load(file, requireModule = id => { throw new Error(`Unexpected dependency: ${id}`) }, scope = {}, sourceText) {
  const exports = {}
  const result = ts.transpileModule(sourceText ?? fs.readFileSync(file, 'utf8'), { reportDiagnostics: true, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX } })
  assert.equal(result.diagnostics?.length, 0, `Syntax diagnostics: ${file}`)
  vm.runInNewContext(result.outputText, { exports, require: requireModule, ...scope })
  return exports
}
const options = load('src/data/options.ts')
const guidance = load('src/data/option-guidance.ts')
const catalog = load('src/data/index.ts')
const configuration = load('src/data/model-configuration.ts')
const allOptions = options.additionalOptions.filter(option => option.enabled)
// Compose the fixed historical baseline and exact approved option fixture audit.
// Never reset the baseline to HEAD or silently accept current source prices.
const runGuard = script => execFileSync(process.execPath, [script], { encoding: 'utf8' }).trim()
const priceAudit = JSON.parse(runGuard('scripts/verify-price-update.mjs'))
assert.equal(priceAudit.status, 'PASS')
assert.deepEqual(priceAudit.errors, [])
assert.equal(priceAudit.counts.models, 31)
assert.equal(priceAudit.counts.alternativePrices, 4, 'Only four retained house price variants remain; all 17 banya-from-timber variants are retired')
assert.equal(priceAudit.counts.retiredBrusPriceVariants, 17)
assert.equal(priceAudit.counts.paidOptions, 41)
assert.equal(priceAudit.counts.unpricedOptions, 5)
assert.equal(priceAudit.counts.totalOptions, 49)
assert.equal(priceAudit.counts.enabledOptions, 48)
console.log('PASS: fixed-baseline prices for 31 models / 4 retained variants; 17 banya-from-timber variants retired; 41 active paid options')
console.log(runGuard('scripts/verify-article-refresh-20261126.mjs'))
assert.equal(catalog.articles.length, 28, 'all 28 current articles are included in the price/catalog gate')
console.log(runGuard('scripts/verify-equipment-configurator.mjs'))
console.log(runGuard('scripts/check-approved-option-calculations.mjs'))
assert.equal(catalog.saunas.length + catalog.homes.length, 31)
assert.equal(options.additionalOptions.length, 49)
assert.equal(allOptions.length, 48)
assert.equal(new Set(options.additionalOptions.map(option => option.id)).size, 49)
assert.equal(allOptions.filter(option => option.salePrice > 0).length, 41)
assert.equal(allOptions.filter(option => option.salePrice === null).length, 5)
assert.deepEqual(Array.from(allOptions.filter(option => option.salePrice === 0), option => option.id), ['exterior-imitation-board', 'ermak-base'])
assert.equal(options.additionalOptions.filter(option => option.salePrice > 0).length, 42)
assert.deepEqual(Array.from(options.additionalOptions.filter(option => !option.enabled), option => option.id), ['steam-gun'])
const pendingImageIds = new Set([
  'ermak', 'ermak-base', 'ermak-16-ps', 'ermak-16-premium-steel', 'ermak-16-premium-cast-iron',
  'wc', 'guard', 'furniture', 'external-light', 'stove-fireproof-boards',
])
const imagePaths = []
for (const option of allOptions) {
  const help = guidance.optionGuidance[option.id]
  assert(help?.explanation && help.notes && help.caption, `Missing help: ${option.id}`)
  if (pendingImageIds.has(option.id)) {
    assert.equal(help.image, undefined, `${option.id}: no unapproved placeholder/photo may be published as an exact product image`)
    assert.equal(help.visualKind, 'pending')
    if (option.id.startsWith('ermak')) assert.match(help.caption, /Фото точной/)
    else if (option.id === 'wc') assert.match(help.caption, /раковину.*ожидает подтверждения владельца/)
    else if (option.id === 'guard') assert.match(help.caption, /ограждения печи.*ожидает подтверждения владельца/)
    else if (option.id === 'furniture') assert.match(help.caption, /дополнительной мебели.*ожидает подтверждения состава/)
    else if (option.id === 'external-light') assert.match(help.caption, /отложена до подтверждения состава/)
    else if (option.id === 'stove-fireproof-boards') assert.match(help.caption, /защиты печного узла.*ожидает подтверждения владельца/)
    continue
  }
  assert(help.image, `Missing option image: ${option.id}`)
  imagePaths.push(help.image)
  const absoluteImage = `public${help.image}`
  assert(fs.existsSync(absoluteImage), `Missing guidance image: ${option.id}`)
  if (help.image.endsWith('.svg')) {
    const diagram = fs.readFileSync(absoluteImage, 'utf8')
    assert(diagram.includes('<svg') && diagram.includes('viewBox='), `Invalid SVG diagram: ${option.id}`)
  } else {
    const meta = await sharp(absoluteImage).metadata()
    assert.equal(meta.format, 'webp', `${option.id}: option visual must be WebP`)
    assert.equal(meta.width, 832, option.id + ': option visual width')
    assert.equal(meta.height, 624, option.id + ': option visual height')
  }
}
assert.equal(imagePaths.length, 38, '38 selectable options have unique approved or neutral visuals; 10 unconfirmed real-world visuals remain withheld')
assert.equal(new Set(imagePaths).size, imagePaths.length, 'Option illustrations must not reuse the same image path')
for (const [id, file] of Object.entries({ 'exterior-imitation-board': 'exterior-imitation-board.webp', 'exterior-blockhouse': 'exterior-blockhouse.webp', 'exterior-profile-sheet': 'exterior-profile-sheet.webp' })) {
  const visual = guidance.optionGuidance[id]
  assert.equal(visual.image, `/images/options/guidance/${file}`, `${id}: uses the approved temporary material illustration`)
  assert.equal(visual.visualKind, 'illustration', `${id}: temporary generated asset is labeled as an illustration`)
  assert.match(visual.caption, /Иллюстрация материала/)
}
assert.match(guidance.optionGuidance.floor.caption, /Фото-пример проливного пола/)

let state = [], hook = 0
const react = {
  useState: initial => { const index = hook++; return [state[index] ?? initial, next => { state[index] = typeof next === 'function' ? next(state[index] ?? initial) : next }] },
  useRef: value => ({ current: value }), useMemo: fn => fn(), useEffect: () => {},
}
const styles = { default: new Proxy({}, { get: (_, key) => String(key) }) }
const sitePath = load('src/lib/site-path.ts', undefined, { process: { env: {} } })
const imageHelper = load('src/lib/catalog-image.ts', id => { assert.equal(id, '@/lib/site-path'); return sitePath })
const catalogFilters = load('src/lib/catalog-filters.ts')
function shared(id) {
  if (id === 'react') return react
  if (id === 'react/jsx-runtime') return { jsx, jsxs: jsx }
  if (id === 'react-dom') return { createPortal: node => node }
  if (id === 'next/image') return { default: 'image' }
  if (id === 'next/link') return { default: 'link' }
  if (id === 'next/navigation') return { useSearchParams: () => new URLSearchParams() }
  if (id === 'lucide-react') return new Proxy({}, { get: (_, key) => key })
  if (id === 'clsx') return { default: (...items) => items.filter(Boolean).join(' ') }
  if (id === '@/data') return catalog
  if (id === '@/data/options') return options
  if (id === '@/data/option-guidance') return guidance
  if (id === '@/data/model-configuration') return configuration
  if (id === '@/lib/site-path') return sitePath
  if (id === '@/lib/catalog-filters') return catalogFilters
  if (id === '@/lib/catalog-image') return imageHelper
  if (id === '@/lib/catalog-labels') return { modelCountWord: () => 'моделей', catalogPriceLabel: () => 'Базовая комплектация' }
  if (id === '@/lib/equipment-selection') return { isExteriorFinishOption: value => value.startsWith('exterior-') }
  if (id.endsWith('.module.css')) return styles
  if (id === '@/components/catalog/SaunaCard') return { SaunaCard: 'sauna-card' }
  if (id === '@/components/catalog/HomeCard') return { HomeCard: 'home-card' }
  if (id === '@/components/catalog/ProductDecisionTools') return { ProductDecisionTools: 'decision-tools' }
  if (id === './CatalogCardGallery') return catalogCardGalleryModule ?? { CatalogCardGallery: 'catalog-card-gallery' }
  if (id === './ModelViewCount') return { ModelViewCount: 'model-view-count' }
  throw new Error(`Unexpected UI dependency: ${id}`)
}
// The configurator guard above drives the current parent component. Also render
// its real option child independently to preserve help/label/image coverage.
const { ConfigurationOption, OptionImagePreview } = load('src/components/catalog/ConfigurationOption.tsx', shared)
for (const option of allOptions) {
  let toggles = 0
  const inputId = `audit-${option.id}`
  const rendered = nodes(ConfigurationOption({ option, checked: false, inputId, price: 'audit', onToggle: () => toggles++ }))
  const label = rendered.find(node => node.type === 'label' && node.props.className === 'toggle')
  const input = rendered.find(node => node.type === 'input')
  assert.equal(label.props.htmlFor, inputId)
  assert.equal(input.props.id, inputId)
  assert.equal(input.props['aria-labelledby'], `${inputId}-name`)
  assert(content(rendered.find(node => node.props?.id === `${inputId}-name`)).includes(option.name))
  const previewElement = rendered.find(node => node.type === OptionImagePreview)
  const imagePath = guidance.optionGuidance[option.id]?.image
  if (imagePath) {
    assert(previewElement, `${option.id}: image preview is available`)
    assert(!nodes(label).includes(previewElement), `${option.id}: preview button must not be nested in a selection label`)
    state = []; hook = 0
    const preview = nodes(OptionImagePreview(previewElement.props))
    const zoomButton = preview.find(node => node.type === 'button' && node.props['aria-label']?.startsWith('Увеличить изображение'))
    const closeButton = preview.find(node => node.type === 'button' && node.props['aria-label'] === 'Закрыть изображение')
    const dialog = preview.find(node => node.type === 'dialog')
    const images = preview.filter(node => node.type === 'image')
    assert.equal(zoomButton?.props.type, 'button', `${option.id}: image zoom control is not a submit control`)
    assert(closeButton && dialog?.props['aria-label'], `${option.id}: modal has an accessible close control`)
    assert(images.some(node => String(node.props.src).includes(imagePath.replace(/^\//, ''))), `${option.id}: lightbox loads the assigned image`)
    zoomButton.props.onClick()
    assert.equal(state[0], true, `${option.id}: thumbnail opens the image preview`)
    assert.equal(toggles, 0, `${option.id}: opening a preview does not toggle the paid option`)
    closeButton.props.onClick()
    assert.equal(state[0], false, `${option.id}: close control dismisses the preview`)
  } else {
    assert.equal(previewElement, undefined, `${option.id}: pending model photo is not shown as a generic image`)
  }
  input.props.onChange()
  assert.equal(toggles, 1, `${option.id}: real option control forwards selection`)
}

for (const [kind, source, cardType] of [['bani', catalog.publishedSaunas, 'sauna-card'], ['doma', catalog.publishedHomes, 'home-card']]) {
  state = []; hook = 0
  const page = load(`src/app/katalog/${kind}/page.tsx`, shared).default
  const renderPage = () => { hook = 0; return nodes(page()) }
  if (source.length === 0) {
    const rendered = renderPage()
    assert.equal(rendered.some(node => node.type === 'decision-tools'), false, `${kind}: hidden/unpublished models must not receive public comparison controls`)
    assert.equal(rendered.some(node => node.type === cardType), false, `${kind}: hidden/unpublished models must not appear as public cards`)
    continue
  }
  for (const product of source.slice(0, 5)) {
    const decisionTools = renderPage().find(node => node.type === 'decision-tools')
    assert(decisionTools, `${kind}: comparison component is present in catalog filters`)
    decisionTools.props.onToggleCompare(product.id)
  }
  assert.equal(renderPage().find(node => node.type === 'decision-tools').props.selectedIds.length, 4, `${kind}: fifth model blocked`)
  assert(renderPage().filter(node => node.type === cardType).every(node => node.props.compareDisabled), `${kind}: unselected controls disabled at limit`)
  renderPage().find(node => node.type === 'decision-tools').props.onToggleCompare(source[1].id)
  assert.equal(renderPage().find(node => node.type === 'decision-tools').props.selectedIds.length, 3)
  assert(renderPage().filter(node => node.type === cardType).every(node => !node.props.compareDisabled), `${kind}: controls enabled after removal`)
  assert(renderPage().some(node => node.props?.className?.includes('grid gap-4 sm:grid-cols-2')), `${kind}: responsive two-column model grid`)
}

state = [true]; hook = 0
const removed = []
const compare = load('src/components/catalog/ProductDecisionTools.tsx', shared, { document: { body: {} }, requestAnimationFrame: callback => callback() })
const compared = [catalog.saunas[0], catalog.saunas[9], catalog.saunas[18], catalog.saunas.find(product => product.id === 'bg-28')]
const dialog = nodes(compare.ProductDecisionTools({ kind: 'bani', products: catalog.saunas, selectedIds: compared.map(product => product.id), onToggleCompare: id => removed.push(id) }))
assert.equal(dialog.filter(node => node.type === 'table').length, 1)
assert.equal(nodes(dialog.find(node => node.type === 'thead')).filter(node => node.type === 'tr').length, 1)
const columnHeaders = nodes(dialog.find(node => node.type === 'thead')).filter(node => node.type === 'th')
assert.equal(columnHeaders.length, 5, 'One parameter column + four actual selected models')
assert(columnHeaders.every(node => node.props.scope === 'col'), 'Column headers have column scope')
assert(dialog.some(node => node.type === 'caption'), 'Comparison table has an accessible caption')
assert(dialog.some(node => node.props?.role === 'dialog' && node.props['aria-modal'] === 'true'))
for (const row of nodes(dialog.find(node => node.type === 'tbody')).filter(node => node.type === 'tr')) {
  const cells = nodes(row).filter(node => node.type === 'td')
  const header = nodes(row).find(node => node.type === 'th')
  assert.equal(header?.props.scope, 'row')
  assert.equal(cells.length, compared.length, `${content(header)}: one cell per selected model`)
  if (content(header) === 'Подробнее') continue
  const different = new Set(cells.map(content)).size > 1
  assert(cells.every(node => (node.props.className === 'different') === different), `${content(header)}: only differing values highlighted`)
}
assert.equal(dialog.filter(node => node.type === 'image').length, 4)
assert.deepEqual(dialog.filter(node => node.type === 'image').map(node => node.props.src), compared.map(product => imageHelper.catalogCardImage(product.image)))
assert(content(dialog.find(node => node.type === 'tbody')).includes('Минеральная вата ISOVER или URSA, 100 мм'))
assert.doesNotMatch(content(dialog.find(node => node.type === 'tbody')), /ROCKWOOL/i)
for (const product of compared) {
  assert(content(dialog.find(node => node.type === 'thead')).includes(product.name))
  dialog.find(node => node.type === 'button' && node.props['aria-label'] === `Убрать из сравнения: ${product.name}, ${product.article ?? product.id}`).props.onClick()
}
assert.deepEqual(removed, compared.map(product => product.id))
assert(dialog.some(node => node.type === 'td' && node.props.className === 'different'), 'Differing rows highlighted')
catalogCardGalleryModule = load('src/components/catalog/CatalogCardGallery.tsx', shared)
for (const [component, key, product] of [['SaunaCard', 'sauna', catalog.saunas[0]], ['HomeCard', 'home', catalog.homes[0]]]) {
  const card = load(`src/components/catalog/${component}.tsx`, shared)[component]
  const rendered = nodes(card({ [key]: product, bestSeller: true }))
  assert.equal(rendered[0].props.className, 'wrapper')
  assert(rendered.find(node => node.type === 'link' && node.props.className?.includes('contentLink')), `${component}: model title/content links to the model page`)
  const footerClass = component === 'SaunaCard' ? 'saunaFooter' : 'footer'
  for (const className of ['card', 'content', footerClass]) assert(rendered.some(node => node.props?.className?.split(' ').includes(className)), `${component}: ${className} stretch chain`)
  const galleryNode = rendered.find(node => node.type === catalogCardGalleryModule.CatalogCardGallery)
  assert(galleryNode, `${component}: the gallery component receives the model image set`)
  assert.equal(galleryNode.props.image, product.image)
  assert.deepEqual(Array.from(galleryNode.props.images), Array.from(product.images))
  state = []; hook = 0
  const gallery = nodes(catalogCardGalleryModule.CatalogCardGallery(galleryNode.props))
  const galleryRegion = gallery.find(node => node.props?.role === 'region')
  assert.equal(galleryRegion?.props['aria-roledescription'], 'карусель фотографий', `${component}: image gallery has accessible carousel semantics`)
  const galleryImage = gallery.find(node => node.type === 'image')
  assert.equal(galleryImage.props.src, imageHelper.catalogCardImage(product.image))
  assert(galleryImage.props.className.includes('galleryImage'))
  const gallerySource = gallery.find(node => node.type === 'source')
  if (/\/model\.(?:png|jpe?g)$/i.test(product.image)) assert.equal(gallerySource?.props.srcSet, imageHelper.catalogCardImage(product.image, 'avif'))
  else assert.equal(gallerySource, undefined, `${component}: AVIF source is emitted only for the standard model image`)
  const slides = Array.from(new Set([product.image, ...product.images].filter(Boolean)))
  if (slides.length > 1) {
    const nextButton = gallery.find(node => node.type === 'button' && node.props['aria-label'] === `Следующее фото ${product.name}`)
    assert(nextButton, `${component}: next-image control exists when there are multiple photos`)
    nextButton.props.onClick()
    hook = 0
    const secondSlide = nodes(catalogCardGalleryModule.CatalogCardGallery(galleryNode.props))
    assert.equal(secondSlide.find(node => node.type === 'image').props.src, imageHelper.catalogCardImage(slides[1]), `${component}: next-image control changes the image`)
    const previousButton = secondSlide.find(node => node.type === 'button' && node.props['aria-label'] === `Предыдущее фото ${product.name}`)
    previousButton.props.onClick()
    hook = 0
    const firstSlideAgain = nodes(catalogCardGalleryModule.CatalogCardGallery(galleryNode.props))
    assert.equal(firstSlideAgain.find(node => node.type === 'image').props.src, imageHelper.catalogCardImage(slides[0]), `${component}: previous-image control returns to the first image`)
  } else {
    assert.equal(gallery.some(node => node.type === 'button' && /фото/.test(node.props['aria-label'])), false, `${component}: a single-image card has no carousel controls`)
  }
  const compareCard = selected => nodes(card({ [key]: product, compareSelected: selected, compareDisabled: true, onCompare: () => {} })).find(node => node.type === 'button')
  assert.equal(compareCard(false).props.disabled, true, `${component}: unselected model disabled at limit`)
  assert.equal(compareCard(true).props.disabled, false, `${component}: selected model remains removable at limit`)
}
const cardCss = fs.readFileSync('src/components/catalog/CatalogCard.module.css', 'utf8')
for (const [selector, declarations] of [['wrapper', ['height:100%', 'display:flex']], ['card', ['height:100%', 'display:flex', 'flex-direction:column']], ['contentLink', ['display:flex', 'flex:1', 'flex-direction:column']], ['content', ['flex:1', 'display:flex', 'flex-direction:column']], ['footer', ['margin-top:auto']], ['saunaFooter', ['margin-top:auto']]]) {
  const rule = cardCss.match(new RegExp(`\\.${selector}\\{([^}]+)\\}`))?.[1]
  assert(rule, `Missing card CSS rule: ${selector}`)
  for (const declaration of declarations) assert(rule.split(';').includes(declaration), `${selector}: ${declaration}`)
}
console.log('PASS: 49 options total / 48 selectable / 41 active paid; five prices pending and two included zero-price items; 38 connected option visuals, with confirmation-dependent product photos withheld; fixed-baseline prices, 28 articles, canonical calculations, selection/reset/contact/clipboard/storage guards; catalog compare interactions, model images, 100-mm base rows and cards. Browser layout, focus trap and themes require live QA.')
