import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import ts from 'typescript'
import htmlParser from 'next/dist/compiled/node-html-parser/index.js'
import buildDocuments from './lead-build-documents.cjs'
import { compiledLeadEndpointPresent, leadArtifactFileAllowed, sourceLeadTransportAllowed } from './lead-artifact-gate.mjs'
import { assertNoUnsafeDynamicIframes, validateYandexEmbedArtifact } from './yandex-embed-artifact-gate.mjs'

function loadTypeScriptModule(file) {
  const source = fs.readFileSync(file, 'utf8')
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
  const loaded = { exports: {} }
  new Function('exports', 'require', 'module', output)(loaded.exports, () => { throw new Error('Unexpected import in ' + file) }, loaded)
  return loaded.exports
}


const isGitHubPagesProject = process.env.BANGER_GITHUB_PAGES === 'true'
const basePath = isGitHubPagesProject ? '/NEW-SITE-BANI' : ''
const isStagingBuild = process.env.NEXT_PUBLIC_STAGE_BUILD === 'true' && !isGitHubPagesProject
const analyticsRequested = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true'
const metrikaId = (process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || '').trim()
const visitorStatsRequested = process.env.NEXT_PUBLIC_SITE_VISITOR_STATS_ENABLED === 'true'
const modelViewsRequested = process.env.NEXT_PUBLIC_MODEL_VIEWS_ENABLED === 'true'
if (analyticsRequested && metrikaId !== '111684946') throw new Error('Analytics may only use the owner-approved Yandex Metrika counter 111684946')
if ((isGitHubPagesProject || isStagingBuild) && analyticsRequested) throw new Error('Analytics must remain disabled on GitHub Pages and LiteHost staging')
if (isStagingBuild && (visitorStatsRequested || modelViewsRequested)) throw new Error('Real visitor/model counters must remain disabled on LiteHost staging')
const analyticsEnabled = !isGitHubPagesProject && !isStagingBuild && analyticsRequested && metrikaId === '111684946'
const root = path.resolve(isGitHubPagesProject ? 'dist-pages' : 'dist')
const files = fs.readdirSync(root, { recursive: true }).filter(name => fs.statSync(path.join(root, name)).isFile())
const htmlFiles = files.filter(name => name.endsWith('.html'))
if (!htmlFiles.length) throw new Error('Visual release export is missing')
const leadsEndpoint = process.env.NEXT_PUBLIC_LEADS_ENDPOINT || ''
const leadContract = process.env.NEXT_PUBLIC_LEADS_CONTRACT || ''
const endpointConfigured = leadsEndpoint.length > 0
const leadDocumentBundle = buildDocuments.readLeadBuildDocuments(process.env)
const { isOnlineLeadReleaseReady } = loadTypeScriptModule('src/lib/lead-release-gate.ts')
const leadsEnabled = !isGitHubPagesProject && isOnlineLeadReleaseReady(leadsEndpoint, leadContract, leadDocumentBundle, isStagingBuild ? 'staging' : 'production')
if (endpointConfigured && !leadsEnabled) throw new Error('Unsafe lead build: endpoint requires contract 3 and a complete approved document bundle')
if (isGitHubPagesProject && leadsEnabled) throw new Error('Online leads must remain disabled on GitHub Pages')
if (isStagingBuild && leadsEnabled && leadsEndpoint !== 'https://ramzolotnik.ru/leads.php') throw new Error('LiteHost staging must use the exact isolated staging lead endpoint')
if (leadsEnabled && !isStagingBuild && leadsEndpoint !== 'https://banger.su/leads.php') throw new Error('Production lead endpoint must be the configured LiteHost HTTPS handler')
const sourceFiles = fs.readdirSync('src', { recursive: true }).filter(name => /\.(?:ts|tsx|js|jsx)$/.test(name)).map(name => ({ path: `src/${name}`.replaceAll('\\', '/'), content: fs.readFileSync(path.join('src', name), 'utf8') }))
if (!sourceLeadTransportAllowed(sourceFiles)) throw new Error('Unsafe lead transport: browser POSTs must use the single gated LiteHost lead client')
for (const file of sourceFiles) assertNoUnsafeDynamicIframes(file.content, file.path)
const releaseProfile = leadsEnabled ? (isStagingBuild ? 'staging-online-leads' : 'online-leads') : 'visual-contacts'
const artifactTextFiles = []
let onlineFormCount = 0
const leadClientSource = fs.readFileSync('src/lib/leads.ts', 'utf8')
if (!/export const leadEndpoint = process\.env\.NEXT_PUBLIC_LEADS_ENDPOINT \|\| ''/.test(leadClientSource)) throw new Error('Lead client must use the gated lead endpoint')
const policy = fs.readFileSync('src/lib/release-policy.ts', 'utf8')
if (!policy.includes("const isStagingBuild = process.env.NEXT_PUBLIC_STAGE_BUILD === 'true' && !isGitHubPagesProject") || !policy.includes("isStagingBuild ? 'staging' : 'production'") || !/\bonlineLeads:\s*leadsEndpointConfigured\b/.test(policy) || !/const isGitHubPagesProject = process\.env\.NEXT_PUBLIC_BASE_PATH === '\/NEW-SITE-BANI'/.test(policy) || !policy.includes('const modelViewsConfigured = !isGitHubPagesProject && !isStagingBuild') || !/modelViews:\s*modelViewsConfigured/.test(policy)) throw new Error('Unsafe release policy: online leads, analytics, and model views must be gated for GitHub Pages and isolated for LiteHost staging')
if (!/const visitorStatsDemo = isGitHubPagesProject/.test(policy) || !policy.includes('const visitorStatsConfigured = !isGitHubPagesProject && !isStagingBuild') || !/visitorStatsDemo,/.test(policy) || !/visitorStats:\s*visitorStatsConfigured/.test(policy)) throw new Error('Visitor stats must use explicit demo values on GitHub Pages and remain off on staging')
const visitorStatsUi = fs.readFileSync('src/components/analytics/SiteVisitorStats.tsx', 'utf8')
const modelViewUi = fs.readFileSync('src/components/catalog/ModelViewCount.tsx', 'utf8')
const footerSource = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8')
if (!visitorStatsUi.includes('ДЕМО') || !visitorStatsUi.includes("fetch('/site-visits.php'") || !visitorStatsUi.includes('window.navigator.webdriver') || !visitorStatsUi.includes("credentials: 'omit'") || !visitorStatsUi.includes('text-[10px]') || !visitorStatsUi.includes('sm:text-[11px]') || !modelViewUi.includes('ДЕМО') || !footerSource.includes('<SiteVisitorStats />')) throw new Error('Visitor counters must stay muted, clearly mark preview-only demo data, skip automation, omit cookies, and hide when the live endpoint is unavailable')
if (!/analytics:\s*analyticsConfigured\b/.test(policy) || !/NEXT_PUBLIC_ANALYTICS_ENABLED/.test(policy) || !/NEXT_PUBLIC_YANDEX_METRIKA_ID/.test(policy) || !/NEXT_PUBLIC_BASE_PATH/.test(policy)) throw new Error('Unsafe release policy: analytics must require the approved production build flags and exclude GitHub Pages')
const analyticsSource = fs.readFileSync('src/lib/analytics.ts', 'utf8')
const analyticsGateSource = fs.readFileSync('src/components/privacy/AnalyticsGate.tsx', 'utf8')
const layoutSource = fs.readFileSync('src/app/layout.tsx', 'utf8')
if (!analyticsSource.includes("'111684946'") || !analyticsGateSource.includes('isProductionAnalyticsHost') || !analyticsGateSource.includes('webvisor: behaviorReplay') || !analyticsGateSource.includes('clickmap: behaviorReplay') || !analyticsGateSource.includes('trackLinks: false') || !analyticsGateSource.includes('accurateTrackBounce: false') || !analyticsGateSource.includes('trackHash: false') || !analyticsGateSource.includes('safeAnalyticsPath') || !analyticsGateSource.includes('analyticsConsentEventAllowsLoading') || !layoutSource.includes('<AnalyticsGate />')) throw new Error('Metrika source gate, consent/path safety, conditional Webvisor, disabled automatic tracking, or root integration missing')
const consentSource = fs.readFileSync('src/lib/analytics-consent.ts', 'utf8')
const leadFormSource = fs.readFileSync('src/components/forms/OnlineLeadForm.tsx', 'utf8')
const deliveryFieldsSource = fs.readFileSync('src/components/catalog/DeliveryFields.tsx', 'utf8')
const equipmentConfiguratorSource = fs.readFileSync('src/components/catalog/EquipmentConfigurator.tsx', 'utf8')
const modelConfigurationSource = fs.readFileSync('src/components/catalog/ModelBaseConfiguration.tsx', 'utf8')
const consentUiSource = fs.readFileSync('src/components/privacy/CookieConsent.tsx', 'utf8')
const legalSource = fs.readFileSync('src/data/site-legal.json', 'utf8')
if (!consentSource.includes("'banger-consent-v3'") || !consentSource.includes("'banger-analytics-denied'") || !consentSource.includes('isConsentStorageWritable') || !consentSource.includes('ANALYTICS_CONSENT_MAX_AGE_MS') || !consentSource.includes('ANALYTICS_CONSENT_CHANNEL') || !consentSource.includes('canResumeAnalyticsForTab') || !analyticsGateSource.includes('canResumeAnalyticsForTab') || !analyticsGateSource.includes('BroadcastChannel') || !analyticsGateSource.includes('window.setInterval(sync, 1000)') || !consentUiSource.includes('BroadcastChannel') || !consentUiSource.includes('Разрешить Вебвизор и карты кликов/ссылок') || !consentUiSource.includes('Я согласен, разрешить статистику Яндекс Метрики') || !consentUiSource.includes('Я согласен, мне всё ясно') || !consentUiSource.includes('Отклонить аналитику') || consentUiSource.includes('Продолжить без сохранения') || !legalSource.includes('banger-analytics-denied') || !legalSource.includes('sessionStorage') || !/истечени[ея] одного года/.test(legalSource)) throw new Error('The compact cookie notice must offer explicit analytics consent, separate Webvisor consent, and a saved refusal in settings')
if (!leadFormSource.includes('ym-disable-keys') || !deliveryFieldsSource.includes('ym-disable-keys') || !leadFormSource.includes('ym-hide-content') || !legalSource.includes('Вебвизор и карты кликов/ссылок') || !/карта скроллинга и отч[её]ты аналитики форм/i.test(legalSource) || !legalSource.includes('не поддерживаются') || !/пункту? 1 части 1 статьи 6 Федерального закона №152-ФЗ/.test(legalSource) || !legalSource.includes('средствами Яндекс Метрики') || /Вебвизор (?:выключен|отключён|отключен)|Вебвизор и карта кликов отключены/i.test(legalSource)) throw new Error('Webvisor privacy disclosure, legal basis, SPA limitations, and form masking must match runtime behavior')
if (!equipmentConfiguratorSource.includes('ym-hide-content') || !modelConfigurationSource.includes('ym-hide-content') || !/className="ym-hide-content">\{totalText\}/.test(modelConfigurationSource)) throw new Error('Dynamic calculator summaries, selected options, and totals must be masked in Webvisor')
for (const goal of ['lead_success', 'phone_click', 'max_click', 'telegram_click', 'calculator_start', 'pdf_download', 'model_view', 'project_view']) {
  if (!analyticsSource.includes(`'${goal}'`) && !analyticsGateSource.includes(`'${goal}'`) && !sourceFiles.some(file => file.content.includes(`'${goal}'`))) throw new Error(`Required analytics goal is missing: ${goal}`)
}
const automaticYandexEmbeds = /\bembeddedYandex:\s*'automatic'/.test(policy)
if (!automaticYandexEmbeds && !/\bembeddedYandex:\s*false\b/.test(policy)) throw new Error('Missing explicit Yandex embed policy')
if (automaticYandexEmbeds) {
  const mapSource = fs.readFileSync('src/components/integrations/YandexMapEmbed.tsx', 'utf8')
  if (mapSource.includes('<iframe') || mapSource.includes('loading="eager"') || !mapSource.includes('data-map-location-panel')) {
    throw new Error('The location panel must stay first-party and must not embed an advertising map')
  }
  const reviewsSource = fs.readFileSync('src/components/integrations/YandexReviewsWidget.tsx', 'utf8')
  if (reviewsSource.includes('useState(') || reviewsSource.includes('setLoaded') || !reviewsSource.includes('loading="eager"') || !reviewsSource.includes('<iframe')) {
    throw new Error('Yandex reviews must load automatically from the approved embed URL')
  }
}
if (!/\bweather:\s*'disabled'/.test(policy) || !/\bweatherTransport:\s*'none'/.test(policy) || !/\bpromotionalOffer:\s*true\b/.test(policy)) throw new Error('Owner-approved release policy changed')
const nextConfig = fs.readFileSync('next.config.js', 'utf8')
if (isGitHubPagesProject && !/basePath:\s*githubPagesBasePath/.test(nextConfig)) throw new Error('GitHub Pages basePath configuration missing')
const homeSource = fs.readFileSync('src/app/page.tsx', 'utf8')
const headerSource = fs.readFileSync('src/components/layout/Header.tsx', 'utf8')
if (headerSource.includes('<WeatherWide') || headerSource.includes('weather-expanded-spacer') || !homeSource.includes('<ExitIntentOffer')) throw new Error('Weather must remain temporarily unmounted; homepage exit-intent entry point is required')
if (fs.existsSync(path.join(root, 'weather'))) throw new Error('Temporarily disabled weather snapshots must not ship in the export')
const forbiddenCopy = /Сведения о конкретном клиентском объекте и его комплектации не указаны|Информация о клиенте и характеристиках объекта не указана|История клиента и характеристики объекта не указаны|Работаем с труднодоступными участками|Базальтовая теплоизоляция без вредных смол|Подключаем коммуникации/iu
for (const name of files) {
  const normalized = name.replaceAll('\\', '/')
  if (/(^|\/)(?:docs|backend|node_modules|\.git)(\/|$)|(^|\/)\.env(?:\.|$)|\.map$/i.test(normalized)) throw new Error(`Private deployment file: ${name}`)
  if (/\.(?:php|sql|sh|ps1|bat|cmd)$/i.test(normalized)) throw new Error(`Server or shell source must not ship in a static export: ${name}`)
  if (!/\.(?:html|js|json|txt|xml|svg)$/i.test(name)) continue
  const content = fs.readFileSync(path.join(root, name), 'utf8')
  artifactTextFiles.push({ path: name.replaceAll('\\', '/'), content })
  if (name.endsWith('.js')) assertNoUnsafeDynamicIframes(content, name.replaceAll('\\', '/'))
  if (!leadArtifactFileAllowed(name.replaceAll('\\', '/'), content, leadsEnabled)) throw new Error('Lead artifact/profile mismatch: ' + name)
  if (name.endsWith('.html') && leadsEnabled && /<form\b/i.test(content)) onlineFormCount++
  if (/(?:MAX_BOT_TOKEN|MAX_USER_ID|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----)/.test(content)) throw new Error(`Unexpected server-only material: ${name}`)
  const metrikaReferences = [...content.matchAll(/https?:\/\/mc\.yandex\.(?:ru|com)\/[^\s"'`\\)]+/g)].map(match => match[0])
  if (metrikaReferences.some(url => url !== 'https://mc.yandex.ru/metrika/tag.js')) throw new Error(`Unapproved Yandex Metrika endpoint: ${name}`)
  if (metrikaReferences.length && !name.endsWith('.js')) throw new Error(`Metrika script URL must not be in a static artifact: ${name}`)
  if (/api\.met\.no\/weatherapi|api\.open-meteo\.com\/|platform-api2\.max\.ru/.test(content)) throw new Error(`Disabled service shipped: ${name}`)
  if (forbiddenCopy.test(content) || /bestseller-bow-a\.svg/.test(content)) throw new Error(`Superseded owner copy or bow reference: ${name}`)
}
if (leadsEnabled && (!compiledLeadEndpointPresent(artifactTextFiles, leadsEndpoint) || onlineFormCount === 0)) throw new Error('Approved lead build is missing its exact compiled endpoint or active form')
for (const name of htmlFiles) {
  const html = fs.readFileSync(path.join(root, name), 'utf8')
  if (/weather-strip-section|weather-strip-toggle|Погода для загородного отдыха/u.test(html)) throw new Error(`Temporarily disabled weather UI leaked into ${name}`)
  if (!leadsEnabled && /<form\b/i.test(html)) throw new Error(`Unexpected collection surface: ${name}`)
  validateYandexEmbedArtifact(html, name, automaticYandexEmbeds)
  const catalogRedirect = name === 'katalog.html' && html.includes('NEXT_REDIRECT;replace;/katalog/bani;307;') && html.includes('href="https://banger.su/katalog/bani"')
  const disabledTestRoute = name === 'test-leads.html' && !/<form\b|leads\.php/i.test(html) && /<meta name="robots" content="noindex/i.test(html)
  if (!html.includes(`data-release-profile="${releaseProfile}"`) && !catalogRedirect && !disabledTestRoute) throw new Error(`Wrong release profile: ${name}`)
  if (name === 'test-leads.html' && !disabledTestRoute) throw new Error('Production test-leads artifact must be non-interactive and noindex')
  if (leadsEnabled && /<form\b/i.test(html)) {
    for (const form of htmlParser.parse(html).querySelectorAll('form')) {
      // The form renders the short checkbox disclosure. Full consent and policy documents
      // live on their dedicated public routes and are verified below.
      verifyRenderedDocument(form, 'checkbox', name)
    }
  }
  if ((isGitHubPagesProject || isStagingBuild) && !/<meta name="robots" content="noindex, (?:no)?follow"/i.test(html)) throw new Error(`Test and staging builds must be noindex: ${name}`)
  if (isGitHubPagesProject && /(?:src|href|srcset|poster)=["']\/(?:_next|images|videos|favicon|icon|apple-touch)/i.test(html)) throw new Error(`Unprefixed root asset in test Pages HTML: ${name}`)
  if (isGitHubPagesProject) {
    const rootUrls = [...html.matchAll(/(?:href|src|srcset|poster)=["'](\/(?!\/)[^"']*)["']/gi)].map((match) => match[1])
    const missingBase = rootUrls.find((url) => url !== basePath && !url.startsWith(`${basePath}/`) && !url.startsWith('/#'))
    if (missingBase) throw new Error(`Unprefixed root path ${missingBase} in test Pages HTML: ${name}`)
  }
  if (/Заявка отправлена\./u.test(html)) throw new Error(`False submission confirmation: ${name}`)
  if (/<script[^>]+src=["']https?:\/\/|<link[^>]+rel=["'](?:preconnect|dns-prefetch)["'][^>]+href=["']https?:\/\//i.test(html)) throw new Error(`Automatic external resource: ${name}`)
  if (/(?:MAX_BOT_TOKEN|MAX_USER_ID|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----)/.test(html)) throw new Error(`Unexpected server-only material: ${name}`)
}
if (isGitHubPagesProject) {
  for (const name of files.filter((name) => name.endsWith('.css'))) {
    const css = fs.readFileSync(path.join(root, name), 'utf8')
    if (/url\(["']?\/(?!\/)(?!NEW-SITE-BANI\/)/i.test(css)) throw new Error(`Unprefixed root URL in test Pages CSS: ${name}`)
  }
}
if (isStagingBuild) {
  const robotsFile = path.join(root, 'robots.txt')
  if (!fs.existsSync(robotsFile) || /Disallow:\s*\//i.test(fs.readFileSync(robotsFile, 'utf8'))) throw new Error('LiteHost staging robots.txt must let crawlers read page-level noindex directives')
  const indexableStagingPage = htmlFiles.find(name => !/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(fs.readFileSync(path.join(root, name), 'utf8')))
  if (indexableStagingPage) throw new Error(`LiteHost staging page is missing noindex metadata: ${indexableStagingPage}`)
  const sitemapFile = path.join(root, 'sitemap.xml')
  if (!fs.existsSync(sitemapFile)) throw new Error('LiteHost staging release must include the production canonical sitemap')
  const sitemap = fs.readFileSync(sitemapFile, 'utf8')
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(match => match[1])
  if (!sitemapUrls.length || sitemapUrls.some(url => !(url === 'https://banger.su' || url.startsWith('https://banger.su/')) || url.includes('ramzolotnik.ru') || url.includes('/NEW-SITE-BANI/'))) {
    throw new Error('LiteHost staging sitemap must contain only production canonical URLs, never staging or GitHub Pages URLs')
  }
}
function verifyRenderedDocument(root, kind, name) {
  const elements = root.querySelectorAll(`[data-lead-document="${kind}"]`)
  if (elements.length !== 1 || elements[0].textContent !== leadDocumentBundle.documents[kind].text) {
    throw new Error(`Rendered ${kind} does not match the pinned lead archive: ${name}`)
  }
}
for (const route of ['privacy', 'politika', 'cookie', 'soglasie-pd', 'soglasie-reklama']) {
  const name = htmlFiles.find(name => name === `${route}.html` || name === `${route}/index.html`)
  if (!name) throw new Error(`Missing information route: ${route}`)
  const html = fs.readFileSync(path.join(root, name), 'utf8')
  if (leadsEnabled && route === 'soglasie-pd') {
    verifyRenderedDocument(htmlParser.parse(html), 'consent', name)
  }
  if (leadsEnabled && route === 'politika') {
    verifyRenderedDocument(htmlParser.parse(html), 'policy', name)
  }
  if (route === 'privacy' && (!html.includes('111684946') || !html.includes('отдельного сохранённого выбора посетителя') || !html.includes('подготовка и запуск скачивания PDF'))) {
    throw new Error('Current privacy page must explain the optional Metrika consent separately from the pinned lead form snapshot')
  } else if (route === 'cookie' && (!html.includes('111684946') || !html.includes('подготовка и запуск скачивания PDF'))) {
    throw new Error('Cookie page must describe the current analytics choice and tracked event categories')
  } else if (/не передаются третьим|база.*на территории РФ|требует проверки владельцем|черновик/iu.test(html)) {
    throw new Error(`Unapproved legal assertion: ${route}`)
  }
}
const sha = process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error('Invalid public release SHA')
const visitorStatsMode = isGitHubPagesProject ? 'demo' : isStagingBuild ? 'disabled' : visitorStatsRequested ? 'real-source-requested' : 'disabled'
const modelViewsEnabled = !isGitHubPagesProject && !isStagingBuild && modelViewsRequested
const finalProfile = leadsEnabled ? (isStagingBuild ? 'staging-online-leads' : 'online-leads') : 'visual-contacts'
fs.writeFileSync(path.join(root, 'release.json'), JSON.stringify({ profile: finalProfile, sha, basePath, staging: isStagingBuild, onlineLeads: leadsEnabled, modelViews: modelViewsEnabled, modelViewsDemo: isGitHubPagesProject, visitorStatsMode, analytics: analyticsEnabled, webvisor: analyticsEnabled, behaviorReplayRequiresConsent: analyticsEnabled, clickmap: analyticsEnabled, linkmap: analyticsEnabled, scrollmap: false, formAnalytics: false, weather: 'disabled', weatherTransport: 'none', embeddedYandex: automaticYandexEmbeds ? 'automatic' : false, promotionalOffer: true }) + '\n')
console.log(`Release export PASS: ${htmlFiles.length} HTML, profile ${finalProfile}, ${leadsEnabled ? `online lead form enabled through ${leadsEndpoint}` : 'contacts only'}, model views ${isGitHubPagesProject ? 'demo only on GitHub Pages' : modelViewsEnabled ? 'enabled' : 'disabled'}, visitor stats ${visitorStatsMode}, analytics ${analyticsEnabled ? `enabled after consent with counter ${metrikaId}; Webvisor and click/link maps require separate opt-in; scrollmap and form reports are unsupported on this SPA` : 'disabled'}, weather UI and snapshots disabled; legal acceptance required separately`)
