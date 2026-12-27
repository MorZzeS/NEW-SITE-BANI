import type { Home, Sauna } from '@/types'
import { isRamenskoeComfort, isScandinaviaModel, RAMENSKOE_COMFORT_DELIVERY, modelBaseConfiguration, requiresBaseConfigurationConfirmation } from '@/data/model-configuration'
import { DEFAULT_EXTERIOR_FINISH_ID, enabledEquipmentOptions, exteriorFinishOptionIds } from '@/lib/equipment-selection'

export type ModelOptionStatus = 'available' | 'included' | 'unavailable' | 'unknown'
export type ModelOptionEvidence = { status: ModelOptionStatus; reason: string; source: string }

type ConfirmedFeature = { pattern: RegExp; feature: string }

/**
 * Confirmed base-configuration features that already include a paid option in the model.
 * Optional execution details are not treated as included merely because they appeared
 * in a previous non-base execution. A price is never treated as compatibility evidence.
 */
export const includedOptionFeatures: Readonly<Record<string, ConfirmedFeature>> = {
  boiler: { pattern: /бойлер\s*50\s*л/i, feature: 'Бойлер 50 л' },
  shower: { pattern: /тропический душ/i, feature: 'Тропический душ' },
  bucket: { pattern: /обливное устройство/i, feature: 'Обливное устройство' },
  floor: { pattern: /проливн[а-яё]*\s+пол[а-яё]*/iu, feature: 'Проливной пол' },
  wc: { pattern: /санузел/i, feature: 'Санузел' },
  guard: { pattern: /ограждение печи/i, feature: 'Ограждение печи' },
  ermak: { pattern: /печь\s+ермак\s*12\s*пс(?![а-яёa-z0-9])/iu, feature: 'Печь Ермак 12 ПС' },
  'ermak-base': { pattern: /печь\s+ермак\s*12(?!\s*пс)/iu, feature: 'Печь Ермак 12' },
  shade: { pattern: /абажур/i, feature: 'Абажур в парную' },
  'window-grid': { pattern: /шпросы/i, feature: 'Шпросы' },
  decor: { pattern: /декоративн[а-яё]*(?:\s+наружн[а-яё]*)?\s+ре[йш]/iu, feature: 'Декоративные рейки' },
  lamination: { pattern: /ламинация/i, feature: 'Ламинация окон и двери' },
  roof: { pattern: /профлист в цвете/i, feature: 'Профлист в цвете' },
  'external-light': { pattern: /скрытая электрика/i, feature: 'Скрытая электрика' },
  'hidden-wiring': { pattern: /скрытая электрика/i, feature: 'Скрытая электрика' },
  'wash-tap': { pattern: /вывод крана в мойку/i, feature: 'Вывод крана в мойку' },
  'steam-bench-oil': { pattern: /масло на полках/i, feature: 'Масло на полках' },
  'steam-floor-oil': { pattern: /масло на полках и полах парной/i, feature: 'Масло на полу парной' },
  'facade-ral': { pattern: /покраска по\s+ral/i, feature: 'Покраска по RAL' },
  'ceiling-height': { pattern: /увеличение высоты на 20 см/i, feature: 'Высота увеличена на 20 см' },
  'outdoor-lighting': { pattern: /дополнительные наружные светильники/i, feature: 'Дополнительные наружные светильники' },
  'larch-wash': { pattern: /полы из лиственницы.*помывочной/i, feature: 'Пол из лиственницы в помывочной' },
}

type Zone = 'steam' | 'wash' | 'bathroom' | 'lounge' | 'stove' | 'windows' | 'electrics' | 'building'
type Requirement = { zone: Zone; label: string }

/**
 * Installable options require a structural zone that is confirmed by the published base
 * configuration of the model. Compatibility of a specific execution is still confirmed at order.
 */
