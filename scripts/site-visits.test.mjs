import assert from 'node:assert/strict'
import fs from 'node:fs'
import ts from 'typescript'

const source = fs.readFileSync('src/components/analytics/SiteVisitorStats.tsx', 'utf8')
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
}).outputText

async function scenario({ demo = false, enabled = true, automated = false, response, reject = false }) {
  const requests = [], values = [], effects = []
  const module = { exports: {} }
  new Function('module', 'exports', 'require', 'window', 'fetch', output)(module, module.exports, name => {
    if (name === 'react') return {
      useState: initial => [initial, value => values.push(value)],
      useEffect: effect => effects.push(effect),
    }
    if (name === 'react/jsx-runtime') return { jsx: () => null, jsxs: () => null }
    if (name === 'lucide-react') return { Eye: () => null }
    if (name === '@/lib/release-policy') return { releasePolicy: { visitorStatsDemo: demo, visitorStats: enabled } }
    throw new Error(`Unexpected import: ${name}`)
  }, { navigator: { webdriver: automated, userAgent: 'Mozilla/5.0' } }, async (url, options) => {
    requests.push({ url, options })
    if (reject) throw new Error('offline')
    return { ok: true, json: async () => response }
  })
  module.exports.SiteVisitorStats()
  const effect = effects[0]
  const cleanup = effect()
  cleanup?.()
  effect() // StrictMode setup/cleanup/setup: only the active subscription receives data.
  await new Promise(resolve => setImmediate(resolve))
  return { requests, values }
}

const valid = await scenario({ response: { ok: true, today: 2, total: 9 } })
assert.equal(valid.requests.length, 1, 'StrictMode must not count twice')
assert.deepEqual(valid.values, [{ today: 2, total: 9 }])
assert.equal(valid.requests[0].url, '/site-visits.php')
assert.deepEqual(valid.requests[0].options, {
  method: 'POST', mode: 'same-origin', credentials: 'omit', cache: 'no-store',
  referrerPolicy: 'no-referrer', headers: { Accept: 'application/json', 'X-Banger-Visit': '1' },
})
for (const response of [null, { ok: false }, { ok: true, today: -1, total: 9 },
  { ok: true, today: 10, total: 9 }, { ok: true, today: 1, total: Number.MAX_SAFE_INTEGER + 1 }]) {
  assert.deepEqual((await scenario({ response })).values, [], 'invalid data must remain hidden')
}
const offline = await scenario({ reject: true })
assert.equal(offline.requests.length, 1, 'failed POST must not retry on remount')
assert.deepEqual(offline.values, [])
for (const options of [{ demo: true }, { enabled: false }, { automated: true }]) {
  assert.equal((await scenario(options)).requests.length, 0)
}
console.log('Site visit frontend: StrictMode, privacy request, malformed/offline hiding, demo/disabled/automation gates PASS')
