import { basePath, withBasePath } from '@/lib/site-path'

type Variants = { display?: string; card?: string; mobile?: string; thumbnail?: string }
const manifest = JSON.parse(process.env.BANGER_WEB_IMAGES || '{}') as Record<string, Variants>

export function webImageVariants(source: string): Variants | undefined {
  const path = basePath && source.startsWith(`${basePath}/`) ? source.slice(basePath.length) : source
  return Object.hasOwn(manifest, path) ? manifest[path] : undefined
}

export function webImage(source: string) {
  return withBasePath(webImageVariants(source)?.display ?? source)
}
