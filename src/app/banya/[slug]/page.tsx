import { ModelConfigurationProvider } from '@/components/catalog/ModelConfigurationContext'
import { ModelBaseConfiguration } from '@/components/catalog/ModelBaseConfiguration'
import { ModelBaseSpecification } from '@/components/catalog/ModelBaseSpecification'
import { ModelTechnicalDimensions } from '@/components/catalog/ModelTechnicalDimensions'
import { PremiumConfigurationInfo } from '@/components/catalog/PremiumConfigurationInfo'
import { modelFeatures } from '@/data/model-configuration'
import { ModelOverview } from '@/components/catalog/ModelOverview'
import { ModelViewTracker } from '@/components/catalog/ModelViewCount'
import { PresentedExecution } from '@/components/catalog/PresentedExecution'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Check, Phone } from 'lucide-react'
import { formatPrice, saunas, publishedSaunas, siteSettings } from '@/data'
import { SaunaCard } from '@/components/catalog/SaunaCard'
import { saunaInteriorExamples, barnInteriorExamples } from '@/data/interior-examples'
import { ModelPrices } from '@/components/catalog/ModelPrices'
import { ProductGallery } from '@/components/catalog/ProductGallery'
import type { Metadata } from 'next'
import { withBasePath } from '@/lib/site-path'
import { getModelSeoDescription } from '@/lib/model-seo'
import { serializeJsonLd, saunaBreadcrumbSchema, saunaProductSchema } from '@/lib/structured-data'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return saunas.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const sauna = saunas.find((s) => s.slug === slug)
  if (!sauna) return {}
  const BASE = 'https://banger.su'
  const canonical = `${BASE}/banya/${sauna.slug}`
  // OG image: prefer full URL
  const ogImage = sauna.image.startsWith('http') ? sauna.image : `${BASE}${sauna.image}`
  const description = getModelSeoDescription(sauna, 'sauna')
  return {
    title: `${sauna.name} — мобильная баня ${sauna.size}`,
    description,
    ...(sauna.isPublished === false ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical },
    openGraph: {
      url: canonical,
      title: `${sauna.name} — мобильная баня ${sauna.size}`,
      description,
      images: [{ url: ogImage, alt: sauna.name }],
    },
    twitter: { description },
  }
}

export default async function SaunaPage({ params }: Props) {
  const { slug } = await params
  const sauna = saunas.find((s) => s.slug === slug)
  if (!sauna) notFound()
  if (sauna.isPublished === false) return (
    <main className="pt-28 pb-20"><div className="site-container">
      <h1 className="text-3xl font-bold text-cream mb-4">{sauna.name}</h1>
      <p className="text-cream/70 mb-6">Модель временно недоступна. Выберите актуальную модель в каталоге.</p>
      <Link className="btn-primary" href="/katalog/bani">Перейти в актуальный каталог</Link>
    </div></main>
  )

  const interiorImages = sauna.slug === 'barn-premium' && barnInteriorExamples.length ? barnInteriorExamples : saunaInteriorExamples

  const related = publishedSaunas.filter((s) => s.series === sauna.series && s.id !== sauna.id).slice(0, 3)
  const jsonLdSchemas = [saunaProductSchema(sauna), saunaBreadcrumbSchema(sauna)]

  return (
    <ModelConfigurationProvider key={sauna.id} model={sauna} optionsEnabled={sauna.slug !== 'barn-premium'}><ModelViewTracker modelId={sauna.id} /><div className="pt-24 pb-20">
      {jsonLdSchemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />)}
      <div className="site-container">
        {/* Breadcrumb */}
        <nav aria-label="Хлебные крошки" className="flex items-center gap-2 text-sm text-cream/50 mb-8">
          <a href={withBasePath('/')} className="hover:text-cream transition-colors">Главная</a>
          <span>/</span>
          <Link href="/katalog/bani" className="hover:text-cream transition-colors">Мобильные бани</Link>
          <span>/</span>
          <span aria-current="page" className="text-cream">{sauna.name}</span>
        </nav>

        <ModelOverview model={sauna} />
        <PresentedExecution model={sauna} />
        {sauna.executionFeatures?.length ? <section className="mb-10 rounded-2xl border border-gold-400/30 bg-gold-400/5 p-5 sm:p-6" aria-labelledby="model-execution-features" data-included-execution-features>
          <h2 id="model-execution-features" className="text-xl font-bold text-cream">Особенности исполнения уже учтены в цене</h2>
          <p className="mt-2 text-sm text-cream/70">Цена модели «{sauna.name}» — {formatPrice(sauna.priceFrom)} ₽. Перечисленные позиции не прибавляются к ней повторно.</p>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm text-cream/85 sm:grid-cols-2">
            {sauna.executionFeatures.map(feature => <li key={feature} className="flex items-start gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><span>{feature}</span></li>)}
          </ul>
        </section> : null}
        <ModelBaseSpecification model={sauna} />
        {!!interiorImages.length && <div className="mb-16">
          <p className="text-sm text-cream/60 mb-6">Пример внутреннего исполнения. Фактическое исполнение зависит от выбранной комплектации.</p>
          <ProductGallery title="Варианты внутреннего исполнения" items={interiorImages.map((src, i) => ({
            src, type: 'INTERIOR_EXAMPLE' as const,
            alt: `Вариант внутреннего исполнения — фото ${i + 1}`,
            label: 'Вариант внутреннего исполнения',
          }))} />
        </div>}

        {/* Description */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-cream mb-4">О модели</h2>
            <p className="text-cream/70 leading-relaxed text-base mb-6">{sauna.description}</p>

            {/* Features */}
            <dl className="model-parameters">
              {modelFeatures(sauna).map((feature, i) => <div key={feature}><dt>Особенность {i + 1}</dt><dd>{feature}</dd></div>)}
            </dl>
          </div>

          {/* Specs */}
          <div>
            <h2 className="text-2xl font-bold text-cream mb-4">Характеристики модели</h2>
            <div className="glass rounded-2xl overflow-hidden">
              {sauna.specs.map((spec, i) => (
                <div key={spec.label}
                  className={`grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 px-5 py-3.5 ${i !== sauna.specs.length - 1 ? 'border-b border-white/8' : ''}`}>
                  <span className="text-sm text-cream/55">{spec.label}</span>
                  <span className="text-sm font-semibold text-cream text-right break-words">{spec.value}</span>
                </div>
              ))}
              <ModelTechnicalDimensions model={sauna} />
            </div>
          </div>
        </div>

        {sauna.slug === 'barn-premium' ? <PremiumConfigurationInfo model={sauna} /> : <ModelBaseConfiguration key={sauna.id} model={sauna} />}

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-cream mb-6">Похожие модели</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((s) => <SaunaCard key={s.id} sauna={s} />)}
            </div>
          </div>
        )}
      </div>
    </div></ModelConfigurationProvider>
  )
}
