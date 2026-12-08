import { MetadataRoute } from 'next'
import { publishedSaunas as saunas, publishedHomes as homes, articles } from '@/data'
import { projects } from '@/data/projects'
import { releasePolicy } from '@/lib/release-policy'

export const dynamic = 'force-static'

const BASE_URL = 'https://banger.su'

export default function sitemap(): MetadataRoute.Sitemap {
  if (releasePolicy.staging) return []
  const now = new Date().toISOString()

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/katalog/bani`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...(homes.length ? [{ url: `${BASE_URL}/katalog/doma`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 }] : []),
    { url: `${BASE_URL}/komplektaciya`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/dostavka-i-ustanovka`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/o-kompanii`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/kontakty`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/poleznoe`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/nashi-raboty`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/vystavka`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/planirovki`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/kak-ustroeno`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    // Legal — low priority, do not exclude
    { url: `${BASE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE_URL}/garantiya`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/obrazec-dogovora`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/cookie`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE_URL}/oplata-i-cheki`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE_URL}/rekvizity`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE_URL}/soglasie-pd`, lastModified: now, changeFrequency: 'yearly', priority: 0.1 },
    { url: `${BASE_URL}/soglasie-reklama`, lastModified: now, changeFrequency: 'yearly', priority: 0.1 },
    { url: `${BASE_URL}/usloviya-zakaza`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ]

  // Sauna model pages
  const saunaPages: MetadataRoute.Sitemap = saunas.map((s) => ({
    url: `${BASE_URL}/banya/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Home model pages
  const homePages: MetadataRoute.Sitemap = homes.map((h) => ({
    url: `${BASE_URL}/dom/${h.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Article pages
  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${BASE_URL}/poleznoe/${a.slug}`,
    lastModified: a.date ? new Date(a.date).toISOString() : now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Public portfolio detail pages.
  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/nashi-raboty/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.55,
  }))

  return [...staticPages, ...saunaPages, ...homePages, ...articlePages, ...projectPages]
}
