import { withBasePath } from '@/lib/site-path'
import { webImage, webImageVariants } from '@/lib/web-image'

/**
 * Card-sized derivatives keep catalog grids from downloading the original
 * multi-megabyte image.
 */
export function catalogCardImage(source: string) {
  const card = webImageVariants(source)?.card
  return card ? withBasePath(card) : webImage(source)
}

export function catalogMobileCover(source: string) {
  const mobile = webImageVariants(source)?.mobile
  return mobile ? withBasePath(mobile) : undefined
}
