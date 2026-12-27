import { withBasePath } from '@/lib/site-path'
import { webImage, webImageVariants } from '@/lib/web-image'

/**
 * Card-sized derivatives keep catalog grids from downloading the original
 * multi-megabyte image.
 */
export function catalogCardImage(source: string) {
  // Only BG-21 has an owner-approved corrected display render. Keep the
  // original catalog-slide source and model metadata untouched.
  if (source === '/images/catalog/bg-21/model.png') {
    const corrected = '/images/catalog/color-variants/bg-21/01.webp'
    const mobile = webImageVariants(corrected)?.mobile
    return mobile ? withBasePath(mobile) : webImage(corrected)
  }
  const card = webImageVariants(source)?.card
  return card ? withBasePath(card) : webImage(source)
}

export function catalogMobileCover(source: string) {
  const mobile = webImageVariants(source)?.mobile
  return mobile ? withBasePath(mobile) : undefined
}
