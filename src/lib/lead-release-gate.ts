type ReleaseDocument = { version?: unknown; text?: unknown; sha256?: unknown }
type ReleaseBundle = { approved?: unknown; documents?: unknown } | null | undefined
type LeadReleaseEnvironment = 'production' | 'staging'

/**
 * A configured HTTPS endpoint alone must never activate a public lead form.
 * Contract 3 and the complete reviewed document bundle are required as well.
 * Hash contents are verified asynchronously by OnlineLeadForm before enabling submit.
 */
export function isOnlineLeadReleaseReady(endpoint: string | undefined, contract: string | undefined, bundle: ReleaseBundle, environment: LeadReleaseEnvironment = 'production'): boolean {
  if (contract !== '3' || bundle?.approved !== true || !bundle.documents || typeof bundle.documents !== 'object' || Array.isArray(bundle.documents)) return false
  const docs = bundle.documents as Record<string, ReleaseDocument>
  if (Object.keys(docs).sort().join(',') !== 'checkbox,consent,policy') return false
  for (const kind of ['checkbox', 'consent', 'policy']) {
    const document = docs[kind]
    if (!document || typeof document !== 'object' || typeof document.version !== 'string' || !document.version || typeof document.text !== 'string' || !document.text || typeof document.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(document.sha256)) return false
  }
  try {
    const target = new URL(endpoint || '')
    const expectedOrigin = environment === 'staging' ? 'https://ramzolotnik.ru' : 'https://banger.su'
    return target.origin === expectedOrigin && target.pathname === '/leads.php' && !target.username && !target.password && !target.search && !target.hash
  } catch {
    return false
  }
}
