'use client'

import { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'
import { releasePolicy } from '@/lib/release-policy'

type VisitorStats = { today: number; total: number }
const DEMO_STATS: VisitorStats = { today: 24, total: 1286 }

function parseVisitorStats(value: unknown): VisitorStats | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  if (record.ok !== true || !Number.isSafeInteger(record.today) || !Number.isSafeInteger(record.total)) return null
  if ((record.today as number) < 0 || (record.total as number) < (record.today as number)) return null
  return { today: record.today as number, total: record.total as number }
}

export function SiteVisitorStats() {
  const demo = releasePolicy.visitorStatsDemo
  const enabled = releasePolicy.visitorStats
  const [stats, setStats] = useState<VisitorStats | null>(demo ? DEMO_STATS : null)

  useEffect(() => {
    if (demo || !enabled) return
    let active = true
    void fetch('/metrika-stats.php', {
      method: 'GET',
      mode: 'same-origin',
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      headers: { Accept: 'application/json' },
    }).then(async response => {
      if (!response.ok) return null
      return parseVisitorStats(await response.json())
    }).then(value => {
      if (active && value) setStats(value)
    }).catch(() => undefined)
    return () => { active = false }
  }, [demo, enabled])

  if (!stats || (!demo && !enabled)) return null
  const number = (value: number) => value.toLocaleString('ru-RU')

  return <div
    className="flex min-h-5 items-center justify-center gap-1.5 text-[10px] leading-none text-cream/40 sm:justify-end sm:text-[11px]"
    data-visitor-stats-mode={demo ? 'demo' : 'live'}
    aria-label={`${demo ? 'Демонстрационные данные. ' : ''}Сегодня: ${number(stats.today)}. Всего: ${number(stats.total)}.`}
  >
    <Eye aria-hidden="true" size={12} />
    <span>{demo ? 'ДЕМО · ' : ''}Сегодня: {number(stats.today)} · Всего: {number(stats.total)}</span>
  </div>
}
