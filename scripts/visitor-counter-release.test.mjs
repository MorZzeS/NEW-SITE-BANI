import assert from 'node:assert/strict'
import fs from 'node:fs'
import ts from 'typescript'

const policySource = fs.readFileSync('src/lib/release-policy.ts', 'utf8')
const nextConfigSource = fs.readFileSync('next.config.js', 'utf8')
const footerSource = fs.readFileSync('src/components/analytics/SiteVisitorStats.tsx', 'utf8')
const modelCountSource = fs.readFileSync('src/components/catalog/ModelViewCount.tsx', 'utf8')
const modelCounterSource = fs.readFileSync('src/lib/model-view-counter.ts', 'utf8')
const modelEndpoint = fs.readFileSync('backend/spaceweb/public_html/model-views.php', 'utf8')
const metrikaEndpoint = fs.readFileSync('backend/spaceweb/public_html/metrika-stats.php', 'utf8')
const metrikaClient = fs.readFileSync('backend/spaceweb/private/metrika-stats.php', 'utf8')
const migration = fs.readFileSync('backend/spaceweb/migrations/20261202_visitor_stats_cache.sql', 'utf8')
const visitsEndpoint = fs.readFileSync('backend/spaceweb/public_html/site-visits.php', 'utf8')
const visitsMigration = fs.readFileSync('backend/spaceweb/migrations/20261209_site_visit_counts.sql', 'utf8')

