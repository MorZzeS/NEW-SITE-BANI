import { homepageHeroImages } from '@/data/homepage'
import { withBasePath } from '@/lib/site-path'
import { webImage } from '@/lib/web-image'

// Keep this breakpoint aligned with the hero background in globals.css.
export const heroDesktopMedia = '(min-width: 1024px)'

export const heroPhotoSources = {
  light: { full: withBasePath(homepageHeroImages.light), compact: webImage(homepageHeroImages.light) },
  dark: { full: withBasePath(homepageHeroImages.dark), compact: webImage(homepageHeroImages.dark) },
}
