import { MetadataRoute } from 'next'
import { releasePolicy } from '@/lib/release-policy'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  if (releasePolicy.staging) {
    // Let crawlers fetch the staging HTML and observe its `noindex, nofollow` metadata.
    // Blocking the crawl in robots.txt can leave URL-only entries indexed.
    return { rules: [{ userAgent: '*', allow: '/' }] }
  }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://banger.su/sitemap.xml',
  }
}
