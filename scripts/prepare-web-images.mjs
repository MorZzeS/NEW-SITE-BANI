import { createHash, randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('../', import.meta.url))
const publicRoot = path.join(root, 'public')
const imagesRoot = path.join(publicRoot, 'images')
const outputDir = path.join(imagesRoot, 'optimized')
const manifestPath = path.join(root, '.cache', 'web-images.json')
const raster = /\.(?:png|jpe?g|webp)$/i
const generatedName = /^[a-f0-9]{24}\.webp$/
const profiles = {
  display: { edge: 1600, quality: 85 },
  card: { edge: 960, quality: 84 },
  mobile: { edge: 1120, quality: 84 },
  showroom: { edge: 864, quality: 85 },
  thumbnail: { edge: 192, quality: 80 },
}
const planCompression = { lossless: true, exact: true, effort: 6 }

async function findPhotos(directory) {
  const files = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      if (directory === imagesRoot && ['optimized', 'social'].includes(entry.name)) continue
      files.push(...await findPhotos(source))
    } else if (entry.isFile() && raster.test(entry.name)) {
      files.push(source)
    }
  }
  return files
}

async function writeAtomic(file, data) {
  const temporary = `${file}.${randomUUID()}.tmp`
  try {
    await writeFile(temporary, data)
    await rename(temporary, file)
  } finally {
    await rm(temporary, { force: true })
  }
}

async function storeSmallerVariant(input, digest, recipe, encode) {
  const fingerprint = createHash('sha256')
    .update(`${digest}:${recipe}:${JSON.stringify(sharp.versions)}`)
    .digest('hex').slice(0, 24)
  const name = `${fingerprint}.webp`
  const destination = path.join(outputDir, name)
  const cached = await stat(destination).catch(error => {
    if (error.code !== 'ENOENT') throw error
  })
  if (cached?.isFile() && cached.size > 0 && cached.size < input.length) return `/images/optimized/${name}`

  const optimized = await encode()
  if (!optimized || optimized.length >= input.length) return
  await writeAtomic(destination, optimized)
  return `/images/optimized/${name}`
}

async function createVariant(input, digest, width, height, alreadyWebp, { edge, quality }) {
  if (alreadyWebp && Math.max(width, height) <= edge) return

  return storeSmallerVariant(input, digest, `${edge}:${quality}`, () => sharp(input).autoOrient()
    .resize(edge, edge, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality })
    .toBuffer())
}

async function createPlanVariant(input, digest) {
  return storeSmallerVariant(input, digest, `plan:${JSON.stringify(planCompression)}`, async () => {
    const plan = sharp(input).autoOrient()
    const optimized = await plan.clone().webp(planCompression).toBuffer()
    if (optimized.length >= input.length) return

    const [original, converted] = await Promise.all([
      plan.ensureAlpha().raw().toBuffer({ resolveWithObject: true }),
      sharp(optimized).ensureAlpha().raw().toBuffer({ resolveWithObject: true }),
    ])
    if (original.info.width === converted.info.width &&
        original.info.height === converted.info.height &&
        original.data.equals(converted.data)) return optimized
  })
}

async function preparePhoto(file) {
  const url = '/' + path.relative(publicRoot, file).split(path.sep).join('/')
  const input = await readFile(file)
  try {
    const { width, height, format, pages, depth } = await sharp(input).metadata()
    if (!width || !height || (pages ?? 1) > 1) return
    const digest = createHash('sha256').update(input).digest('hex')
    const variant = profile => createVariant(input, digest, width, height, format === 'webp', profile)
    const colorPhoto = url.startsWith('/images/catalog/color-variants/')
    if (url.startsWith('/images/plans/')) {
      const thumbnail = await variant(profiles.thumbnail)
      const display = format !== 'webp' && depth === 'uchar' ? await createPlanVariant(input, digest) : undefined
      return thumbnail || display ? [url, { thumbnail, display }] : undefined
    }

    const entry = {}
    if (url.startsWith('/images/catalog/')) entry.thumbnail = await variant(profiles.thumbnail)
    if (colorPhoto) {
      entry.mobile = await variant(profiles.mobile)
      if (format !== 'webp') entry.display = await variant(profiles.display)
    } else {
      entry.display = await variant(profiles.display)
      if (url.startsWith('/images/showroom/')) entry.mobile = await variant(profiles.showroom)
      if (/^\/images\/catalog\/[^/]+\/model\.(?:png|jpe?g|webp)$/i.test(url)) {
        entry.card = await variant(profiles.card)
      }
    }
    if (Object.values(entry).some(Boolean)) return [url, entry]
  } catch (error) {
    throw new Error(`Unable to prepare ${url}`, { cause: error })
  }
}

await mkdir(outputDir, { recursive: true })
await mkdir(path.dirname(manifestPath), { recursive: true })
const files = (await findPhotos(imagesRoot)).sort()
const manifest = {}
for (let index = 0; index < files.length; index += 4) {
  const results = await Promise.all(files.slice(index, index + 4).map(preparePhoto))
  for (const result of results) {
    if (result) manifest[result[0]] = result[1]
  }
}
await writeAtomic(manifestPath, JSON.stringify(manifest))

const variants = new Set(Object.values(manifest).flatMap(Object.values).filter(Boolean).map(url => path.basename(url)))
for (const entry of await readdir(outputDir, { withFileTypes: true })) {
  if (entry.isFile() && generatedName.test(entry.name) && !variants.has(entry.name)) {
    await rm(path.join(outputDir, entry.name), { force: true })
  }
}
console.log(`Prepared ${variants.size} WebP variants for ${Object.keys(manifest).length} images.`)
