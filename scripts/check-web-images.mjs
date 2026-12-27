import fs from 'node:fs'
import path from 'node:path'
import htmlParser from 'next/dist/compiled/node-html-parser/index.js'
import sharp from 'sharp'

function fail(message) {
  throw new Error(`Оптимизация изображений. ${message} См. docs/WEB_IMAGES.md`)
}

export async function checkWebImages(root, basePath, htmlFiles) {
  const { scripts } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  if (!scripts.prebuild?.includes('scripts/prepare-web-images.mjs')) {
    fail('В package.json отключена автоматическая подготовка WebP перед сборкой.')
  }
  const file = new URL('../.cache/web-images.json', import.meta.url)
  if (!fs.existsSync(file)) fail('Отсутствует .cache/web-images.json. Запустите npm run build.')
  const manifest = JSON.parse(fs.readFileSync(file, 'utf8'))
  if (!Object.keys(manifest).length) fail('Список WebP пуст.')

  const generated = new Set()
  const thumbnails = new Set()
  const byDisplay = new Map()
  const limits = { display: 1600, card: 960, mobile: 1120, thumbnail: 192 }
  for (const [source, variants] of Object.entries(manifest)) {
    if (!source.startsWith('/images/') || source.split('/').includes('..')) fail(`Некорректный путь ${source}.`)
    const original = path.join(root, source)
    if (!fs.existsSync(original)) fail(`Нет оригинала ${source}.`)
    if (variants.display) byDisplay.set(variants.display, variants)
    for (const [profile, url] of Object.entries(variants)) {
      if (!Object.hasOwn(limits, profile) || !/^\/images\/optimized\/[a-f0-9]{24}\.webp$/.test(url)) {
        fail(`Некорректный вариант ${profile} для ${source}.`)
      }
      const target = path.join(root, url)
      if (!fs.existsSync(target)) fail(`Для ${source} отсутствует ${url}.`)
      if (fs.statSync(target).size >= fs.statSync(original).size) fail(`${url} не меньше ${source}.`)
      const { format, width, height } = await sharp(target).metadata()
      if (format !== 'webp') fail(`${url} имеет неверный формат.`)
      if (source.startsWith('/images/plans/') && profile === 'display') {
        const input = await sharp(original).autoOrient().ensureAlpha().raw().toBuffer({ resolveWithObject: true })
        const output = await sharp(target).ensureAlpha().raw().toBuffer()
        if (input.info.width !== width || input.info.height !== height || !input.data.equals(output)) {
          fail(`У планировки ${source} изменились размеры или пиксели.`)
        }
      } else if (Math.max(width, height) > limits[profile]) {
        fail(`${url} превышает ${limits[profile]} пикселей для ${profile}.`)
      }
      generated.add(url)
      if (profile === 'thumbnail') thumbnails.add(url)
    }
  }

  const local = url => basePath && url?.startsWith(basePath + '/') ? url.slice(basePath.length) : url
  const used = new Set()
  for (const htmlFile of htmlFiles) {
    const page = path.relative(root, htmlFile).split(path.sep).join('/')
    const doc = htmlParser.parse(fs.readFileSync(htmlFile, 'utf8'))
    if (page === 'index.html') {
      const style = doc.querySelector('html')?.getAttribute('style') || ''
      for (const theme of ['day', 'night']) {
        const hero = size => local(style.match(new RegExp(`--hero-${theme}-${size}:url\\("([^"]+)"\\)`))?.[1])
        const full = hero('full')
        if (!full || hero('compact') !== (manifest[full]?.display ?? full)) {
          fail(`На главной неверно указан мобильный фон ${theme}.`)
        }
      }
      const title = doc.querySelector('h1')
      if (!title || title.classList.contains('hero-reveal')) fail('Проверьте отображение H1 без задержки на главной.')
    }
    for (const button of doc.querySelectorAll('.product-gallery-slide-nav button')) {
      const preview = button.querySelector('img')
      if (!thumbnails.has(local(preview?.getAttribute('src'))) || preview?.getAttribute('loading') !== 'lazy') {
        fail(`${page} должна использовать отдельный WebP для каждой миниатюры галереи.`)
      }
    }
    for (const img of doc.querySelectorAll('img')) {
      const src = local(img.getAttribute('src'))
      if (!src?.startsWith('/images/')) continue
      const variants = manifest[src] ?? byDisplay.get(src)
      if (manifest[src]?.display) fail(`${page} загружает оригинал ${src} вместо WebP.`)
      if (page === 'katalog/bani.html' && variants?.card && src !== variants.card) {
        fail(`${page} загружает ${src} вместо миниатюры.`)
      }
      if (variants?.mobile) {
        const picture = img.parentNode
        const hasMobile = picture.tagName === 'PICTURE' && picture.querySelectorAll('source')
          .some(item => local(item.getAttribute('srcset')) === variants.mobile)
        if (!hasMobile) fail(`${page} не подключает мобильную версию ${src}.`)
      }
      if (src.startsWith('/images/optimized/')) {
        if (!generated.has(src)) fail(`${page} ссылается на устаревший файл ${src}.`)
        used.add(src)
      }
    }
  }
  if (!used.size) fail('Страницы не используют подготовленные WebP.')
  console.log(`WebP OK — ${generated.size} файлов, проверено страниц: ${htmlFiles.length}.`)
}
