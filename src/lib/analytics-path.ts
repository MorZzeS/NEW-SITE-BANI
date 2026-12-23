const STATIC_ANALYTICS_PATHS = new Set([
  '/',
  '/cookie', '/dostavka-i-ustanovka', '/garantiya', '/kak-ustroeno',
  '/katalog', '/katalog/bani', '/katalog/doma', '/komplektaciya', '/kontakty',
  '/nashi-raboty', '/o-kompanii', '/obrazec-dogovora', '/oplata-i-cheki',
  '/planirovki', '/poleznoe', '/politika', '/privacy', '/rekvizity',
  '/soglasie-pd', '/soglasie-reklama', '/test-leads', '/usloviya-zakaza', '/vystavka',
])

export function cleanInternalPath(value: string | null | undefined): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return '/'
  const path = value.split(/[?#]/, 1)[0] || '/'
  return path.length > 1 ? path.replace(/\/+$/, '') || '/' : '/'
}

// IDs checked in the BANGER Yandex Direct account. Keep ads scoped to their campaign.
const DIRECT_ADS: ReadonlyMap<string, ReadonlySet<string>> = new Map([
  ['717297407', new Set(['1929418526919369193', '1929418526919369192', '1929324933138768877', '1929324888043044525', '1929324933138768876', '1929324888043044524', '1929324888043044523'])],
  ['717297409', new Set(['1929324979312986409'])],
  ['717297408', new Set(['1929324979312015196'])],
])

export function analyticsEntryQuery(search: string): string {
  const incoming = new URLSearchParams(search)
  const tags = new URLSearchParams()
  const readSingle = (key: string) => {
    const values = incoming.getAll(key)
    return values.length === 1 ? values[0] : ''
  }
  const clickId = readSingle('yclid')
  // Accept only long decimal click IDs. Do not retain arbitrary text or phone-length numbers.
  if (/^[1-9]\d{15,19}$/.test(clickId) && (clickId.length < 20 || clickId <= '18446744073709551615')) tags.set('yclid', clickId)

  const campaign = readSingle('utm_campaign')
  const ads = DIRECT_ADS.get(campaign)
  if (ads && readSingle('utm_source') === 'yandex' && readSingle('utm_medium') === 'cpc') {
    tags.set('utm_source', 'yandex')
    tags.set('utm_medium', 'cpc')
    tags.set('utm_campaign', campaign)
    const ad = readSingle('utm_content')
    if (ads.has(ad)) tags.set('utm_content', ad)
  }
  // The {keyword} macro yields free text. Attribution to Direct continues through yclid.
  return tags.size ? `?${tags}` : ''
}

export type AnalyticsRouteGoal = 'model_view' | 'project_view'

export function analyticsRouteGoal(value: string | null | undefined): AnalyticsRouteGoal | null {
  const path = cleanInternalPath(value)
  if (/^\/(?:banya|dom)\/[^/]+$/.test(path)) return 'model_view'
  if (/^\/nashi-raboty\/[^/]+$/.test(path) && path !== '/nashi-raboty/banya-6x26-proekt-klienta') return 'project_view'
  return null
}

/** Only known static paths or generic dynamic-route labels are sent to analytics. */
export function safeAnalyticsPath(value: string | null | undefined): string {
  const path = cleanInternalPath(value)
  if (STATIC_ANALYTICS_PATHS.has(path)) return path
  if (/^\/banya\/[^/]+$/.test(path)) return '/banya/model'
  if (/^\/dom\/[^/]+$/.test(path)) return '/dom/model'
  if (/^\/nashi-raboty\/[^/]+$/.test(path)) return '/nashi-raboty/project'
  if (/^\/poleznoe\/[^/]+$/.test(path)) return '/poleznoe/article'
  if (/^\/model-sheet\/[^/]+$/.test(path)) return '/model-sheet'
  return '/other'
}

/** External referrers retain only their origin; same-site referrers use a safe route label. */
export function safeAnalyticsReferer(value: string, siteOrigin: string): string {
  try {
    const url = new URL(value)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return ''
    const path = url.origin === siteOrigin ? safeAnalyticsPath(url.pathname) : '/'
    return `${url.origin}${path}`
  } catch {
    return ''
  }
}