const optionRequirements: Readonly<Record<string, Requirement>> = {
  tray: { zone: 'wash', label: 'подтверждённая моечная / душевая зона' },
  boiler: { zone: 'wash', label: 'подтверждённая моечная / душевая зона' },
  shower: { zone: 'wash', label: 'подтверждённая моечная / душевая зона' },
  bucket: { zone: 'wash', label: 'подтверждённая моечная / душевая зона' },
  floor: { zone: 'wash', label: 'подтверждённая моечная / душевая зона' },
  drain: { zone: 'wash', label: 'подтверждённая моечная / душевая зона' },
  wc: { zone: 'bathroom', label: 'санузел в подтверждённой планировке' },
  shade: { zone: 'steam', label: 'парная' },
  'bench-light': { zone: 'steam', label: 'парная с полками' },
  guard: { zone: 'stove', label: 'печь в базовой комплектации' },
  furniture: { zone: 'lounge', label: 'комната отдыха' },
  led: { zone: 'steam', label: 'парная с полками' },
  'outdoor-lamp': { zone: 'electrics', label: 'базовая электрика' },
  'roof-overhang-light': { zone: 'electrics', label: 'базовая электрика' },
  'hidden-wiring': { zone: 'electrics', label: 'базовая электрика' },
  'floating-bench': { zone: 'steam', label: 'парная с полками' },
  'aspen-bench': { zone: 'steam', label: 'парная' },
  'stove-fireproof-boards': { zone: 'stove', label: 'печь в базовой комплектации' },
  'wash-tap': { zone: 'wash', label: 'моечная зона' },
  'steam-floor-oil': { zone: 'steam', label: 'парная' },
  'steam-bench-oil': { zone: 'steam', label: 'парная с полками' },
  'steam-lining-oil': { zone: 'steam', label: 'парная' },
  'lounge-floor-varnish': { zone: 'lounge', label: 'комната отдыха' },
  'external-light': { zone: 'electrics', label: 'базовая электрика' },
  'wall-point': { zone: 'electrics', label: 'базовая электрика' },
  'outdoor-lighting': { zone: 'electrics', label: 'базовая электрика' },
  'facade-ral': { zone: 'building', label: 'подтверждённая внешняя отделка модели' },
  'ceiling-height': { zone: 'building', label: 'конструкция модели' },
  'larch-wash': { zone: 'wash', label: 'моечная зона' },
  'window-grid': { zone: 'windows', label: 'окна и двери по проекту модели' },
  lamination: { zone: 'windows', label: 'окна и двери по проекту модели' },
  decor: { zone: 'building', label: 'подтверждённая внешняя отделка модели' },
  roof: { zone: 'building', label: 'подтверждённая кровля модели' },
}

/** Options whose compatibility is a replacement or an unconfirmed engineering decision. */
const replacementOptions: Readonly<Record<string, string>> = {
  ermak: 'Замена базовой печи на Ермак 12 ПС не подтверждена каталогом: совместимость, состав замены и цена требуют согласования.',
  'ermak-base': 'Печное решение этой модели требует подтверждения; стандартная печь не начисляется повторно.',
  'ermak-16-ps': 'Полная цена Ермак 16 ПС подтверждена. Доплата за замену уже включённой печи рассчитывается менеджером; в итог не включена.',
  'ermak-16-premium-steel': 'Полная цена Ермак 16 Премиум из стали подтверждена. Доплата за замену уже включённой печи рассчитывается менеджером; в итог не включена.',
  'ermak-16-premium-cast-iron': 'Полная цена Ермак 16 Премиум из чугуна подтверждена. Доплата за замену уже включённой печи рассчитывается менеджером; в итог не включена.',
  'panoramic-window-600-1800': 'Поворотно-откидное окно 60 × 180 см: размер проёма и возможность установки требуют согласования. Стоимость стандартного окна не вычитается.',
  'wooden-window-600': 'Установка деревянного окна 600 × 600 мм не подтверждена планировкой: размер проёма и возможность замены требуют согласования.',
  'wooden-window-400': 'Установка деревянного окна 400 × 400 мм не подтверждена планировкой: размер проёма и возможность замены требуют согласования.',
}

