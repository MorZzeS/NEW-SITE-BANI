'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { DownloadModelPdfButton } from './DownloadModelPdfButton'
import { formatPrice } from '@/data'
import { isRamenskoeComfort, RAMENSKOE_COMFORT, RAMENSKOE_COMFORT_DELIVERY } from '@/data/model-configuration'
import { optionCategories } from '@/data/options'
import type { Home, Sauna } from '@/types'
import { CTAFormInline } from '@/components/forms/CTAFormInline'
import { configurationManagerText } from '@/lib/model-configuration-selection'
import { isLogisticsOption, preliminaryOptionPriceText, resolveOptionPrice } from '@/lib/logistics'
import { DeliveryFields } from './DeliveryFields'
import { optionCountLabel, optionQuantityLimit, optionSelectionGroup } from '@/lib/equipment-selection'
import { modelOptionAvailability } from '@/lib/model-option-availability'
import { useModelConfiguration } from './ModelConfigurationContext'
import { ConfigurationCategoryTitle, ConfigurationOption } from './ConfigurationOption'
import styles from './ModelBaseConfiguration.module.css'
import { webImage } from '@/lib/web-image'

type Option = ReturnType<typeof modelOptionAvailability>[number]['option']

function optionPrice(option: Option) {
  if (option.salePrice === null && 'confirmedRetailPrice' in option && typeof option.confirmedRetailPrice === 'number') {
    return `Полная цена печи ${formatPrice(option.confirmedRetailPrice)}; доплата за замену не определена`
  }
  return option.salePrice === null ? 'Стоимость по согласованию' : `${preliminaryOptionPriceText(option.id, option.salePrice)}${option.priceUnit === 'шт.' ? ' / 1 шт.' : option.id === 'ceiling-height' ? ' / 10 см' : ''}`
}

