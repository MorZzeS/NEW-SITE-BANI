import { ramenskoeComfortRows } from '@/data/model-configuration'
import { ExtraOptions } from './ExtraOptions'
export function Equipment() {
  return <div className="space-y-12">
    <section className="base-equipment-shell"><header className="base-equipment-header"><div><h2 className="text-2xl font-bold mb-2">Базовая комплектация Комфорт</h2></div><span className="base-equipment-badge">Включено в стоимость</span></header>
      <table className="base-equipment-table"><caption className="sr-only">Базовая комплектация Комфорт</caption><tbody>{ramenskoeComfortRows.map(row => { const gift = row.label === "Мебель" || row.label === "Входные ступени"; const value = row.value.replace(/(?: — )?в подарок/i, ""); return <tr key={row.label} data-base-gift={gift ? "true" : undefined}><th scope="row">{row.label}</th><td>{value && <span>{value}</span>}{gift && <span className="base-equipment-badge">Подарок</span>}</td></tr> })}</tbody></table>
    </section>
    <section><h2 className="text-2xl font-bold text-cream mb-4">Дополнительные опции</h2><p className="text-sm text-cream/70 mb-5">Продажные цены. Окончательная совместимость и состав работ согласуются при заказе.</p><ExtraOptions /></section>
  </div>
}