export const availabilitySources = Object.freeze({
  feature: 'Каталог BANGER.SU — опубликованные особенности модели',
  base: 'Базовая комплектация модели — src/data/model-configuration.ts (планировки каталога)',
  options: 'Каталог BANGER.SU, слайд «Дополнительные возможности»',
  noPlan: 'Каталог BANGER.SU: «Планировка и комплектация согласуются при заказе»',
  unconfirmed: 'Опубликованный перечень опций: цена и совместимость не подтверждены',
})

function confirmedZones(model: Sauna | Home) {
  const rows = modelBaseConfiguration(model)
  const value = (label: string) => rows.find(row => row.label === label)?.value ?? ''
  const confirmed = (label: string) => {
    const result = value(label)
    return result && !requiresBaseConfigurationConfirmation(result) ? result : ''
  }
  const rooms = confirmed('Помещения')
  const plan = Boolean(model.floorPlan)
  return {
    plan,
    steam: plan && /парная/i.test(rooms),
    wash: plan && /моечн|душев/i.test(rooms),
    bathroom: plan && /санузел/i.test(rooms),
    lounge: plan && /комната отдыха/i.test(rooms),
    stove: plan && /печь/i.test(confirmed('Печное решение')),
    windows: plan && Boolean(confirmed('Окна и двери')),
    electrics: plan && Boolean(confirmed('Электрика')) && (isRamenskoeComfort(model) || Boolean(confirmed('Освещение'))),
    building: plan,
  } satisfies Record<Zone | 'plan', boolean>
}

function includedEvidence(model: Sauna | Home) {
  const features = model.features.join(' | ')
  return (optionId: string) => {
    const confirmed = includedOptionFeatures[optionId]
    return confirmed && confirmed.pattern.test(features) ? confirmed : undefined
  }
}

export type ModelOptionRow = {
  option: typeof enabledEquipmentOptions[number]
  status: ModelOptionStatus
  reason: string
  source: string
  /** Kept for the existing calculator/checker contract: defined for every non-available row. */
  blockedReason: string | undefined
}

/**
 * Honest per-model compatibility matrix:
 * - `included`  — the paid option is already part of the model per published catalogue features;
 * - `available` — the option is installable because its structural zone is confirmed in the base configuration;
 * - `unknown`   — no confirmed planning/compatibility (never offered as guaranteed);
 * - `unavailable` — reserved for confirmed incompatibility; no such row exists in the current sources.
 */
