'use client'

import { useEffect, useState } from 'react'
import { analyticsEntryQuery } from '@/lib/analytics-path'
import { withBasePath } from '@/lib/site-path'

const catalogUrl = withBasePath('/katalog/bani')

export function KatalogRedirect() {
  const [destination, setDestination] = useState(catalogUrl)

  useEffect(() => {
    // The destination owns the first pageview. Forward only permitted entry tags.
    const target = catalogUrl + analyticsEntryQuery(window.location.search)
    setDestination(target)
    window.location.replace(target)
  }, [])

  return (
    <main className="site-container min-h-[50vh] py-32 text-center">
      <h1 className="text-3xl font-bold text-cream">Каталог мобильных бань</h1>
      <p className="mt-4 text-cream/70">Переходим к моделям бань.</p>
      <a className="btn-primary mt-6 inline-flex" href={destination}>Открыть каталог бань</a>
    </main>
  )
}
