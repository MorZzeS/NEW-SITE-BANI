import { scandinaviaBaseRows } from '@/data/model-configuration'

/** Common Scandinavian rows are shared with model cards and generated PDFs. */
export const baseEquipmentRows = [
  ...scandinaviaBaseRows.map(row => ({ ...row, gift: /в подарок/i.test(row.value) })),
  { label: 'Печное решение', value: 'ЕРМАК или другая печь согласно комплектации модели', gift: false },
  { label: 'Окна и двери', value: 'Согласно планировке модели; стандартные для Comfort, улучшенные для Premium', gift: false },
  { label: 'Электрика и освещение', value: 'Безопасное исполнение согласно комплектации; единый стандарт безопасности Comfort и Premium', gift: false },
]
