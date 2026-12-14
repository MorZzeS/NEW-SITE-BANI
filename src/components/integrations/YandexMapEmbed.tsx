'use client'

import { type CSSProperties } from 'react'
import { ExternalLink, Factory, MapPin, MapPinned } from 'lucide-react'
import { useTheme } from '@/components/ui/ThemeProvider'

const YANDEX_HOSTS = ['yandex.ru', 'yandex.com', 'yandex.com.tr'] as const

function trustedYandexUrl(value?: string) {
  if (!value) return null
  try {
    const url = new URL(value)
    const host = url.hostname.toLowerCase()
    const trustedHost = YANDEX_HOSTS.some((domain) => host === domain || host.endsWith(`.${domain}`))
    return url.protocol === 'https:' && trustedHost && !url.username && !url.password && !url.port ? url.toString() : null
  } catch {
    return null
  }
}

export type YandexMapEmbedProps = {
  /** Approved public map URL opened only after an explicit visitor click. */
  mapUrl?: string
  title?: string
  className?: string
}

/**
 * The map iframe is intentionally not embedded because its provider supplies
 * third-party advertising. This first-party schematic makes no external request;
 * the visitor can open the approved map only by clicking the link below.
 */
export function YandexMapEmbed({
  mapUrl,
  title = 'Адреса и маршруты',
  className = '',
}: YandexMapEmbedProps) {
  const { theme } = useTheme()
  const safeMapUrl = trustedYandexUrl(mapUrl)
  const style = { '--integration-accent': 'var(--color-accent)' } as CSSProperties

  return (
    <section
      aria-labelledby="yandex-map-title"
      data-theme-mode={theme}
      className={`glass rounded-[var(--radius-lg)] p-5 sm:p-6 ${className}`.trim()}
      style={style}
    >
      <div className="flex items-start gap-3">
        <MapPinned aria-hidden="true" size={22} className="shrink-0 text-[var(--integration-accent)]" />
        <h2 id="yandex-map-title" className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
      </div>

      <div
        data-map-location-panel
        role="img"
        aria-label="Условная схема двух площадок в Раменском, не в масштабе и без улиц"
        className="mt-5 flex h-[360px] flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--glass-border-subtle)] bg-[var(--glass-bg-dark)] p-6 text-center"
      >
        <div className="flex items-center justify-center gap-4 text-[var(--integration-accent)]" aria-hidden="true">
          <Factory size={28} />
          <span className="w-12 border-t-2 border-dashed border-[var(--glass-border)]" />
          <MapPin size={28} />
        </div>
        <p className="mt-5 text-lg font-semibold text-[var(--color-text)]">Две площадки в Раменском</p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
          Это условная схема, не карта района. Адреса и маршруты к каждой площадке указаны в карточках выше.
        </p>
      </div>

      <div data-yandex-map-links>
        {safeMapUrl ? (
          <a
            href={safeMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--glass-border)] px-4 py-2 text-sm font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-color)]"
          >
            Открыть расположение в Яндекс Картах
            <ExternalLink aria-hidden="true" size={15} />
          </a>
        ) : null}
      </div>
    </section>
  )
}
