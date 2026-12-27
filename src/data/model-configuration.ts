import type { Home, Sauna } from '@/types'

export type ModelConfigurationRow = { label: string; value: string }

export const SCANDINAVIA_CEILING_TEXT = '210–230 см: 210 см по нижней стороне, 230 см по верхней; входит в базовую стоимость Comfort и Premium'
export const SCANDINAVIA_CEILING_BENEFITS = 'Высота потолка 210–230 см обеспечивает больше свободного пространства, создаёт удобные условия для работы веником и формирования парового слоя. Комфортный температурный режим зависит также от расположения полков, вентиляции, температуры и влажности.'

/** Approved common Scandinavian base; this does not assign a model to Comfort or Premium. */
export const scandinaviaBaseRows: ModelConfigurationRow[] = [
  { label: 'Конструкция', value: 'Каркасная технология, каркас 100 мм' },
  { label: 'Основание', value: 'Обвязочный брус, лаги, черновой и чистовой пол' },
  { label: 'Высота потолка', value: SCANDINAVIA_CEILING_TEXT },
  { label: 'Утепление', value: 'Минеральная вата ISOVER или URSA, 100 мм — в стенах, полу и потолке согласно конструкции модели' },
  { label: 'Пароизоляция и ветровлагозащита', value: 'Ветровлагозащитная мембрана; пароизоляция согласно конструкции, в парной — фольгированная бумага' },
  { label: 'Наружная отделка', value: 'Имитация бруса согласно модели' },
  { label: 'Кровля', value: 'Односкатная крыша, профилированный металлический лист; индивидуальное исполнение — по проекту модели' },
  { label: 'Внутренняя отделка', value: 'Комната отдыха и помывочная — хвойная вагонка; парная — осиновая вагонка класса А (при наличии соответствующих помещений)' },
  { label: 'Парная', value: 'Осиновая вагонка класса А и осиновые полки; форма и размер по планировке' },
  { label: 'Подготовка поверхностей', value: 'Дополнительная шлифовка полов; снятие фасок и обработка острых кромок деревянных элементов' },
  { label: 'Наличники', value: 'Улучшенные декоративные наличники' },
  { label: 'Защитная обработка', value: 'Пропитка полов и полков подходящими составами' },
  { label: 'Печной узел и дымоход', value: 'Проработанный узел с учётом требований пожарной безопасности; единый стандарт безопасности Comfort и Premium' },
  { label: 'Мебель', value: 'Стол и две лавки — в подарок' },
  { label: 'Входные ступени', value: 'В подарок' },
  { label: 'Оформление заказа', value: 'Официальный договор' },
]

export function isScandinaviaModel(model: Sauna | Home): boolean {
  return 'series' in model && /^Скандинавия(?:\s|$)/i.test(model.name)
}

export const RAMENSKOE_COMFORT = 'Комфорт (Раменское)'
export const RAMENSKOE_COMFORT_DELIVERY = 'Доставка не входит в стоимость и рассчитывается отдельно по адресу. Разгрузка — по согласованию.'

export function isRamenskoeComfort(model: Pick<Sauna, 'specs'>): boolean {
  return model.specs.some(spec => spec.label === 'Исполнение' && spec.value === RAMENSKOE_COMFORT)
}

export const ramenskoeComfortRows: ModelConfigurationRow[] = [
  { label: 'Конструкция', value: 'Сухой деревянный каркас 100 мм' },
  { label: 'Основание', value: 'Обвязка, лаги, черновой и чистовой пол. В парной — проливной пол' },
  { label: 'Утепление', value: 'Минеральная вата ISOVER или URSA, 100 мм в стенах, полу и потолке' },
  { label: 'Пароизоляция и ветровлагозащита', value: 'Ветровлагозащита и пароизоляция. В парной — фольгированная пароизоляция' },
  { label: 'Наружная отделка', value: 'Имитация бруса' },
  { label: 'Кровля', value: 'Односкатная крыша с профлистом' },
  { label: 'Внутренняя отделка', value: 'Хвойная вагонка, в парной — осина класса А' },
  { label: 'Окна и двери', value: 'Стандартные белые, по планировке модели' },
  { label: 'Электрика', value: 'Скрытая электропроводка' },
  { label: 'Контробрешётка', value: 'Внутри и снаружи' },
  { label: 'Мебель', value: 'Стол и две лавки — в подарок' },
  { label: 'Входные ступени', value: 'В подарок' },
]

