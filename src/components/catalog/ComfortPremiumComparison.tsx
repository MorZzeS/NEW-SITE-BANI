import { SCANDINAVIA_CEILING_BENEFITS } from '@/data/model-configuration'

const comparison = [
  ['Утепление 100 мм', 'Включено', 'Включено'],
  ['Потолок 210–230 см для Скандинавии', 'Включено', 'Включено'],
  ['Безопасность печного узла и электрики', 'Единый стандарт', 'Единый стандарт'],
  ['Шлифовка полов', 'Включена', 'Включена'],
  ['Улучшенные наличники', 'Включены', 'Включены'],
  ['Пропитка полов и полков', 'Включена', 'Включена'],
  ['Расширенная обработка интерьера', 'Дополнительная опция', 'Включена'],
  ['Наружная покраска', 'Стандартная', 'Двухслойная'],
  ['Окна и двери', 'Стандартные', 'Улучшенные'],
  ['Планировка', 'Готовый проверенный проект', 'Изменения по согласованию в пределах технических возможностей'],
  ['Производство Скандинавии', 'Новгородская область', 'Раменское'],
  ['Осмотр доступных выставочных образцов', 'Раменское', 'Раменское'],
  ['Личный контроль сборки в Раменском', 'Не предусмотрен', 'По согласованию'],
  ['Контроль качества', 'Перед передачей заказчику', 'Поэтапный'],
  ['Официальный договор', 'Да', 'Да'],
]
const directions = [
  { id: 'scandinavia-comfort', title: 'Скандинавия Comfort', text: 'Практичность, улучшенная комплектация и разумная стоимость. Готовые проверенные проекты, производство в Новгородской области.' },
  { id: 'scandinavia-premium', title: 'Скандинавия Premium', text: 'Индивидуальный подход и изготовление под заказ в Раменском. Возможность согласования проекта и планировки, тщательная финишная шлифовка, специальные масла в парной и помывочной, внимание к стыкам, креплениям и декоративным деталям.' },
  { id: 'barn-comfort', title: 'Барн Comfort', text: 'Направление Барн с комплектацией по подтверждённой спецификации конкретной модели. Распределение моделей и цены исполнений уточняются при заказе.' },
  { id: 'barn-premium', title: 'Барн Premium', text: 'Подтверждённое исполнение существующей модели Барн сохраняется в её карточке. Высота и конструкция крыши определяются спецификацией Барн.' },
]

export function ComfortPremiumComparison() {
  return <section className="my-12" aria-labelledby="comfort-premium-title">
    <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-gold-400">Направления исполнения</p>
    <h2 id="comfort-premium-title" className="mb-3 text-3xl font-bold text-cream">Comfort и Premium</h2>
    <p className="mb-6 max-w-3xl text-sm leading-relaxed text-cream/70">Четыре направления BANGER. Действующие модели, артикулы, цены и подтверждённые характеристики сохраняются. Исполнение конкретного заказа фиксируется в договоре.</p>
    <nav className="mb-6 flex flex-wrap gap-3" aria-label="Направления бань">{directions.map(direction => <a key={direction.id} href={`#${direction.id}`} className="rounded-lg border border-white/15 px-3 py-2 text-sm text-cream hover:border-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400">{direction.title}</a>)}</nav>
    <div className="mb-8 grid gap-4 md:grid-cols-2">{directions.map(direction => <article id={direction.id} key={direction.id} className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6"><h3 className="mb-3 text-xl font-bold text-cream">{direction.title}</h3><p className="text-sm leading-relaxed text-cream/75">{direction.text}</p></article>)}</div>
    <h3 className="mb-3 text-xl font-semibold text-cream">Сравнение комплектаций Скандинавии</h3>
    <p className="mb-4 text-sm leading-relaxed text-cream/75">Безопасность, качество базовых конструктивных решений и официальное оформление заказа — единый стандарт обеих серий. Premium отличается возможностями проектирования, отделкой и оснащением.</p>
    <div className="overflow-x-auto rounded-2xl border border-white/10" role="region" aria-label="Сравнение Comfort и Premium" tabIndex={0}>
      <table className="w-full table-fixed border-collapse text-left text-xs leading-relaxed sm:text-sm"><caption className="sr-only">Утверждённые комплектации Скандинавия Comfort и Premium</caption><thead><tr className="bg-white/5"><th scope="col" className="w-[38%] p-3 sm:p-4">Характеристика</th><th scope="col" className="p-3 sm:p-4">Comfort</th><th scope="col" className="p-3 sm:p-4">Premium</th></tr></thead><tbody>{comparison.map(([label, comfort, premium]) => <tr key={label} className="border-t border-white/10 align-top"><th scope="row" className="break-words p-3 font-medium text-cream sm:p-4">{label}</th><td className="break-words p-3 text-cream/75 sm:p-4">{comfort}</td><td className="break-words p-3 text-cream/75 sm:p-4">{premium}</td></tr>)}</tbody></table>
    </div>
    <p className="mt-5 text-sm leading-relaxed text-cream/75">{SCANDINAVIA_CEILING_BENEFITS}</p>
    <p className="mt-4 text-sm leading-relaxed text-cream/70">Характеристики этой таблицы относятся к Скандинавии. Для Барн используйте подтверждённую комплектацию выбранной модели. Отдельные модели пока не распределяются автоматически по новым исполнениям.</p>
    <p className="mt-4 text-xs leading-relaxed text-cream/60">Скрытая проводка, ламинация окон и дверей, LED и уличное освещение, декоративные вентиляционные решётки, индивидуальные цвета, фотоотчёт и скрытый крепёж не включены автоматически во всю серию Premium. Утверждённые опции существующих моделей сохраняются. Марки окон, масел и защитных составов подтверждаются при заказе.</p>
  </section>
}
