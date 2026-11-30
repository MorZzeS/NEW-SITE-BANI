import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import '@/components/sections/real-works.css'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import { PageTransition } from '@/components/ui/PageTransition'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import CookieConsent from '@/components/privacy/CookieConsent'
import { siteSettings } from '@/data'
import { themeScript } from '@/lib/theme'
import { basePath } from '@/lib/site-path'

const isTestBuild = process.env.NEXT_PUBLIC_SITE_MODE === 'test'

const brandStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://banger.su/#organization',
      name: 'Бани Герасимов',
      alternateName: ['BANGER', 'BANGER.SU'],
      url: 'https://banger.su/',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://banger.su/#website',
      url: 'https://banger.su/',
      name: 'Бани Герасимов',
      publisher: { '@id': 'https://banger.su/#organization' },
      inLanguage: 'ru-RU',
    },
  ],
}

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Бани Герасимов — мобильные бани и дома под ключ',
    template: '%s | Бани Герасимов',
  },
  description: 'Производство и продажа мобильных бань и домов. Доставка и установка по Москве и регионам Центральной России. Собственное производство, гарантия качества.',
  keywords: ['мобильная баня', 'баня под ключ', 'купить баню', 'мобильный дом', 'баня на колёсах', 'Бани Герасимов', 'BANGER', 'Исток', 'Скандинавия', 'Север'],
  authors: [{ name: 'Бани Герасимов' }],
  metadataBase: new URL('https://banger.su'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  alternates: {
    canonical: 'https://banger.su',
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://banger.su',
    siteName: 'Бани Герасимов',
    title: 'Бани Герасимов — мобильные бани и дома под ключ',
    description: 'Производство и продажа мобильных бань и домов. Доставка и установка по Москве и регионам Центральной России.',
    images: [{
      url: 'https://banger.su/images/hero/hero-bg.webp',
      width: 1671,
      height: 941,
      alt: 'Бани Герасимов — мобильные бани и дома',
    }],
  },
  robots: { index: true, follow: true },
}

metadata.robots = isTestBuild ? { index: false, follow: false } : { index: true, follow: true }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={inter.variable} suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandStructuredData).replace(/</g, '\\u003c') }} />
        {/* Anti-flash theme script — runs before paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: `if(location.pathname==='${basePath}/'||location.pathname==='${basePath}'){const l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';l.href='${basePath}/images/hero/hero-'+(document.documentElement.dataset.theme==='light'?'day':'night')+'.webp';document.head.appendChild(l)}` }} />
      </head>
      <body className="min-h-screen flex flex-col" data-release-profile="visual-contacts" data-site-mode={isTestBuild ? 'test' : 'production'}>
        <ThemeProvider>
          <Header settings={siteSettings} />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer settings={siteSettings} />
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  )
}