export function ModelBaseConfiguration({ model }: { model: Sauna | Home }) {
  const { configuration, selectedIds, toggleOption, setOptionQuantity, resetSelection, promotionalDiscount, setDeliveryDistrict, setDeliveryAddress } = useModelConfiguration()
  const [pageUrl, setPageUrl] = useState('')
  const formRef = useRef<HTMLDivElement>(null)
  const availability = useMemo(() => modelOptionAvailability(model), [model])
  const available = useMemo(() => availability.filter(row => row.status === 'available' || row.status === 'unknown'), [availability])
  const included = useMemo(() => availability.filter(row => row.status === 'included'), [availability])
  const unknown = useMemo(() => availability.filter(row => row.status === 'unknown'), [availability])
  const unavailable = useMemo(() => availability.filter(row => row.status === 'unavailable'), [availability])
  const comfort = isRamenskoeComfort(model)
  const selected = configuration.options
  const knownTotal = configuration.optionsSubtotal
  const unpricedCount = configuration.unpricedCount
  const selectedIdsSet = new Set(selectedIds)
  const { discount, discountLabel, total } = configuration
  const basePriceText = formatPrice(model.priceFrom)
  const hasLogisticsEstimate = configuration.options.some(option => option.id === 'delivery' || option.id === 'crane-unload')
  const hasUnpriced = configuration.unpricedCount > 0
  const totalText = `${hasLogisticsEstimate || hasUnpriced ? 'от ' : ''}${formatPrice(total)}`
  const assemblyOption = configuration.options.find(option => option.id === 'onsite-assembly')
  const transportOptions = configuration.options.filter(option => option.id === 'delivery' || option.id === 'crane-unload')
  const transportSubtotal = transportOptions.reduce((sum, option) => sum + (option.price ?? 0) * option.quantity, 0)
  const unpricedTransport = transportOptions.some(option => option.price === null)
  const configurationNote = [configurationManagerText(configuration), pageUrl ? `Страница модели: ${pageUrl}` : ''].filter(Boolean).join('\n')

  useEffect(() => {
    setPageUrl(`${window.location.origin}${window.location.pathname}`)
  }, [model.id])

  function goToContacts() {
    formRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
    formRef.current?.querySelector<HTMLElement>('input, [data-release-profile]')?.focus({ preventScroll: true })
  }

  function renderAvailableCategories() {
    return optionCategories.map(category => {
      const items = available.filter(row => row.option.category === category)
      if (!items.length) return null
      return <details className={styles.optionCategory} key={category}>
        <summary><ConfigurationCategoryTitle name={category} count={optionCountLabel(items.length)} /></summary>
        {category === 'Логистика' && <DeliveryFields id={`model-${model.id}`} deliveryIncluded={comfort} district={configuration.deliveryDistrict} address={configuration.deliveryAddress} onDistrict={setDeliveryDistrict} onAddress={setDeliveryAddress} />}
      <div className={styles.optionList}>
          {items.map(({ option, status }) => <ConfigurationOption key={option.id} option={isLogisticsOption(option.id) ? { ...option, salePrice: resolveOptionPrice(option, configuration.deliveryDistrict) } : option} checked={selectedIdsSet.has(option.id)} onToggle={() => toggleOption(option.id)} inputId={`model-option-${model.id}-${option.id}`} groupName={optionSelectionGroup(option.id) ? `model-${optionSelectionGroup(option.id)}-${model.id}` : undefined} price={isLogisticsOption(option.id) && resolveOptionPrice(option, configuration.deliveryDistrict) === null ? 'Индивидуальный расчёт' : optionPrice(option)} status={status}>
            {optionQuantityLimit(option) > 1 && selectedIdsSet.has(option.id) && <label className="mt-3 flex flex-wrap items-center gap-3 text-sm text-cream/85" htmlFor={option.id === 'ceiling-height' ? `ceiling-steps-${model.id}` : `quantity-${model.id}-${option.id}`}>
              <span>{option.id === 'ceiling-height' ? 'Увеличение высоты, шагов по 10 см:' : 'Количество, шт.:'}</span>
              <input id={option.id === 'ceiling-height' ? `ceiling-steps-${model.id}` : `quantity-${model.id}-${option.id}`} type="number" min={1} max={optionQuantityLimit(option)} step={1} className="input-glass w-20 rounded-lg px-2 py-2" value={configuration.options.find(item => item.id === option.id)?.quantity ?? 1} onChange={event => setOptionQuantity(option.id, Number(event.target.value))} />
              {option.salePrice !== null && <strong>+{formatPrice(option.salePrice * (configuration.options.find(item => item.id === option.id)?.quantity ?? 1))}</strong>}
            </label>}
          </ConfigurationOption>)}
        </div>
      </details>
    })
  }

  function renderStatusRows(rows: typeof availability, kind: 'included' | 'unknown' | 'unavailable') {
    return rows.map(({ option, reason, source, status }) => <li className={styles.statusRow} data-option-id={option.id} data-option-price={option.salePrice ?? ''} data-option-status={status} data-option-selectable="false" key={option.id}>
      <span className={styles.statusIcon} aria-hidden="true">{kind === 'included' ? '✓' : kind === 'unavailable' ? '×' : '!'}</span>
      <div className={styles.statusBody}>
        <p className={styles.statusName}>{option.name}{kind === 'included' ? ' — Включено' : option.salePrice === null && 'confirmedRetailPrice' in option && typeof option.confirmedRetailPrice === 'number' ? ` — полная цена печи ${formatPrice(option.confirmedRetailPrice)}; доплата за замену не определена` : option.salePrice === null ? ' — цена по запросу' : ` — опубликованная цена ${formatPrice(option.salePrice)}${option.priceUnit === 'шт.' ? ' / 1 шт.' : ''}`}</p>
        <p className={styles.statusReason}>{reason}</p>
        <p className={styles.statusSource}>{source}</p>
      </div>
    </li>)
  }

    return <section id={`model-calculator-${model.id}`} style={{ scrollMarginTop: '7rem' }} className={`${styles.configuration} mb-16`} aria-label={`Калькулятор опций для модели ${model.name}`}>
    <section className={styles.calculator} data-model-option-calculator={model.id} data-base-price={model.priceFrom} data-discount={discount} data-promotion={promotionalDiscount ? 'exit-intent' : ''} data-available-count={available.length} data-included-count={included.length} data-unknown-count={unknown.length} aria-labelledby={`model-options-title-${model.id}`}>
      <div className={styles.calculatorGrid}>
        <aside className={styles.summary} aria-label={`Итог расчёта для модели ${model.name}`}>
          <div className={`${styles.modelVisual} ${model.image.includes('/bg-28/') ? styles.wideModelVisual : ''}`}>
            <Image src={webImage(model.image)} alt={model.name} fill sizes="(max-width: 900px) 100vw, 360px" />
            <span className={styles.visualLabel}>Выбранная модель</span>
          </div>
          <div className={styles.modelDetails}>
            <p className={styles.eyebrow}>{model.article ?? 'Ваша модель'}</p>
            <h3>{model.name}</h3>
            <p className={styles.modelSize}>{model.size}{model.area ? <> <span aria-hidden="true">·</span> Площадь застройки {model.area} м²</> : null}</p>
            <p className={styles.modelDescription}>{model.description}</p>
          </div>
          <div className={styles.priceBreakdown}>
            <p className={styles.eyebrow}>Предварительный расчёт</p>
            <dl className={`${styles.summaryRows} ym-hide-content`}>
              <div><dt>{comfort ? RAMENSKOE_COMFORT : 'Базовая комплектация'}</dt><dd>{basePriceText}</dd></div>
              <div><dt>Дополнительное оборудование</dt><dd>+{formatPrice(configuration.equipmentSubtotal)}</dd></div>
              {transportOptions.length > 0 && <div><dt>Доставка и разгрузка</dt><dd>{unpricedTransport ? 'Индивидуальный расчёт' : `от ${formatPrice(transportSubtotal)}`}</dd></div>}
              {assemblyOption && <div><dt>Сборка и установка</dt><dd>+{formatPrice(assemblyOption.price! * assemblyOption.quantity)}</dd></div>}
              <div data-discount-row={discount ? 'applied' : 'none'}><dt>{discount ? discountLabel : 'Скидка'}</dt><dd>{discount ? `−${formatPrice(discount)}` : 'не применена'}</dd></div>
            </dl>
            <details className={`${styles.selectedDetails} ym-hide-content`} open>
              <summary>Выбранные дополнения <span>{optionCountLabel(selected.length)}</span></summary>
              {selected.length > 0 ? <ul className={styles.selectedList} aria-label="Выбранные опции">
                {selected.map(option => {
                  const quantity = configuration.options.find(item => item.id === option.id)?.quantity ?? 1
                  return <li key={option.id}>
                    <span>{option.name}{option.id === 'ceiling-height' ? ` (+${quantity * 10} см)` : quantity > 1 ? ` · ${quantity} шт.` : ''}</span>
                    <strong>{option.price === null ? 'По согласованию' : preliminaryOptionPriceText(option.id, option.price, quantity)}</strong>
                  </li>
                })}
              </ul> : <p className={styles.emptySelection}>Пока без дополнений. Выберите подходящие опции справа — они появятся здесь.</p>}
            </details>
            <div className={`${styles.total} ym-hide-content`} role="status" aria-live="polite" aria-atomic="true" data-selected-count={selected.length} data-known-options-total={knownTotal} data-estimated-total={total} data-discount={discount} data-selected-option-ids={selected.map(option => option.id).join(',')}>
              <span>{hasLogisticsEstimate || hasUnpriced ? 'Предварительный итог от' : 'Предварительный итог'}{unpricedCount ? ' (без опций по согласованию)' : ''}</span>
              <strong key={total}>{totalText}</strong>
            </div>
            {unpricedCount > 0 && <p className={styles.unavailable}>В сумму не включены {optionCountLabel(unpricedCount)} индивидуального расчёта.</p>}
            {transportOptions.some(option => option.price !== null) && <p className={styles.unavailable}>Стоимость доставки указана как ориентир «от». Условия подъезда и разгрузку уточнит менеджер.</p>}
            {discount > 0 && <p className={styles.availabilityNote}>Скидка 15 000 ₽ применена по действующей акции для бань; окончательные условия подтверждаются при оформлении.</p>}
            <p className={styles.summaryFine}>{comfort ? RAMENSKOE_COMFORT_DELIVERY : 'Базовая цена указана без стоимости доставки.'} Применимость дополнений и окончательная комплектация подтверждаются при заказе.</p>
            <button type="button" className={styles.requestButton} data-calculator-request onClick={goToContacts}>Оставить заявку на эту комплектацию</button>
            <button type="button" className={styles.resetButton} data-calculator-reset onClick={resetSelection}>Сбросить выбор</button>
            <div className="mt-4"><DownloadModelPdfButton model={model} /></div>
          </div>
        </aside>

        <div className={styles.optionGroups}>
          <header className={styles.calculatorIntro}>
            <p className={styles.eyebrow}>Расчёт для {model.article ?? model.id}</p>
            <h2 id={`model-options-title-${model.id}`}>{'series' in model ? 'Дополните свою баню' : 'Дополните свой дом'}</h2>
            <p>Отметьте доступные дополнения для модели «{model.name}». Калькулятор использует опубликованные цены каталога и не меняет базовую стоимость.</p>
            <p className={styles.compatibility} id={`model-options-matrix-${model.id}`}>Расчёт предварительный. Применимость дополнений, размеры проёмов и состав работ подтверждает менеджер для выбранной модели. Уже включённые позиции повторно не оплачиваются.</p>
          </header>

          <div role="group" aria-label={`Доступные дополнительные опции для модели ${model.name}`} className={styles.availableGroup}>
            {renderAvailableCategories()}
          </div>

          {included.length > 0 && <details className={styles.statusSection} data-option-group="included">
            <summary><ConfigurationCategoryTitle name="Уже входит в базовую комплектацию" count={optionCountLabel(included.length)} /></summary>
            <p className={styles.statusNote}>Эти позиции уже предусмотрены моделью: повторно они не оплачиваются и в калькулятор не добавляются.</p>
            <ul className={styles.statusList}>{renderStatusRows(included, 'included')}</ul>
          </details>}

          {unavailable.length > 0 && <details className={styles.statusSection} data-option-group="unavailable">
            <summary><ConfigurationCategoryTitle name="Недоступно для этой модели" count={optionCountLabel(unavailable.length)} /></summary>
            <ul className={styles.statusList}>{renderStatusRows(unavailable, 'unavailable')}</ul>
          </details>}
        </div>

      </div>
      <div className={styles.mobileAction}>
        <span><small>Итого</small><strong className="ym-hide-content">{totalText}</strong></span>
        <button type="button" onClick={goToContacts}>Оставить заявку</button>
      </div>
    </section>

    <div ref={formRef} id={`model-contacts-${model.id}`} className={styles.contacts}>
      <div className="grid gap-3 sm:grid-cols-2 mb-6" data-model-calculation-actions>
        <DownloadModelPdfButton model={model} label="Скачать расчёт в PDF" />
        <button type="button" className="btn-primary min-h-12 justify-center" onClick={goToContacts}>Оставить заявку</button>
      </div>
      <CTAFormInline modelName={model.name} configurationNote={configurationNote} configurationDetails={configuration} />
    </div>
  </section>
}
