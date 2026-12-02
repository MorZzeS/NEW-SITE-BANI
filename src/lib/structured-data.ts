import type { Sauna } from '@/types'

const SITE_URL = 'https://banger.su'
const ORGANIZATION_ID = `${SITE_URL}/#organization`

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Бани Герасимов',
  alternateName: ['BANGER.SU', 'BANGER'],
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/icon-512.png`,
  },
  sameAs: [
    'https://yandex.ru/maps/org/68540156780/',
    'https://t.me/banigerasimov',
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'BANGER.SU',
  alternateName: 'Бани Герасимов',
  url: `${SITE_URL}/`,
  inLanguage: 'ru-RU',
  publisher: { '@id': ORGANIZATION_ID },
}

export function serializeJsonLd(value: object): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path}`
}

export function saunaProductSchema(sauna: Sauna) {
  const canonical = `${SITE_URL}/banya/${sauna.slug}`
  const specifications = sauna.specs
    .filter(spec => ['Размер', 'Площадь застройки'].includes(spec.label))
    .map(spec => ({
      '@type': 'PropertyValue',
      name: spec.label,
      value: spec.value,
    }))

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${canonical}#product`,
    name: sauna.name,
    description: sauna.description,
    image: [...new Set([sauna.image, ...sauna.images])].map(absoluteUrl),
    sku: sauna.article || sauna.id.toUpperCase(),
    productID: sauna.id.toUpperCase(),
    category: 'Мобильные каркасные бани',
    brand: { '@type': 'Brand', name: 'Бани Герасимов' },
    url: canonical,
    additionalProperty: specifications,
    offers: {
      '@type': 'Offer',
      url: canonical,
      priceCurrency: 'RUB',
      price: sauna.priceFrom,
      description: sauna.id === 'bg-20'
        ? 'Стоимость базовой комплектации; доставка и дополнительные изменения рассчитываются отдельно.'
        : 'Стоимость базового исполнения; доставка и дополнительные опции рассчитываются отдельно.',
      seller: { '@id': ORGANIZATION_ID },
    },
  }
}

export function saunaBreadcrumbSchema(sauna: Sauna) {
  const canonical = `${SITE_URL}/banya/${sauna.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Мобильные бани', item: `${SITE_URL}/katalog/bani` },
      { '@type': 'ListItem', position: 3, name: sauna.name, item: canonical },
    ],
  }
}