function loadPolicy(env) {
  const output = ts.transpileModule(policySource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText
  const module = { exports: {} }
  const prior = { ...process.env }
  for (const key of ['BANGER_GITHUB_PAGES', 'NEXT_PUBLIC_BASE_PATH', 'NEXT_PUBLIC_SITE_VISITOR_STATS_ENABLED', 'NEXT_PUBLIC_MODEL_VIEWS_ENABLED', 'NEXT_PUBLIC_ANALYTICS_ENABLED', 'NEXT_PUBLIC_YANDEX_METRIKA_ID']) delete process.env[key]
  Object.assign(process.env, env)
  try {
    new Function('exports', 'require', 'module', output)(module.exports, name => {
      if (name === './lead-consent') return { leadDocumentBundle: {} }
      if (name === './lead-release-gate') return { isOnlineLeadReleaseReady: () => false }
      throw new Error(`Unexpected release-policy dependency: ${name}`)
    }, module)
    return module.exports.releasePolicy
  } finally {
    for (const key of Object.keys(process.env)) if (!(key in prior)) delete process.env[key]
    for (const [key, value] of Object.entries(prior)) process.env[key] = value
  }
}

const preview = loadPolicy({ BANGER_GITHUB_PAGES: 'true', NEXT_PUBLIC_BASE_PATH: '/NEW-SITE-BANI', NEXT_PUBLIC_SITE_VISITOR_STATS_ENABLED: 'true', NEXT_PUBLIC_MODEL_VIEWS_ENABLED: 'true', NEXT_PUBLIC_ANALYTICS_ENABLED: 'true', NEXT_PUBLIC_YANDEX_METRIKA_ID: '111684946' })
assert.equal(preview.visitorStatsDemo, true)
assert.equal(preview.visitorStats, false, 'GitHub Pages cannot call the production stats endpoint')
assert.equal(preview.modelViews, false, 'demo model counters cannot write to MySQL')
assert.equal(preview.analytics, false, 'test Pages cannot load Yandex analytics')

const production = loadPolicy({ BANGER_GITHUB_PAGES: 'true', NEXT_PUBLIC_BASE_PATH: '', NEXT_PUBLIC_SITE_VISITOR_STATS_ENABLED: 'true' })
assert.equal(production.visitorStatsDemo, false, 'demo data is impossible in a production build')
assert.equal(production.visitorStats, true, 'production can read the same-origin private endpoint when enabled')
assert.match(policySource, /process\.env\.NEXT_PUBLIC_BASE_PATH === '\/NEW-SITE-BANI'/, 'the Pages/production distinction must be identical during server rendering and browser hydration')
assert.doesNotMatch(policySource, /process\.env\.BANGER_GITHUB_PAGES/, 'client-shared release policy must not read a non-public build variable')
assert.match(nextConfigSource, /NEXT_PUBLIC_BASE_PATH:\s*githubPagesBasePath/u, 'Pages path flag must be compiled into both server and client renders')

assert.match(footerSource, /ДЕМО/)
assert.match(footerSource, /Сегодня:.*Всего:/)
assert.match(footerSource, /if \(demo \|\| !enabled\) return/)
assert.match(footerSource, /fetch\('\/site-visits\.php'/)
assert.doesNotMatch(footerSource, /metrika-stats|localStorage|sessionStorage|document\.cookie/)
assert.match(footerSource, /method: 'POST'/)
assert.match(footerSource, /visitRequest \?\?=/)
assert.match(footerSource, /Открытия сайта/)
assert.match(footerSource, /mode: 'same-origin'/)
assert.match(footerSource, /credentials: 'omit'/)
assert.match(footerSource, /cache: 'no-store'/)
assert.match(modelCountSource, /ДЕМО/)
assert.match(modelCountSource, /Демонстрационные данные/)
assert.match(modelCounterSource, /navigator\.webdriver/)
assert.match(modelCounterSource, /JSON\.stringify\(\{ modelId \}\)/)
assert.equal((modelCounterSource.match(/mode: 'same-origin'/g) ?? []).length, 2, 'model count fetches must use same-origin mode for endpoint policy')
assert.equal((modelCounterSource.match(/credentials: 'omit'/g) ?? []).length, 2, 'model count requests must not send browser cookies')
assert.doesNotMatch(modelCounterSource, /credentials: 'same-origin'/)
assert.doesNotMatch(modelCounterSource, /localStorage|document\.cookie|navigator\.userAgent\s*[,}]/)

assert.match(modelEndpoint, /HTTP_SEC_FETCH_SITE[\s\S]*same-origin/)
assert.match(modelEndpoint, /HTTP_SEC_FETCH_MODE[\s\S]*same-origin/)
assert.match(modelEndpoint, /HTTP_SEC_FETCH_DEST[\s\S]*empty/)
assert.doesNotMatch(modelEndpoint, /eventId|dedupe|request_id/i)
assert.match(modelEndpoint, /UPDATE model_view_counts SET views = views \+ 1/)
assert.match(modelEndpoint, /headlesschrome\|phantomjs\|lighthouse\|pagespeed\|playwright\|puppeteer\|selenium/i)

assert.match(metrikaEndpoint, /visitor_stats_enabled/)
assert.match(metrikaEndpoint, /visitor_stats_approved/)
assert.match(metrikaEndpoint, /metrika_read_token/)
assert.match(metrikaEndpoint, /site_visitor_stats_cache/)
assert.match(metrikaClient, /METRIKA_STATS_CACHE_SECONDS/)
assert.match(metrikaEndpoint, /GET_LOCK/)
assert.match(metrikaEndpoint, /HTTP_SEC_FETCH_SITE[\s\S]*same-origin/)
assert.match(metrikaEndpoint, /HTTP_SEC_FETCH_MODE[\s\S]*same-origin/)
assert.match(metrikaClient, /ym:s:isRobot/)
assert.match(metrikaClient, /'ym:s:users'/)
assert.match(metrikaClient, /Authorization: OAuth/)
assert.match(metrikaClient, /CURLOPT_SSL_VERIFYPEER => true/)
assert.match(metrikaClient, /CURLOPT_SSL_VERIFYHOST => 2/)
assert.match(metrikaClient, /return 'https:\/\/api-metrika\.yandex\.net\/stat\/v1\/data\?'/)
assert.match(metrikaEndpoint, /fetchMetrikaStatsUsers\(\$token, \$periodStart, \$today\)/)
assert.doesNotMatch(metrikaEndpoint, /array_sum\s*\(/, 'all-time unique visitors must come from one full-range report, not a sum of daily uniques')
assert.match(migration, /site_visitor_stats_cache/)

assert.match(visitsEndpoint, /HTTP_SEC_FETCH_SITE[\s\S]*same-origin/)
assert.match(visitsEndpoint, /HTTP_SEC_FETCH_MODE[\s\S]*same-origin/)
assert.match(visitsEndpoint, /HTTP_SEC_FETCH_DEST[\s\S]*empty/)
assert.match(visitsEndpoint, /HTTP_X_BANGER_VISIT/)
assert.match(visitsEndpoint, /HTTP_ORIGIN/)
assert.match(visitsEndpoint, /HTTP_HOST/)
assert.match(visitsEndpoint, /visitor_stats_enabled/)
assert.match(visitsEndpoint, /visitor_stats_approved/)
assert.match(visitsEndpoint, /visitor_stats_https_proxy_verified/)
assert.match(visitsEndpoint, /Europe\/Moscow/)
assert.match(visitsEndpoint, /UPDATE site_visit_counts SET total_views = total_views \+ 1/)
assert.match(visitsEndpoint, /GREATEST\(counter_date, \?\)/)
assert.match(visitsEndpoint, /beginTransaction/)
assert.match(visitsEndpoint, /rollBack/)
assert.doesNotMatch(visitsEndpoint, /metrika|REMOTE_ADDR|HTTP_COOKIE|session_start|setcookie|eventId|request_id/i)
assert.match(visitsMigration, /total_views BIGINT UNSIGNED/)
assert.doesNotMatch(visitsMigration.replace(/^--.*$/gm, ''), /visitor_id|ip_address|user_agent|request_id|cookie/i)

console.log('Visitor counter release, independent aggregates and privacy gates: PASS')