export function modelOptionAvailability(model: Sauna | Home): ModelOptionRow[] {
  const zones = confirmedZones(model)
  const included = includedEvidence(model)
  const comfort = isRamenskoeComfort(model)
  const isSauna = 'series' in model
  const isBarnPremium = isSauna && model.slug === 'barn-premium'
  const modelOptions = enabledEquipmentOptions.filter(option =>
    (option.id !== 'replanning' || (isSauna && !isBarnPremium))
    && (!exteriorFinishOptionIds.includes(option.id as typeof exteriorFinishOptionIds[number]) || (isSauna && !isBarnPremium)),
  )
  return modelOptions.map(option => {
    const row = (status: ModelOptionStatus, reason: string, source: string): ModelOptionRow => ({
      option, status, reason, source, blockedReason: status === 'available' ? undefined : reason,
    })
    if (comfort) {
      if (option.id === 'delivery') return row('included', RAMENSKOE_COMFORT_DELIVERY, availabilitySources.base)
      if (option.id === 'hidden-wiring') return row('included', 'Включено: скрытая электропроводка.', availabilitySources.base)
      if (option.id === 'floor') return row('included', 'Включено: проливной пол в парной. Отдельный пол в моечной согласуется при заказе.', availabilitySources.base)
      if (option.id === 'external-light' || option.id === 'outdoor-lighting') {
        const reason = 'Скрытая электропроводка уже включена. Состав и доплата за наружное освещение согласуются отдельно.'
        return { ...row('unknown', reason, availabilitySources.unconfirmed), option: { ...option, salePrice: null, description: reason } }
      }
      if (option.id === 'ceiling-height') {
        const reason = 'Высота и доплата за её увеличение уточняются для выбранной модели.'
        return { ...row('unknown', reason, availabilitySources.unconfirmed), option: { ...option, salePrice: null, description: reason } }
      }
    }
    if (option.id === 'ceiling-height' && isScandinaviaModel(model)) {
      const reason = 'Высота 210 см по нижней стороне и 230 см по верхней уже входит в базовую стоимость. Дополнительное увеличение высоты, его размеры и доплата согласуются отдельно и до подтверждения в итог не включаются.'
      return { ...row('unknown', reason, 'Базовая комплектация Скандинавии, редакция 08.12.2026'), option: { ...option, salePrice: null, description: reason } }
    }
    if (option.id === 'crane-unload') return row('available', 'Отдельная разгрузка по согласованию. Условия зависят от адреса и работы техники.', availabilitySources.options)
    if (option.id === 'delivery') return row('available', 'Предварительная услуга с ориентиром цены для Раменского района; адрес и окончательная стоимость согласуются при заказе.', availabilitySources.options)
    if (option.id === 'onsite-assembly') return row('available', 'Отдельная услуга сборки, разгрузки и установки. При её выборе разгрузка краном отдельно не начисляется; доставка до участка согласуется отдельно.', availabilitySources.options)
    if (option.id === 'replanning') return row('available', option.description, 'Решение владельца от 10.11.2026')
    if (exteriorFinishOptionIds.includes(option.id as typeof exteriorFinishOptionIds[number])) {
      const isDefaultFinish = option.id === DEFAULT_EXTERIOR_FINISH_ID
      return row('available', isDefaultFinish ? 'Стандартная наружная отделка уже входит в базовую цену. Выберите другую отделку, чтобы заменить вариант без повторного начисления.' : 'Замена стандартной наружной отделки; указанная стоимость учитывается один раз в расчёте.', 'Решение владельца от 27.11.2026')
    }
    if (model.id === 'bg-18' && option.id === 'floor') return row('available', 'Проливной пол в парной выбирается отдельно и не входит в базовую цену.', 'Прямое подтверждение владельца от 18.11.2026')
    const inBase = included(option.id)
    if (inBase) {
      return row('included', `Уже входит в базовую комплектацию модели: «${inBase.feature}». Повторно не оплачивается.`, availabilitySources.feature)
    }
    if (!zones.plan) {
      return row('unknown', 'Планировка и комплектация модели не подтверждены: совместимость опции требует согласования.', availabilitySources.noPlan)
    }
    const replacement = replacementOptions[option.id]
    if (replacement) {
      const evidence = row('unknown', replacement, availabilitySources.unconfirmed)
      return option.id === 'ermak' || option.id === 'ermak-base' ? { ...evidence, option: { ...option, salePrice: null } } : evidence
    }
    const requirement = optionRequirements[option.id]
    if (!requirement) return row('unknown', 'Совместимость с этой моделью не подтверждена: уточните у менеджера.', availabilitySources.unconfirmed)
    if (!zones[requirement.zone]) {
      return row('unknown', `Требует согласования: в подтверждённой комплектации модели не указана ${requirement.label}.`, availabilitySources.base)
    }
    return row('available', `Доступно для модели: ${requirement.label} подтверждена базовой комплектацией. Точное исполнение и состав работ согласуются при заказе.`, availabilitySources.base)
  })
}

export function modelOptionStatusCounts(model: Sauna | Home) {
  const rows = modelOptionAvailability(model)
  return {
    available: rows.filter(row => row.status === 'available').length,
    included: rows.filter(row => row.status === 'included').length,
    unavailable: rows.filter(row => row.status === 'unavailable').length,
    unknown: rows.filter(row => row.status === 'unknown').length,
  }
}
