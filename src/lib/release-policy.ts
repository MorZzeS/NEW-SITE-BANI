import { leadDocumentBundle } from './lead-consent'
import { isOnlineLeadReleaseReady } from './lead-release-gate'

/** A URL by itself is not approval to render a form that collects personal data. */
// The same policy is evaluated during static rendering and in the browser bundle.
// Use the public base path so both renders make the same decision during hydration.
const isGitHubPagesProject = process.env.NEXT_PUBLIC_BASE_PATH === '/NEW-SITE-BANI'
const isStagingBuild = process.env.NEXT_PUBLIC_STAGE_BUILD === 'true' && !isGitHubPagesProject
const leadsEndpointConfigured = !isGitHubPagesProject && isOnlineLeadReleaseReady(
  process.env.NEXT_PUBLIC_LEADS_ENDPOINT,
  process.env.NEXT_PUBLIC_LEADS_CONTRACT,
  leadDocumentBundle,
  isStagingBuild ? 'staging' : 'production',
)
const analyticsConfigured = !isGitHubPagesProject && !isStagingBuild
  && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true'
  && process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID?.trim() === '111684946'
const modelViewsConfigured = !isGitHubPagesProject && !isStagingBuild
  && process.env.NEXT_PUBLIC_MODEL_VIEWS_ENABLED === 'true'
const visitorStatsDemo = isGitHubPagesProject
const visitorStatsConfigured = !isGitHubPagesProject && !isStagingBuild
  && process.env.NEXT_PUBLIC_SITE_VISITOR_STATS_ENABLED === 'true'

export const releasePolicy = Object.freeze({
  profile: leadsEndpointConfigured ? (isStagingBuild ? 'staging-online-leads' : 'online-leads') : 'visual-contacts',
  onlineLeads: leadsEndpointConfigured,
  staging: isStagingBuild,
  analytics: analyticsConfigured,
  /** Server-persisted counters stay off until the LiteHost endpoint and DB migration are approved. */
  modelViews: modelViewsConfigured,
  /** GitHub Pages shows marked demo values; production records document openings via a same-origin aggregate endpoint. */
  visitorStatsDemo,
  visitorStats: visitorStatsConfigured,
  /** Owner-approved supplied color renders are available on supported model cards. */
  /** Webvisor is available only after an additional visitor choice at runtime. */
  webvisor: analyticsConfigured,
  weather: 'disabled',
  weatherTransport: 'none',
  embeddedYandex: 'automatic',
  promotionalOffer: true,
} as const)
