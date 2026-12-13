'use client'
import { HeroContactDisclosure } from '@/components/ui/HeroContactDisclosure'


import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { HeroVideoAction } from '@/components/ui/HeroVideoAction'
import { HeroTrustReveal } from '@/components/ui/HeroTrustReveal'
import { heroDesktopMedia, heroPhotoSources } from '@/lib/homepage-hero'
import { ArrowRight } from 'lucide-react'

const BathVideoViewer = dynamic(() => import('@/components/ui/BathVideoViewer'), { ssr: false })
const heroBackground = { light: 'var(--hero-day-image)', dark: 'var(--hero-night-image)' }

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false)
  const [heroTheme, setHeroTheme] = useState<{
    initial: keyof typeof heroBackground
    active: keyof typeof heroBackground
    alternateReady: boolean
  } | null>(null)
  useEffect(() => {
    const root = document.documentElement
    const desktop = window.matchMedia(heroDesktopMedia)
    const initial = root.dataset.theme === 'light' ? 'light' : 'dark'
    const alternate = initial === 'light' ? 'dark' : 'light'
    let disposed = false
    let generation = 0
    let alternateLoad: { src: string; ready: Promise<void> } | undefined
    setHeroTheme({ initial, active: initial, alternateReady: false })

    const loadAlternate = (priority: 'low' | 'high') => {
      const source = heroPhotoSources[alternate][desktop.matches ? 'full' : 'compact']
      if (alternateLoad?.src !== source) {
        const image = new window.Image()
        image.fetchPriority = priority
        image.src = source
        const ready: Promise<void> = image.decode().catch((error) => {
          if (alternateLoad?.ready === ready) alternateLoad = undefined
          throw error
        })
        alternateLoad = { src: source, ready }
      }
      return alternateLoad.ready
    }
    const sync = () => {
      const request = ++generation
      const next = root.dataset.theme === 'light' ? 'light' : 'dark'
      if (next === initial) {
        setHeroTheme((previous) => previous && { ...previous, active: initial })
        return
      }
      void loadAlternate('high').then(() => {
        if (disposed || request !== generation) return
        setHeroTheme({ initial, active: alternate, alternateReady: true })
      }).catch(() => { /* Keep the loaded photograph if the alternate cannot load. */ })
    }
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    const timer = setTimeout(() => {
      void loadAlternate('low').then(() => {
        if (!disposed) setHeroTheme((previous) => previous && { ...previous, alternateReady: true })
      }).catch(() => {})
    }, 3000)
    return () => {
      disposed = true
      generation++
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])
  return (
    <section className="theme-hero relative min-h-screen flex flex-col overflow-hidden">
      {/* Background image */}
      <div className="hero-scene absolute inset-0 z-0">
        <div
          className="hero-theme-render absolute inset-0"
          role="img"
          aria-label="Визуализация нашей бани на природе"
          style={heroTheme ? { backgroundImage: heroBackground[heroTheme.initial] } : undefined}
        />
        <div
          className="hero-theme-alternate absolute inset-0"
          aria-hidden="true"
          data-visible={heroTheme !== null && heroTheme.active !== heroTheme.initial}
          style={heroTheme?.alternateReady ? { backgroundImage: heroBackground[heroTheme.initial === 'light' ? 'dark' : 'light'] } : undefined}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Main hero content — pushed down from nav */}
        <div className="hero-main-content flex-1 flex items-stretch pb-3 md:pb-4">
          <div className="site-container w-full flex flex-col">
            <div className="hero-copy">
                {/* Headline */}
                <h1 className="hero-headline font-bold tracking-tight">
                  <span>Мобильные бани</span>{' '}<span>под ключ</span>
                </h1>

                {/* Subheading */}
                <div className="hero-subheading hero-reveal" style={{ animationDelay: '0.22s' }}>
                  <p>Собственное производство — город Раменское</p>
                  <p>Производитель мобильных бань с 2024 года</p>
                </div>
              </div>
            <div className="hero-actions hero-reveal relative flex flex-col items-stretch gap-3" style={{ animationDelay: '0.32s' }}>
              <Link href="/katalog/bani" className="btn-primary justify-center text-sm px-7 py-3.5">
                Смотреть каталог <ArrowRight className="w-4 h-4" />
              </Link>
              <HeroVideoAction onClick={() => setVideoOpen(true)} />
              <HeroContactDisclosure />
            </div>
          </div>
        </div>

        {/* Four equal trust items stay at the bottom of the hero. */}
        <div className="relative z-10 pb-6">
          <div className="site-container"><HeroTrustReveal /></div>
        </div>
      </div>
      {videoOpen && <BathVideoViewer onClose={() => setVideoOpen(false)} />}
    </section>
  )
}
