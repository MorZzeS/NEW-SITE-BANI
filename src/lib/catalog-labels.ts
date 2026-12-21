import { isRamenskoeComfort, RAMENSKOE_COMFORT } from '@/data/model-configuration'
import type { ProductSpec } from '@/types'

export function catalogPriceLabel(model: { id: string; specs: ProductSpec[] }): string {
  if (isRamenskoeComfort(model)) return RAMENSKOE_COMFORT
  const presented = model.specs.some(spec => spec.label === 'Исполнение' && spec.value === 'Представленное исполнение')
  return presented && model.id !== 'bg-18' ? 'Представленное исполнение' : 'Базовая комплектация'
}

export function modelCountWord(count: number): string {
  const lastTwo = count % 100
  if (lastTwo >= 11 && lastTwo <= 14) return 'моделей'
  const last = count % 10
  return last === 1 ? 'модель' : last >= 2 && last <= 4 ? 'модели' : 'моделей'
}
