'use client'

import Image from 'next/image'
import { Armchair, Check, ChevronDown, Droplets, Flame, House, Layers, Palette, Puzzle, ShieldCheck, Truck, Waves, PanelsTopLeft, Zap } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { optionGuidance } from '@/data/option-guidance'
import { additionalOptions } from '@/data/options'
import { withBasePath } from '@/lib/site-path'
import { webImage } from '@/lib/web-image'
import styles from './ConfigurationOption.module.css'

export function OptionImagePreview({ image, optionName, caption }: { image: string; optionName: string; caption: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) setIsOpen(false)
  }

  return <>
    <button
      className={styles.imageButton}
      type="button"
      aria-label={`Увеличить изображение: ${optionName}`}
      onClick={() => setIsOpen(true)}
    >
      <Image src={webImage(image)} alt="" width={832} height={624} sizes="(max-width: 540px) 76px, 104px" />
      <span className={styles.zoomHint} aria-hidden="true">Увеличить</span>
    </button>
    <small className={styles.visualCaption}>{caption}</small>
    <dialog
      ref={dialogRef}
      className={styles.previewDialog}
      aria-label={`Увеличенное изображение опции «${optionName}»`}
      onClose={() => setIsOpen(false)}
      onCancel={() => setIsOpen(false)}
      onClick={closeOnBackdrop}
    >
      <div className={styles.previewContent}>
        <button className={styles.previewClose} type="button" onClick={() => setIsOpen(false)} autoFocus aria-label="Закрыть изображение">×</button>
        <figure className={styles.previewFigure}>
          <Image src={withBasePath(image)} alt={`Иллюстрация опции «${optionName}»`} width={832} height={624} sizes="(max-width: 720px) 94vw, 1000px" />
          <figcaption>{optionName} · {caption}</figcaption>
        </figure>
      </div>
    </dialog>
  </>
}

export function ConfigurationCategoryTitle({ name, count }: { name: string; count: string }) {
  const Icon = ({ 'Общее по бане': Layers, 'Внешний вид': Palette, 'Комната отдыха': Armchair, 'Моечная': Droplets, 'Парная': Waves, 'Печь и безопасность': Flame, 'Электрика и освещение': Zap, 'Окна и двери': PanelsTopLeft, 'Кровля': House, 'Логистика': Truck, 'Уже входит в базовую комплектацию': Puzzle } as Record<string, typeof Layers>)[name] ?? ShieldCheck
  return <><Icon className={styles.categoryIcon} size={22} aria-hidden="true" /><span className={styles.categoryName}>{name}</span><span className={styles.count}>{count}</span><ChevronDown className={styles.chevron} size={19} aria-hidden="true" /></>
}

export function ConfigurationOption({ option, checked, onToggle, inputId, price, status = 'available', groupName, children }: {
  option: Omit<typeof additionalOptions[number], 'salePrice'> & { salePrice: number | null }; checked: boolean; onToggle: () => void; inputId: string; price: string; status?: string; groupName?: string; children?: ReactNode
}) {
  const guidance = optionGuidance[option.id]
  const technicalSpecs = 'technicalSpecs' in option ? option.technicalSpecs : undefined
  const technicalSpecsSource = 'technicalSpecsSource' in option ? option.technicalSpecsSource : undefined
  const technicalSpecsSourceLabel = 'technicalSpecsSourceLabel' in option ? option.technicalSpecsSourceLabel : undefined
  return <article className={styles.option} data-selected={checked} data-option-id={option.id} data-option-price={option.salePrice ?? ''} data-option-selectable="true" data-option-status={status}>
    <div className={`${styles.main} ${guidance?.image ? '' : styles.noVisual}`}>
      <label className={styles.toggle} htmlFor={inputId}>
        <input id={inputId} type={groupName ? 'radio' : 'checkbox'} name={groupName} checked={checked} onChange={onToggle} aria-labelledby={`${inputId}-name`} />
        <span className={styles.check} aria-hidden="true">{checked && <Check size={16} strokeWidth={3} />}</span>
      </label>
      {guidance?.image && <div className={styles.visual}><OptionImagePreview image={guidance.image} optionName={option.name} caption={guidance.caption} /></div>}
      <label className={`${styles.details} ${!guidance?.image ? styles.noVisualDetails : ''}`} htmlFor={inputId}>
        <strong className={styles.name} id={`${inputId}-name`}>{option.name}</strong>
        <span className={styles.price}>{price}</span>
        <span className={styles.description}>{guidance?.explanation ?? option.description}{option.priceUnit === 'шт.' && <span className={styles.unit}>Цена указана за 1 шт.</span>}</span>
      </label>
    </div>
    {technicalSpecs && <div className={styles.technicalSpecs} aria-label={`Характеристики ${option.name}`}>
      <dl>{technicalSpecs.map(spec => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
      {technicalSpecsSource && <a href={technicalSpecsSource} target="_blank" rel="noreferrer">{technicalSpecsSourceLabel ?? 'Источник характеристик — производитель'} ↗</a>}
    </div>}
    {option.id === 'onsite-assembly' && checked && <details className={styles.serviceConditions}>
      <summary>Условия на участке</summary>
      <p>{guidance?.notes}</p>
    </details>}
    {children}
  </article>
}
