import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      // Search discovery is permitted. The GPTBot training crawler and
      // Google-Extended AI-use control token stay disabled pending owner choice.
      { userAgent: 'GPTBot', disallow: '/' },
      { userAgent: 'Google-Extended', disallow: '/' },
    ],
    sitemap: 'https://banger.su/sitemap.xml',
  }
}
