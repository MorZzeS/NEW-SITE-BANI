import { ramenskoeComfortRows, RAMENSKOE_COMFORT } from '@/data/model-configuration'
import { ExtraOptions } from './ExtraOptions'
export function Equipment() {
  return <div className="space-y-12">
    <section className="base-equipment-shell"><header className="base-equipment-header"><div><h2 className="text-2xl font-bold mb-2">Скандинавия — {RAMENSKOE_COMFORT}</h2>
      <p className="text-sm mb-0">Единая базовая комплектация Раменского; индивидуальные исполнения и дополнительные опции согласуются отдельно.</p></div><span className="base-equipment-badge">Включено в стоимость</span></header>
      <table className="base-equipment-table"><caption className="sr-only">Общая базовая комплектация Скандинавии</caption><tbody>{ramenskoeComfortRows.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td><span>{row.value}</span></td></tr>)}</tbody></table>
    </section>
    <section><h2 className="text-2xl font-bold text-cream mb-4">Дополнительные опции</h2><p className="text-sm text-cream/70 mb-5">Продажные цены. Окончательная совместимость и состав работ согласуются при заказе.</p><ExtraOptions /></section>
  </div>
}
