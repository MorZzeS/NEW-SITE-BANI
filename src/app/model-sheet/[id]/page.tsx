import { defaultOpenGraph } from '@/lib/site-metadata'
import { isRamenskoeComfort, RAMENSKOE_COMFORT, RAMENSKOE_COMFORT_DELIVERY, modelFeatures, modelBaseConfiguration } from '@/data/model-configuration'
import { notFound } from 'next/navigation'
import { saunas, homes, siteSettings } from '@/data'
import { DownloadModelPdfButton } from '@/components/catalog/DownloadModelPdfButton'
import { ModelConfigurationProvider } from '@/components/catalog/ModelConfigurationContext'
import { PrintModelButton } from '@/components/catalog/PrintModelButton'
import { withBasePath } from '@/lib/site-path'
import { webImage } from '@/lib/web-image'
const models = [...saunas, ...homes]
export function generateStaticParams() { return models.map(model => ({ id: model.id })) }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const model = models.find(m => m.id === id)
  const title = `${model?.name ?? 'Модель'} — информация для клиента`
  const description = `${model?.name ?? 'Модель'}${model ? `, ${model.size}` : ''}: характеристики, базовая комплектация и стоимость. Печатная информация о выбранной модели BANGER.SU.`
  const canonical = `https://banger.su/model-sheet/${id}`
  return {
    title, description,
    alternates: { canonical },
    openGraph: { ...defaultOpenGraph, title, description, url: canonical, images: model ? [{ url: `https://banger.su${model.image}`, alt: model.name }] : defaultOpenGraph.images },
    robots: { index: false, follow: false },
  }
}
export default async function ModelSheet({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const model = models.find(m => m.id === id)
  if (!model) notFound()
  if (model.isPublished === false) return <main className="pt-28 pb-20"><div className="site-container">
    <h1 className="text-3xl font-bold text-cream mb-4">{model.name}</h1>
    <p className="text-cream/70 mb-6">Модель временно недоступна. Выберите актуальную модель в каталоге.</p>
    <a className="btn-primary" href={withBasePath('/katalog/bani')}>Перейти в актуальный каталог</a>
  </div></main>
  return <article className="model-sheet">
    <div className="print-model-action mb-6"><ModelConfigurationProvider model={model} optionsEnabled={false}><DownloadModelPdfButton model={model} /></ModelConfigurationProvider><PrintModelButton /><p className="text-sm mt-3">PDF содержит базовую комплектацию. PDF с выбранными опциями можно скачать на странице модели.</p></div>
    <header className="sheet-heading"><span>БАНИ ГЕРАСИМОВ · BANGER.SU</span><p>Информация о модели</p></header>
    <h1>{model.name}</h1><p>{model.article} · {model.size} · площадь застройки {model.area} м²</p>
    <div className="sheet-images"><figure><img src={webImage(model.image)} alt={model.name} /><figcaption>Визуализация модели</figcaption></figure>
      {model.floorPlan && <figure><img src={webImage(model.floorPlan)} alt={`Планировка ${model.name}`} /><figcaption>Планировка модели</figcaption></figure>}</div>
    <p>{model.description}</p>
    <h2>Стоимость</h2><p>{model.specs.find(spec => spec.label === 'Исполнение')?.value}</p><p className="sheet-price">{model.priceFrom.toLocaleString('ru-RU')} ₽</p>
    {model.priceVariants?.map(v => <p key={v}>{v}</p>)}
    <h2>Характеристики</h2><dl className="model-parameters">
      <div><dt>Размер</dt><dd>{model.size}</dd></div><div><dt>Площадь застройки</dt><dd>{model.area} м²</dd></div><div><dt>Артикул</dt><dd>{model.article}</dd></div>
      {model.specs.filter(s => !['Размер','Площадь застройки'].includes(s.label)).map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
    <h2>Комплектация и особенности по каталогу</h2><ul>{modelFeatures(model).map(f => <li key={f}>{f}</li>)}</ul>
    <h2>{isRamenskoeComfort(model) ? RAMENSKOE_COMFORT : 'Базовая комплектация'}</h2><dl className="model-parameters">{modelBaseConfiguration(model).map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
    {'series' in model && model.presentedFeatures?.length ? <><h2>Особенности индивидуального исполнения</h2><ul>{model.presentedFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul><p>Стоимость и состав индивидуальных решений согласуются отдельно.</p></> : null}
    <p className="sheet-note">{isRamenskoeComfort(model) ? RAMENSKOE_COMFORT_DELIVERY : 'Окончательное исполнение, доставка и монтаж согласуются при заказе.'} Дополнительные опции рассчитываются отдельно.</p>
    <footer className="sheet-footer">BANGER.SU · <a href={`tel:${siteSettings.phone}`}>{siteSettings.phoneDisplay}</a> · <a href={`tel:${siteSettings.phone2}`}>{siteSettings.phoneDisplay2}</a><br />{siteSettings.email} · {siteSettings.addressShowroom}</footer>
  </article>
}