const pending = 'Согласуется при заказе'

export function requiresBaseConfigurationConfirmation(value: string): boolean {
  return /согласу(?:ется|ются)|уточня(?:ется|ются)|не подтвержд|не указано|не указана|по запросу/i.test(value)
}

export function modelConstruction(id: string): string {
  const number = Number(id.replace('bg-', ''))
  if (number === 31) return 'Брус 90×140 мм'
  if ((number >= 1 && number <= 24) || [28, 29, 30].includes(number)) return 'Каркас 100 мм'
  return 'Тип конструкции согласуется при заказе'
}

// Apply the owner's updated insulation specification only to mobile saunas; houses retain their own source data.
export function modelFeatures(model: Sauna | Home): string[] {
  return model.features.map(feature => {
    if ('series' in model && /утеплен|(?:минеральная|каменная) вата/i.test(feature)) {
      const area = /пол и потолок/i.test(feature) ? 'Пол и потолок — ' : ''
      return `${area}минеральная вата ISOVER или URSA, 100 мм`
    }
    if ('series' in model && feature.includes('Каменка-2')) return 'Печь-каменка «Ермак» с дымоходом; бак и камни в подарок'
    if ('series' in model && feature.includes('Каркас 100 мм или брус')) return modelConstruction(model.id)
    return feature
  })
}

function homeConfiguration(model: Home): ModelConfigurationRow[] {
  const number = Number(model.id.replace('bg-', ''))
  const houseFeatures = model.features.filter(feature => !/планировка и комплектация согласуются при заказе/i.test(feature))
  const layoutFeatures = houseFeatures.filter(feature => /парная|моечная|душевая|санузел|комната отдыха|терраса|веранда/i.test(feature))
  const extraModelFeature = /террас|веранд/i.test(model.subtitle) && !layoutFeatures.some(feature => /террас|веранд/i.test(feature))
    ? model.subtitle
    : ''
  const confirmedLayout = [...layoutFeatures, ...(extraModelFeature ? [extraModelFeature] : [])].join('; ')
  const format = houseFeatures.find(feature => /двухмодульный формат/i.test(feature))

  return [
    { label: 'Конструкция', value: number >= 25 && number <= 27 ? pending : modelConstruction(model.id) },
    ...(format ? [{ label: 'Формат', value: format }] : []),
    { label: 'Помещения', value: confirmedLayout || (model.floorPlan ? 'Состав помещений — по планировке модели' : pending) },
    { label: 'Утепление', value: 'Утепление уточняется по спецификации конкретной модели дома' },
    ...[
      'Основание',
      'Пароизоляция и ветровлагозащита',
      'Наружная отделка',
      'Кровля',
      'Внутренняя отделка',
      'Печное решение',
      'Окна и двери',
      'Электрика',
      'Освещение',
      'Мебель',
      'Входные ступени',
    ].map(label => ({ label, value: `${pending}. Проверяется по спецификации этой модели.` })),
  ]
}

function barnPremiumConfiguration(model: Sauna): ModelConfigurationRow[] {
  const feature = (pattern: RegExp, fallback: string) => model.features.find(item => pattern.test(item)) ?? fallback
  return [
    { label: 'Конструкция', value: modelConstruction(model.id) },
    { label: 'Печное решение', value: feature(/печь/i, pending) },
    { label: 'Душевая и бойлер', value: feature(/душев|бойлер/i, pending) },
    { label: 'Электрика и сантехника', value: feature(/электрик|сантехник/i, pending) },
    { label: 'Утепление', value: 'Минеральная вата ISOVER или URSA, 100 мм' },
    { label: 'Обработка парной', value: feature(/масло/i, pending) },
  ]
}

