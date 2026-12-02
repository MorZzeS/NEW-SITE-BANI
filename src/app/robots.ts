import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'GPTBot', disallow: '/' },
      { userAgent: 'Googlebot', allow: '/' },
      // Google-Extended currently controls both Gemini grounding and Google
      // generative-model training, so leave it blocked pending a separate choice.
      { userAgent: 'Google-Extended', disallow: '/' },
      { userAgent: 'YandexBot', allow: '/' },
      { userAgent: 'YandexAdditional', allow: '/' },
      { userAgent: 'YandexAdditionalBot', allow: '/' },
      { userAgent: 'Bingbot', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
    ],
    sitemap: 'https://banger.su/sitemap.xml',
  }
}
