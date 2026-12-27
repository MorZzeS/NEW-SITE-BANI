import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import vm from 'node:vm'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { APPROVED_FRAME_ONLY_FEATURE_IDS, APPROVED_MODEL_OVERRIDES, MODEL_INCREASE, HOME_MODEL_INCREASE, increasedVariant } from './verify-price-update.mjs'

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const config = require(path.join(root, 'next.config.js'))
const prefix = config.basePath || ''
const dist = path.join(root, config.distDir || 'dist')
const comfortPrices = {"bg-10":612540,"bg-11":640040,"bg-12":673040,"bg-13":678540,"bg-14":634540,"bg-15":799540,"bg-16":640040,"bg-17":678540,"bg-19":640040,"bg-20":678540,"bg-21":799540,"bg-09":563040}
const origin = 'https://banger.su'
const errors = []
const urls = new Set()
const htmlFiles = []
function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const target = path.join(dir, item.name)
    if (item.isDirectory()) walk(target)
    else if (item.name.endsWith('.html')) htmlFiles.push(target)
  }
}
walk(dist)
function resolveFile(url) {
  const relative = decodeURIComponent(url.pathname.slice(prefix.length)).replace(/^\/+/, '')
  const target = path.resolve(dist, relative)
  if (!target.startsWith(dist + path.sep) && target !== dist) return undefined
  return [target, target + '.html', path.join(target, 'index.html')]
    .find((file) => fs.existsSync(file) && fs.statSync(file).isFile())
}
for (const file of htmlFiles) {
  const relative = path.relative(dist, file).replaceAll(path.sep, '/')
  const pagePath = relative === 'index.html' ? '/' : '/' + relative.replace(/\.html$/, '')
  const html = fs.readFileSync(file, 'utf8')
  for (const tag of html.matchAll(/<(?:a|link|img|script|source|iframe|video)\b[^>]*>/gi)) {
    // Canonical metadata intentionally points to the public production domain,
    // while every navigable or loadable local URL in this build uses basePath.
    if (/^<link\b/i.test(tag[0]) && /\brel=["']canonical["']/i.test(tag[0])) continue
    for (const attr of tag[0].matchAll(/\b(href|src|srcset|poster)=["']([^"']+)["']/gi)) {
      const raw = attr[2].replaceAll('&amp;', '&')
      if (/^(?:#|tel:|mailto:|data:|javascript:)/i.test(raw)) continue
      const url = new URL(raw, origin + prefix + pagePath)
      if (url.origin !== origin) continue
      if (prefix && url.pathname !== prefix && !url.pathname.startsWith(prefix + '/')) {
        errors.push(`${relative}: missing basePath: ${raw}`)
        continue
      }
      const target = resolveFile(url)
      if (!target) errors.push(`${relative}: 404: ${raw}`)
      else urls.add(url.pathname)
      if (target && attr[1].toLowerCase() === 'href' && url.hash && target.endsWith('.html')) {
        const id = decodeURIComponent(url.hash.slice(1))
        if (!fs.readFileSync(target, 'utf8').includes(`id="${id}"`)) errors.push(`${relative}: missing anchor ${raw}`)
      }
    }
  }
}
const records = JSON.parse(fs.readFileSync(path.join(root, 'docs/catalog-plan-sources.json'), 'utf8'))
const ts = require('typescript')
const dataExports = {}
const dataJs = ts.transpileModule(fs.readFileSync(path.join(root, 'src/data/index.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
vm.runInNewContext(dataJs, { exports: dataExports })
const models = [...dataExports.saunas, ...dataExports.homes]
const articleRecords = dataExports.articles
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
for (const { slug } of articleRecords) {
  const articlePath = `/poleznoe/${slug}`
  const canonical = `https://banger.su${articlePath}`
  const original = path.join(dist, articlePath + '.html')
  const alias = path.join(dist, articlePath, 'index.html')
  if (!fs.existsSync(alias) || fs.readFileSync(alias, 'utf8') !== fs.readFileSync(original, 'utf8')) errors.push(`${slug}: slash alias differs or is missing`)
  if (!fs.readFileSync(original, 'utf8').includes(`rel="canonical" href="${canonical}"`)) errors.push(`${slug}: noncanonical article metadata`)
  if (sitemap.split(`<loc>${canonical}</loc>`).length !== 2 || sitemap.includes(`<loc>${canonical}/</loc>`)) errors.push(`${slug}: duplicate or incorrect sitemap URL`)
  urls.add(prefix + articlePath)
  urls.add(prefix + articlePath + '/')
}
for (const file of htmlFiles) {
  if (/href="\/poleznoe\/[^"/?#]+\/(?=["?#])/.test(fs.readFileSync(file, 'utf8'))) errors.push(`${path.relative(dist, file)}: article link has trailing slash`)
}
const homepage = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const publicModels = models.filter(model => model.isPublished !== false)
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8')
  for (const model of models.filter(model => model.isPublished === false)) {
    const route = `/${dataExports.saunas.some(item => item.id === model.id) ? 'banya' : 'dom'}/${model.slug}`
    if (html.includes(`href="${prefix}${route}"`)) errors.push(`${path.relative(dist, file)}: hidden model offered ${model.id}`)
    if (sitemap.includes(`<loc>https://banger.su${route}</loc>`)) errors.push(`${model.id}: hidden model remains in sitemap`)
  }
  if (path.relative(dist, file).replaceAll(path.sep, "/") !== "katalog/doma.html" && !dataExports.publishedHomes.length && [...html.matchAll(/<a\b[^>]*>/g)].some(match => match[0].includes(`href="${prefix}/katalog/doma"`))) errors.push(`${path.relative(dist, file)}: empty house catalog offered`)
}
const directionCounts = [
  ['Мобильные бани Исток', dataExports.saunas.filter(model => model.isPublished !== false).filter(model => model.series === 'Исток').length],
  ['Бани Скандинавия', dataExports.saunas.filter(model => model.isPublished !== false).filter(model => ['Скандинавия', 'Север'].includes(model.series)).length],
  ['Бани Барн', dataExports.saunas.filter(model => model.isPublished !== false).filter(model => model.series === 'Барн').length],
  ['Бани и дома Усадьба', dataExports.homes.filter(model => model.isPublished !== false).length],
]
for (const [name, count] of directionCounts) {
  const plain = homepage.replaceAll('<!-- -->', '')
  if (count === 0) { if (plain.includes(`<h3>${name}</h3>`)) errors.push(`hidden direction offered: ${name}`); continue }
  if (!new RegExp(`>${count} (?:модель|модели|моделей)</div><h3[^>]*>${name}</h3>`).test(plain)) errors.push(`homepage direction count mismatch: ${name}`)
}
if (directionCounts.reduce((sum, [, count]) => sum + count, 0) !== publicModels.length) errors.push('catalog directions do not cover all models')
if (models.length !== 31 || new Set(models.map((m) => m.id)).size !== 31 || new Set(models.map((m) => m.slug)).size !== 31) errors.push('model IDs/slugs are not unique 31/31')
if (new Set(records.map((r) => r.model_source_sha256)).size !== 31) errors.push('duplicate catalog main image')
for (const record of records) {
  const card = path.join(dist, record.route + '.html')
  if (!fs.existsSync(card)) { errors.push(`${record.id}: missing card`); continue }
  const html = fs.readFileSync(card, 'utf8')
  const model = models.find((m) => m.id === record.id)
  // Source records retain historical PPT prices; selling prices use the cumulative increase
  // unless the owner's exact model-card price sheet overrides the current model price.
  const expectedIncrease = dataExports.saunas.some((sauna) => sauna.id === record.id) ? MODEL_INCREASE : HOME_MODEL_INCREASE
  const isMobileSauna = dataExports.saunas.some((sauna) => sauna.id === record.id)
  const comfortPrice = comfortPrices[record.id]
  const expectedVariants = comfortPrice ? [] : record.price_variants.filter((variant) => !(isMobileSauna && /брус/i.test(variant))).map((variant) => increasedVariant(variant, expectedIncrease))
  if (JSON.stringify(model?.priceVariants || []) !== JSON.stringify(expectedVariants)) errors.push(`${record.id}: alternative prices differ from owner increase`)
  if (isMobileSauna && (model?.priceVariants || []).some((variant) => /брус/i.test(variant))) errors.push(`${record.id}: bрус execution must not be sold as a price variant for a mobile sauna`)
  const expectedBasePrice = comfortPrice ?? APPROVED_MODEL_OVERRIDES[record.id]?.priceFrom ?? record.priceFrom + expectedIncrease
  if (model?.priceFrom !== expectedBasePrice) errors.push(`${record.id}: base price differs from owner-approved price`)
  if (model?.isPublished === false) {
    if (!html.includes('временно') || !html.includes('noindex') || html.includes('Оставить заявку на эту комплектацию')) errors.push(`${record.id}: hidden route must be unavailable/noindex without ordering`)
    continue
  }
  const priceBlock = html.match(/<section aria-label="Стоимость и варианты исполнения"[^>]*>([\s\S]*?)<\/section>/)?.[1]
  if (!priceBlock) errors.push(`${record.id}: missing price section`)
  const visiblePrice = model && dataExports.formatPrice(model.priceFrom).replace(/\s/g, ' ')
  const visibleText = priceBlock?.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/[\u00a0\u202f\s]+/g, ' ').trim() ?? ''
  const priceLabel = comfortPrice ? 'Комфорт (Раменское)' : 'Стоимость базового исполнения'
  if (!priceBlock?.includes('model-price-primary') || !visibleText.includes(priceLabel) || !visibleText.includes(visiblePrice)) errors.push(`${record.id}: primary price card must show the base-price label and exact catalogue price`)
  if (comfortPrice && (!visibleText.includes('Доставка не входит в стоимость') || visibleText.includes('Доставка учтена'))) errors.push(record.id + ': delivery must be separately quoted')
  for (const variant of expectedVariants) {
    if (!priceBlock?.includes(variant)) errors.push(`${record.id}: alternative price not displayed: ${variant}`)
  }
  for (const field of ['name', 'article', 'size', 'description', 'area']) {
    const approvedDescription = ['bg-19', 'bg-20', 'bg-21'].includes(record.id)
      ? 'Мобильная баня в комплектации «Комфорт» с планировкой по проекту модели.'
      : record[field]
    const expectedValue = field === 'name'
      ? (APPROVED_MODEL_OVERRIDES[record.id]?.name ?? record[field])
      : field === 'description' ? approvedDescription : record[field]
    if (model?.[field] !== expectedValue) errors.push(`${record.id}: data differs from catalog: ${field}`)
  }
  const expectedFeatures = comfortPrice
    ? ['Сухой деревянный каркас 100 мм', 'Утепление ISOVER или URSA, 100 мм', 'Проливной пол в парной', 'Скрытая электропроводка']
    : APPROVED_FRAME_ONLY_FEATURE_IDS.includes(record.id)
    ? record.features.map(feature => feature === 'Каркас 100 мм или брус 90 × 140 мм' ? 'Каркас 100 мм' : feature)
    : (APPROVED_MODEL_OVERRIDES[record.id]?.features ?? record.features)
  if (JSON.stringify(model?.features) !== JSON.stringify(expectedFeatures)) errors.push(`${record.id}: features differ from catalog`)
  const mainAsset = path.join(dist, record.model_asset)
  if (!fs.existsSync(mainAsset)) errors.push(`${record.id}: missing main model asset`)
  else if (crypto.createHash('sha256').update(fs.readFileSync(mainAsset)).digest('hex') !== record.model_source_sha256) errors.push(`${record.id}: main image differs from source slide`)
  if (model?.image !== '/' + record.model_asset || !html.includes('/' + record.model_asset)) errors.push(`${record.id}: wrong main model image`)
  if (record.plan && (model?.floorPlan !== '/' + record.asset || !html.includes('/' + record.asset))) errors.push(`${record.id}: wrong floorPlan`)
  if (!record.plan && model?.floorPlan) errors.push(`${record.id}: artificial plan`)
  for (const item of record.additional_model_images || []) {
    const asset = path.join(dist, item.asset)
    if (!fs.existsSync(asset) || crypto.createHash('sha256').update(fs.readFileSync(asset)).digest('hex') !== item.sha256) errors.push(`${record.id}: wrong owner-supplied photo`)
    if (!html.includes('/' + item.asset)) errors.push(`${record.id}: additional owner photo not connected`)
  }

  if (record.plan) {
    const asset = path.join(dist, record.asset)
    if (!fs.existsSync(asset)) errors.push(`${record.id}: missing plan asset`)
    else if (crypto.createHash('sha256').update(fs.readFileSync(asset)).digest('hex') !== record.source_image_sha256) errors.push(`${record.id}: plan differs from source`)
    if (!html.includes('/' + record.asset)) errors.push(`${record.id}: plan not connected`)
    const plan = html.indexOf('>Галерея модели</h2>')
    const interior = html.search(/>(?:Интерьеры|Варианты внутреннего исполнения)<\/h2>/)
    if (plan === -1) errors.push(`${record.id}: missing model gallery heading`)
    if (interior !== -1 && plan !== -1 && interior < plan) errors.push(`${record.id}: interiors precede plan`)
  } else if (html.includes('/images/plans/' + record.id)) errors.push(`${record.id}: unexpected plan`)
}
const interiors = JSON.parse(fs.readFileSync(path.join(root, 'docs/interior-photo-sources.json'), 'utf8'))
const filterSources = JSON.parse(fs.readFileSync(path.join(root, 'docs/catalog-filter-sources.json'), 'utf8'))
for (const source of filterSources) {
  const model = models.find((m) => m.id === source.id)
  for (const field of ['hasShower', 'hasBathroom', 'hasTerrace']) {
    if (model?.[field] !== source[field]) errors.push(`${source.id}: wrong filter flag ${field}`)
  }
}
for (const item of interiors) {
  const asset = path.join(dist, item.asset)
  if (!fs.existsSync(asset)) errors.push(`missing interior ${item.asset}`)
  else if (crypto.createHash('sha256').update(fs.readFileSync(asset)).digest('hex') !== item.sha256) errors.push(`interior differs from source: ${item.asset}`)
}
for (const record of records) {
  const html = fs.readFileSync(path.join(dist, record.route + '.html'), 'utf8')
  if (/>(?:Планировка|Планировка модели)<\/h2>/.test(html)) errors.push(`${record.id}: duplicate standalone plan section`)
  if (models.find(model => model.id === record.id)?.isPublished !== false && !html.includes('>Варианты внутреннего исполнения</h2>')) errors.push(`${record.id}: missing interiors gallery`)
}
const equipmentHtml = fs.readFileSync(path.join(dist, 'komplektaciya.html'), 'utf8')
if (!equipmentHtml.includes('<h2 id="equipment-base-title">Базовая комплектация Комфорт</h2>') || equipmentHtml.includes('Для моделей с ценой') || equipmentHtml.includes('Проливной пол в парной, скрытая проводка и доставка') || (equipmentHtml.match(/data-base-gift="true"/g) || []).length !== 2 || !equipmentHtml.includes('equipment-option-delivery')) errors.push('equipment: Comfort title, gifts or separately quoted delivery missing')
for (const model of publicModels.filter(item => comfortPrices[item.id])) {
  const html = fs.readFileSync(path.join(dist, 'banya', model.slug + '.html'), 'utf8')
  const delivery = html.match(/<[^>]*data-option-id="delivery"[^>]*>/)?.[0] || ''
  if (!delivery.includes('data-option-price=""') || !delivery.includes('data-option-selectable="true"') || !delivery.includes('data-option-status="available"')) errors.push(model.id + ': delivery must be separately selectable without a fixed tariff')
}
// BG-21 listing must actually show the corrected orange render, without replacing the archived catalog slide.
const webImageMap = JSON.parse(fs.readFileSync(path.join(root, '.cache/web-images.json'), 'utf8'))
const bg21Corrected = '/images/catalog/color-variants/bg-21/01.webp'
const bg21CardImage = webImageMap[bg21Corrected]?.mobile || bg21Corrected
const bg21Catalog = fs.readFileSync(path.join(dist, 'katalog/bani.html'), 'utf8')
const bg21Card = bg21Catalog.match(/aria-label="Скандинавия 8 С-Д, 1 из 1. Открыть модель"[^>]*>[\s\S]*?<img[^>]*src="([^"]+)"/)
if (!bg21Card || bg21Card[1] !== prefix + bg21CardImage) errors.push('BG-21: catalog card must show the exact corrected orange render or its mobile derivative')
const baseUrlIndex = process.argv.indexOf('--base-url')
if (baseUrlIndex !== -1) {
  const baseUrl = process.argv[baseUrlIndex + 1]
  for (const pathname of urls) {
    try {
      const response = await fetch(new URL(pathname, baseUrl), { method: 'HEAD' })
      if (!response.ok) errors.push(`HTTP ${response.status}: ${pathname}`)
    } catch (error) { errors.push(`HTTP error ${pathname}: ${error.message}`) }
  }
}
console.log(JSON.stringify({ pages: htmlFiles.length, localUrls: urls.size, models: records.length, plans: records.filter((record) => record.plan).length, errors }, null, 2))
process.exitCode = errors.length ? 1 : 0

await import('./check-production-paths.mjs')