export function modelBaseConfiguration(model: Sauna | Home): ModelConfigurationRow[] {
  if (!('series' in model)) return homeConfiguration(model)

  const number = Number(model.id.replace('bg-', ''))
  if (number === 28) return barnPremiumConfiguration(model)

  const hasPlan = Boolean(model.floorPlan)
  const combined = [1, 2, 3, 22].includes(number)
  const noSeparateWash = [9, 10, 18].includes(number)
  const rooms = !hasPlan
    ? 'Состав помещений и планировка согласуются при заказе'
    : combined ? 'Парная с моечной зоной и комната отдыха; по планировке модели'
    : noSeparateWash ? 'Парная и комната отдыха; по планировке модели'
    : 'Парная, моечная / душевая и комната отдыха; по планировке модели'
  const bathroom = ('hasBathroom' in model && model.hasBathroom) || number >= 29
  const terrace = ('hasTerrace' in model && model.hasTerrace) || number === 31
  if (isRamenskoeComfort(model)) return [
    ...ramenskoeComfortRows,
    { label: 'Высота потолка', value: pending },
    { label: 'Печное решение', value: pending },
    { label: 'Полки', value: pending },
    { label: 'Освещение', value: pending },
    { label: 'Помещения', value: [rooms, hasPlan && bathroom && 'санузел по планировке', hasPlan && terrace && 'терраса / крыльцо'].filter(Boolean).join('; ') },
  ]
  const knownStove = model.features.find(feature => /печь|печное/i.test(feature))
  const stove = number <= 8
    ? 'Печь-каменка «Ермак» с дымоходом — актуальная базовая комплектация'
    : knownStove
      ? `${knownStove.replace(/,?\s*(бак[^,]*,?\s*)?и?\s*камни\b/gi, '').replace(/,\s*$/, '')}; точное исполнение — по спецификации модели`
      : 'Печное решение согласуется при заказе'

  const rows: ModelConfigurationRow[] = [
    { label: 'Конструкция', value: modelConstruction(model.id) },
    { label: 'Основание', value: 'Обвязочный брус, лаги, черновой и чистовой пол' },
    { label: 'Пароизоляция и ветровлагозащита', value: 'Защитные мембраны согласно технологии строительства' },
    { label: 'Утепление', value: 'Минеральная вата ISOVER или URSA, 100 мм — в стенах, полу и потолке согласно конструкции модели' },
    { label: 'Пол', value: 'Черновой и чистовой деревянный пол; проливное исполнение — дополнительная опция, если не предусмотрено проектом' },
    { label: 'Наружная отделка', value: 'Имитация бруса. По желанию заказчика возможна замена на другие материалы; вариант и стоимость согласовываются индивидуально' },
    { label: 'Кровля', value: 'Односкатная крыша, профлист; индивидуальное исполнение — по проекту модели' },
    { label: 'Помещения', value: `${rooms}${hasPlan && bathroom ? '; санузел по планировке' : ''}${hasPlan && terrace ? '; терраса / крыльцо' : ''}` },
    { label: 'Внутренняя отделка', value: 'Комната отдыха и моечная — хвойная вагонка; парная — осина класса А (при наличии соответствующих помещений)' },
    { label: 'Парная', value: 'Осиновая вагонка класса А и осиновые полки; форма и размер по планировке' },
    { label: 'Печное решение', value: stove },
    { label: 'Подарки к печи', value: 'Бак для воды и камни для печи — в подарок; исполнение по модели' },
    { label: 'Окна и двери', value: hasPlan ? 'Стандартные белые, согласно планировке выбранной модели' : 'Стандартные белые; размеры и расположение согласуются в планировке' },
    { label: 'Электрика', value: 'Открытая проводка, стандартные выключатели и розетка; скрытая проводка — дополнительная опция' },
    { label: 'Освещение', value: 'Светильники в комнате отдыха и моечной (при наличии); в парной — два специальных банных светильника по краям, без абажуров' },
    { label: 'Мебель', value: number <= 8 ? 'Стол и две лавки — в подарок' : 'Состав мебели согласуется при заказе' },
    { label: 'Входные ступени', value: 'В подарок' },
  ]
  if (!isScandinaviaModel(model)) return rows
  const commonLabels = new Set(scandinaviaBaseRows.map(row => row.label))
  return [
    ...scandinaviaBaseRows,
    ...rows.filter(row => !commonLabels.has(row.label)),
  ]
}
