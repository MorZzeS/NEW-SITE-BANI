import type { Sauna, Home, Article, SiteSettings } from '@/types'

export const siteSettings: SiteSettings = {
  phone: '+79362000050',
  phoneDisplay: '8 (936) 200-00-50',
  phone2: '+79363000050',
  phoneDisplay2: '8 (936) 300-00-50',
  email: 'banger.ram@bk.ru',
  address: 'Раменское, ул. Михалевича, 143Е',
  addressShowroom: 'Раменское, ул. Михалевича, 118к1',
  telegram: 'https://t.me/banigerasimov',
  max: 'https://max.ru/u/f9LHodD0cOIxMWBIqevncnKjjJjmhro04Avs206ALKtkVorTXnbzx5mVTVs',
  vk: '#', youtube: '#',
  workingHours: 'Пн–Вс: 9:00–19:00',
}

export const saunas: Sauna[] = [
  { isPublished: false, id: 'bg-01', slug: 'istok-4', name: "Исток 4", article: "БГ-01", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Компактный формат с парной и комнатой отдыха.", description: "Компактный формат с парной и комнатой отдыха.", image: "/images/catalog/bg-01/model.png", images: ["/images/catalog/bg-01/model.png"], floorPlan: '/images/plans/bg-01.png', size: "4 × 2,4 м", area: 9.6, priceFrom: 412500, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "4 × 2,4 м"}, {"label": "Площадь застройки", "value": "9,6 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: false, hasTerrace: false, hasShower: false, interiorImages: ['/images/interiors/parnaya-2-.jpg','/images/interiors/pomiv-.jpg',] },
  { isPublished: false, id: 'bg-02', slug: 'istok-terra-5', name: "Исток Терра 5", article: "БГ-02", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Двухзонная баня с отдельным входным крыльцом. По исходному плану: модуль 5 м и крыльцо 1 м.", description: "Двухзонная баня с отдельным входным крыльцом. По исходному плану: модуль 5 м и крыльцо 1 м.", image: "/images/catalog/bg-02/model.png", images: ["/images/catalog/bg-02/model.png"], floorPlan: '/images/plans/bg-02.png', size: "5 × 2,4 м + крыльцо", area: 12.0, priceFrom: 471000, tags: [], specs: [{"label": "Размер", "value": "5 × 2,4 м + крыльцо"}, {"label": "Площадь застройки", "value": "12,0 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: false, hasTerrace: true, hasShower: false },
  { isPublished: false, id: 'bg-03', slug: 'istok-5', name: "Исток 5", article: "БГ-03", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Дополнительное пространство в простом прямоугольном модуле.", description: "Дополнительное пространство в простом прямоугольном модуле.", image: "/images/catalog/bg-03/model.png", images: ["/images/catalog/bg-03/model.png"], floorPlan: '/images/plans/bg-03.png', size: "5 × 2,4 м", area: 12.0, priceFrom: 464500, tags: [], specs: [{"label": "Размер", "value": "5 × 2,4 м"}, {"label": "Площадь застройки", "value": "12,0 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: false, id: 'bg-04', slug: 'istok-6', name: "Исток 6", article: "БГ-04", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Увеличенный модуль с парной и зоной отдыха.", description: "Увеличенный модуль с парной и зоной отдыха.", image: "/images/catalog/bg-04/model.png", images: ["/images/catalog/bg-04/model.png"], floorPlan: '/images/plans/bg-04.png', size: "6 × 2,4 м", area: 14.4, priceFrom: 484000, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "6 × 2,4 м"}, {"label": "Площадь застройки", "value": "14,4 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: false, id: 'bg-05', slug: 'istok-semeynyy-7', name: "Исток Семейный 7", article: "БГ-05", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Раздельные зоны и вход со стороны длинного фасада.", description: "Раздельные зоны и вход со стороны длинного фасада.", image: "/images/catalog/bg-05/model.png", images: ["/images/catalog/bg-05/model.png"], floorPlan: '/images/plans/bg-05.png', size: "7 × 2,4 м", area: 16.8, priceFrom: 516500, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "7 × 2,4 м"}, {"label": "Площадь застройки", "value": "16,8 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: true, hasTerrace: false, hasShower: false },
  { isPublished: false, id: 'bg-06', slug: 'istok-semeynyy-7r', name: "Исток Семейный 7R", article: "БГ-06", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Альтернативное расположение помещений: парная справа на плане.", description: "Альтернативное расположение помещений: парная справа на плане.", image: "/images/catalog/bg-06/model.png", images: ["/images/catalog/bg-06/model.png"], floorPlan: '/images/plans/bg-06.png', size: "7 × 2,4 м", area: 16.8, priceFrom: 516500, tags: [], specs: [{"label": "Размер", "value": "7 × 2,4 м"}, {"label": "Площадь застройки", "value": "16,8 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: true, hasTerrace: false, hasShower: true },
  { isPublished: false, id: 'bg-07', slug: 'istok-prostor-7', name: "Исток Простор 7", article: "БГ-07", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Другая пропорция помещений в семиметровом модуле.", description: "Другая пропорция помещений в семиметровом модуле.", image: "/images/catalog/bg-07/model.png", images: ["/images/catalog/bg-07/model.png"], floorPlan: '/images/plans/bg-07.png', size: "7 × 2,4 м", area: 16.8, priceFrom: 510000, tags: [], specs: [{"label": "Размер", "value": "7 × 2,4 м"}, {"label": "Площадь застройки", "value": "16,8 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: false, id: 'bg-08', slug: 'istok-8', name: "Исток 8", article: "БГ-08", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Самый длинный модуль серии с отдельными зонами отдыха и парения.", description: "Самый длинный модуль серии с отдельными зонами отдыха и парения.", image: "/images/catalog/bg-08/model.png", images: ["/images/catalog/bg-08/model.png"], floorPlan: '/images/plans/bg-08.png', size: "8 × 2,4 м", area: 19.2, priceFrom: 601000, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "8 × 2,4 м"}, {"label": "Площадь застройки", "value": "19,2 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная и зона отдыха", "Каркас 100 мм или брус 90 × 140 мм", "Осиновая отделка парной и полки", "Печь «Каменка-2», бак и камни", "Освещение, стол и две лавки", "Пол и потолок: утепление 50 мм по базовой спецификации"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: true, id: 'bg-09', slug: 'skandinaviya-mini-45', name: "Скандинавия 4,5 В", article: "БГ-09", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Компактная баня с входной площадкой.", description: "Компактная баня с входной площадкой.", image: "/images/catalog/bg-09/model.png", images: ["/images/catalog/bg-09/model.png"], floorPlan: '/images/plans/bg-09.png', size: "4,5 × 2,4 м", area: 10.8, priceFrom: 563040, tags: [], specs: [{"label": "Размер", "value": "4,5 × 2,4 м"}, {"label": "Площадь застройки", "value": "10,8 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: false, hasTerrace: true, hasShower: false },
  { isPublished: true, id: 'bg-10', slug: 'skandinaviya-start-6', name: "Скандинавия 6 В", article: "БГ-10", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Крытое крыльцо, комната отдыха и парная. Две основные внутренние зоны в шестиметровом формате.", description: "Крытое крыльцо, комната отдыха и парная. Две основные внутренние зоны в шестиметровом формате.", image: "/images/catalog/bg-10/model.png", images: ["/images/catalog/bg-10/model.png"], floorPlan: '/images/plans/bg-10.png', size: "6 × 2,4 м", area: 14.4, priceFrom: 612540, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "6 × 2,4 м"}, {"label": "Площадь застройки", "value": "14,4 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: false, hasTerrace: true, hasShower: false },
  { isPublished: true, id: 'bg-11', slug: 'skandinaviya-start-65', name: "Скандинавия 6,5 Д-В", article: "БГ-11", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Три помещения и небольшой запас пространства у входа.", description: "Три помещения и небольшой запас пространства у входа.", image: "/images/catalog/bg-11/model.png", images: ["/images/catalog/bg-11/model.png"], floorPlan: '/images/plans/bg-11.png', size: "6,5 × 2,4 м", area: 15.6, priceFrom: 640040, tags: [], specs: [{"label": "Размер", "value": "6,5 × 2,4 м"}, {"label": "Площадь застройки", "value": "15,6 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: false, hasTerrace: true, hasShower: true },
  { isPublished: true, id: 'bg-12', slug: 'skandinaviya-standart-7', name: "Скандинавия 7 Д", article: "БГ-12", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Комната отдыха, моечная и парная в одном модуле.", description: "Комната отдыха, моечная и парная в одном модуле.", image: "/images/catalog/bg-12/model.png", images: ["/images/catalog/bg-12/model.png"], floorPlan: '/images/plans/bg-12.png', size: "7 × 2,4 м", area: 16.8, priceFrom: 673040, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "7 × 2,4 м"}, {"label": "Площадь застройки", "value": "16,8 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: false, hasTerrace: false, hasShower: true },
  { isPublished: true, id: 'bg-13', slug: 'skandinaviya-standart-75', name: "Скандинавия 7,5 Д-В", article: "БГ-13", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Удлинённая версия с разделением основных зон.", description: "Удлинённая версия с разделением основных зон.", image: "/images/catalog/bg-13/model.png", images: ["/images/catalog/bg-13/model.png"], floorPlan: '/images/plans/bg-13.png', size: "7,5 × 2,4 м", area: 18.0, priceFrom: 678540, tags: [], specs: [{"label": "Размер", "value": "7,5 × 2,4 м"}, {"label": "Площадь застройки", "value": "18,0 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: false, hasTerrace: true, hasShower: true },
  { isPublished: true, id: 'bg-14', slug: 'skandinaviya-komfort-6', name: "Скандинавия 6 Д", article: "БГ-14", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Боковой вход и отдельная моечная зона.", description: "Боковой вход и отдельная моечная зона.", image: "/images/catalog/bg-14/model.png", images: ["/images/catalog/bg-14/model.png"], floorPlan: '/images/plans/bg-14.png', size: "6 × 2,4 м", area: 14.4, priceFrom: 634540, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "6 × 2,4 м"}, {"label": "Площадь застройки", "value": "14,4 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: false, hasTerrace: false, hasShower: true },
  { isPublished: true, id: 'bg-15', slug: 'skandinaviya-komfort-8', name: "Скандинавия 8 Д-В", article: "БГ-15", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Просторный формат с входной площадкой.", description: "Просторный формат с входной площадкой.", image: "/images/catalog/bg-15/model.png", images: ["/images/catalog/bg-15/model.png"], floorPlan: '/images/plans/bg-15.png', size: "8 × 2,4 м", area: 19.2, priceFrom: 799540, tags: [], specs: [{"label": "Размер", "value": "8 × 2,4 м"}, {"label": "Площадь застройки", "value": "19,2 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: false, hasTerrace: true, hasShower: true },
  { isPublished: true, id: 'bg-16', slug: 'skandinaviya-komfort-plus-6', name: "Скандинавия 6 С-Д", article: "БГ-16", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Комната отдыха, моечная, парная и санузел по плану.", description: "Комната отдыха, моечная, парная и санузел по плану.", image: "/images/catalog/bg-16/model.png", images: ["/images/catalog/bg-16/model.png"], floorPlan: '/images/plans/bg-16.png', size: "6 × 2,4 м", area: 14.4, priceFrom: 640040, tags: [], specs: [{"label": "Размер", "value": "6 × 2,4 м"}, {"label": "Площадь застройки", "value": "14,4 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: true, hasTerrace: false, hasShower: true },
  { isPublished: true, id: 'bg-17', slug: 'skandinaviya-komfort-plus-7', name: "Скандинавия 7 С-Д", article: "БГ-17", series: 'Скандинавия', collection: 'Скандинавская коллекция', subtitle: "Расширенная планировка с санузлом и отдельной моечной.", description: "Расширенная планировка с санузлом и отдельной моечной.", image: "/images/catalog/bg-17/model.png", images: ["/images/catalog/bg-17/model.png"], floorPlan: '/images/plans/bg-17.png', size: "7 × 2,4 м", area: 16.8, priceFrom: 678540, tags: [], specs: [{"label": "Размер", "value": "7 × 2,4 м"}, {"label": "Площадь застройки", "value": "16,8 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], hasBathroom: true, hasTerrace: false, hasShower: true },
  { isPublished: true, id: 'bg-18', slug: 'sever-layt-4', name: "Скандинавия 4", article: "БГ-18", series: 'Север', collection: 'Северная коллекция', subtitle: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", description: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", image: "/images/catalog/bg-18/model.png", images: ["/images/catalog/bg-18/model.png"], floorPlan: '/images/plans/bg-18.png', size: "4 × 2,4 м", area: 9.6, priceFrom: 619000, tags: [], specs: [{"label": "Размер", "value": "4 × 2,4 м"}, {"label": "Площадь застройки", "value": "9,6 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Скрытая электрика и уличная подсветка", "Абажуры и ограждение печи"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: true, id: 'bg-19', slug: 'sever-terra-65', name: "Скандинавия 6,5 Д-В", article: "БГ-19", series: 'Север', collection: 'Северная коллекция', subtitle: "Мобильная баня в комплектации «Комфорт».", description: "Мобильная баня в комплектации «Комфорт» с планировкой по проекту модели.", image: "/images/catalog/bg-19/model.png", images: ["/images/catalog/bg-19/model.png"], floorPlan: '/images/plans/bg-19.png', size: "6,5 × 2,4 м", area: 15.6, priceFrom: 640040, tags: [], specs: [{"label": "Размер", "value": "6,5 × 2,4 м"}, {"label": "Площадь застройки", "value": "15,6 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], presentedFeatures: ["Скрытая электрика и уличная подсветка", "Ламинация окон и двери", "Тропический душ и бойлер 50 л", "Профлист в цвете графит"], hasBathroom: false, hasTerrace: true, hasShower: true },
  { isPublished: true, id: 'bg-20', slug: 'sever-rezidents-7', name: "Скандинавия 7 С-Д", article: "БГ-20", series: 'Север', collection: 'Северная коллекция', subtitle: "Мобильная баня в комплектации «Комфорт».", description: "Мобильная баня в комплектации «Комфорт» с планировкой по проекту модели.", image: "/images/catalog/bg-20/model.png", images: ["/images/catalog/bg-20/model.png"], floorPlan: '/images/plans/bg-20.png', size: "7 × 2,4 м", area: 16.8, priceFrom: 678540, tags: [], specs: [{"label": "Размер", "value": "7 × 2,4 м"}, {"label": "Площадь застройки", "value": "16,8 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], presentedFeatures: ["Санузел", "Декоративные наружные рейки; точное расположение не подтверждено"], hasBathroom: true, hasTerrace: false, hasShower: true },
  { isPublished: true, id: 'bg-21', slug: 'sever-panorama-8', name: "Скандинавия 8 С-Д", article: "БГ-21", series: 'Север', collection: 'Северная коллекция', subtitle: "Мобильная баня в комплектации «Комфорт».", description: "Мобильная баня в комплектации «Комфорт» с планировкой по проекту модели.", image: "/images/catalog/bg-21/model.png", images: ["/images/catalog/bg-21/model.png"], floorPlan: '/images/plans/bg-21.png', size: "8 × 2,4 м", area: 19.2, priceFrom: 799540, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "8 × 2,4 м"}, {"label": "Площадь застройки", "value": "19,2 м²"}, {"label": "Исполнение", "value": "Комфорт (Раменское)"}], features: ["Сухой деревянный каркас 100 мм", "Утепление ISOVER или URSA, 100 мм", "Проливной пол в парной", "Скрытая электропроводка"], presentedFeatures: ["Скрытая электрика и подсветка", "Бойлер 50 л и обливное устройство", "Проливной пол в парной и мойке", "Декоративные рейки"], hasBathroom: true, hasTerrace: false, hasShower: true },
  { isPublished: false, id: 'bg-22', slug: 'istok-grafit-4', name: "Исток Графит 4", article: "БГ-22", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", description: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", image: "/images/catalog/bg-22/model.png", images: ["/images/catalog/bg-22/model.png"], floorPlan: '/images/plans/bg-22.png', size: "4 × 2,4 м", area: 9.6, priceFrom: 447600, tags: [], specs: [{"label": "Размер", "value": "4 × 2,4 м"}, {"label": "Площадь застройки", "value": "9,6 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Вывод трубы в крышу", "Ограждение печи", "Декоративные рейки", "Утепление: каменная вата 100 мм"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: false, id: 'bg-23', slug: 'istok-teplo-6', name: "Исток Тепло 6", article: "БГ-23", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", description: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", image: "/images/catalog/bg-23/model.png", images: ["/images/catalog/bg-23/model.png"], floorPlan: '/images/plans/bg-23.png', size: "6 × 2,4 м", area: 14.4, priceFrom: 534700, tags: [], specs: [{"label": "Размер", "value": "6 × 2,4 м"}, {"label": "Площадь застройки", "value": "14,4 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Вывод трубы в крышу", "Стеклянная дверь в парной", "Проливной пол в мойке", "Утепление: каменная вата 100 мм"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: false, id: 'bg-24', slug: 'istok-stil-7', name: "Исток Стиль 7", article: "БГ-24", series: 'Исток', collection: 'Модульная коллекция', subtitle: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", description: "Вариант индивидуального исполнения. Внешний вид показан в визуализации.", image: "/images/catalog/bg-24/model.png", images: ["/images/catalog/bg-24/model.png"], floorPlan: '/images/plans/bg-24.png', size: "7 × 2,4 м", area: 16.8, priceFrom: 611400, tags: [], specs: [{"label": "Размер", "value": "7 × 2,4 м"}, {"label": "Площадь застройки", "value": "16,8 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Печь Ермак 12", "Стеклянная дверь в парной", "Металлическая входная дверь", "Декоративные рейки, цвет графит", "Вывод крана в мойку"], hasBathroom: false, hasTerrace: false, hasShower: false },
  { isPublished: true, id: 'bg-28', slug: 'barn-premium', name: "Барн Премиум 8 Д-В", article: "БГ-28", series: 'Барн', collection: 'Премиум', subtitle: "Гостиная, душевая, парная и крытое крыльцо. Флагманское исполнение для загородного отдыха.", description: "Гостиная, душевая, парная и крытое крыльцо. Флагманское исполнение для загородного отдыха.", image: "/images/catalog/bg-28/model.png", images: ["/images/catalog/bg-28/model.png", "/images/catalog/bg-28/owner-render.png"], floorPlan: '/images/plans/bg-28.png', size: "8 × 2,4 м", area: 19.2, priceFrom: 1435000, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "8 × 2,4 м"}, {"label": "Площадь застройки", "value": "19,2 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Чугунная печь ЭТНА 18 и бак 30 л", "Душевая кабина и бойлер 50 л", "Скрытая электрика и сантехника", "Утепление 100 мм", "Масло на полках и полах парной"], interiorImages: ["/images/gallery/barn-premium/image1.jpeg", "/images/gallery/barn-premium/image2.jpeg", "/images/gallery/barn-premium/image3.jpeg", "/images/gallery/barn-premium/image4.jpeg", "/images/gallery/barn-premium/image5.jpeg", "/images/gallery/barn-premium/image6.jpeg", "/images/gallery/barn-premium/image7.jpeg", "/images/gallery/barn-premium/image8.jpeg", "/images/gallery/barn-premium/image9.jpeg", "/images/gallery/barn-premium/image10.jpeg", "/images/gallery/barn-premium/image11.jpeg", "/images/gallery/barn-premium/image12.jpeg", "/images/gallery/barn-premium/image13.jpeg", "/images/gallery/barn-premium/image14.jpeg", "/images/gallery/barn-premium/image15.jpeg"], hasBathroom: false, hasTerrace: true, hasShower: true },
]

export const homes: Home[] = [
  { isPublished: false, id: 'bg-25', slug: 'usadba-praktik', name: "Усадьба Практик", article: "БГ-25", subtitle: "Баня с дополнительным хозяйственным модулем.", description: "Баня с дополнительным хозяйственным модулем.", image: "/images/catalog/bg-25/model.png", images: ["/images/catalog/bg-25/model.png"], size: "7 × 4,6 м", area: 32.2, priceFrom: 1515500, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "7 × 4,6 м"}, {"label": "Площадь застройки", "value": "32,2 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Двухмодульный формат", "Планировка и комплектация согласуются при заказе"] },
  { isPublished: false, id: 'bg-26', slug: 'usadba-prostor', name: "Усадьба Простор", article: "БГ-26", subtitle: "Баня в широком двухмодульном формате.", description: "Баня в широком двухмодульном формате.", image: "/images/catalog/bg-26/model.png", images: ["/images/catalog/bg-26/model.png"], size: "7 × 4,6 м", area: 32.2, priceFrom: 1368600, tags: [], isPopular: true, specs: [{"label": "Размер", "value": "7 × 4,6 м"}, {"label": "Площадь застройки", "value": "32,2 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Двухмодульный формат", "Планировка и комплектация согласуются при заказе"] },
  { isPublished: false, id: 'bg-27', slug: 'usadba-veranda', name: "Усадьба Веранда", article: "БГ-27", subtitle: "Баня с верандой для отдыха на открытом воздухе.", description: "Баня с верандой для отдыха на открытом воздухе.", image: "/images/catalog/bg-27/model.png", images: ["/images/catalog/bg-27/model.png"], size: "7 × 4,6 м", area: 32.2, priceFrom: 1697500, tags: [], isPopular: false, specs: [{"label": "Размер", "value": "7 × 4,6 м"}, {"label": "Площадь застройки", "value": "32,2 м²"}, {"label": "Исполнение", "value": "Представленное исполнение"}], features: ["Двухмодульный формат", "Планировка и комплектация согласуются при заказе"] },
  { isPublished: false, id: 'bg-29', slug: 'usadba-uyt-5', name: "Усадьба Уют 5", article: "БГ-29", subtitle: "Компактная баня широкого формата. Площадь застройки 22,5 м²", description: "Компактная баня широкого формата. Площадь застройки 22,5 м²", image: "/images/catalog/bg-29/model.png", images: ["/images/catalog/bg-29/model.png"], floorPlan: '/images/plans/bg-29.jpg', size: "4,5 × 5 м", area: 22.5, priceFrom: 1236000, priceVariants: ["Каркас 150 мм: 1 275 000 ₽", "Брус: 1 275 000 ₽"], tags: [], isPopular: true, specs: [{"label": "Размер", "value": "4,5 × 5 м"}, {"label": "Площадь застройки", "value": "22,5 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная, моечная и санузел", "Комната отдыха"] },
  { isPublished: false, id: 'bg-30', slug: 'usadba-semejnaya-6', name: "Усадьба Семейная 6", article: "БГ-30", subtitle: "Больше места для отдыха после парной. Площадь застройки 27 м²", description: "Больше места для отдыха после парной. Площадь застройки 27 м²", image: "/images/catalog/bg-30/model.png", images: ["/images/catalog/bg-30/model.png"], floorPlan: '/images/plans/bg-30.jpg', size: "4,5 × 6 м", area: 27.0, priceFrom: 1385500, priceVariants: ["Брус: 1 424 500 ₽"], tags: [], isPopular: true, specs: [{"label": "Размер", "value": "4,5 × 6 м"}, {"label": "Площадь застройки", "value": "27,0 м²"}, {"label": "Исполнение", "value": "Каркас 100 мм"}], features: ["Парная, моечная и санузел", "Комната отдыха"] },
  { isPublished: false, id: 'bg-31', slug: 'usadba-terra-7', name: "Усадьба Терра 7", article: "БГ-31", subtitle: "Крытая терраса для отдыха на воздухе. Площадь застройки 31,5 м² с террасой", description: "Крытая терраса для отдыха на воздухе. Площадь застройки 31,5 м² с террасой", image: "/images/catalog/bg-31/model.png", images: ["/images/catalog/bg-31/model.png"], floorPlan: '/images/plans/bg-31.jpg', size: "4,5 × 7 м", area: 31.5, priceFrom: 1476500, priceVariants: ["Каркас 150 мм: 1 489 500 ₽"], tags: [], isPopular: true, specs: [{"label": "Размер", "value": "4,5 × 7 м"}, {"label": "Площадь застройки", "value": "31,5 м²"}, {"label": "Исполнение", "value": "Исполнение из бруса"}], features: ["Парная, моечная и санузел", "Комната отдыха"] },
]

export const articles: Article[] = [
  {
    "id": "research-sauna-body",
    "slug": "chto-proishodit-s-organizmom-v-bane",
    "coverImage": "/images/articles/2026-11-26/chto-proishodit-s-organizmom-v-bane.webp",
    "coverAlt": "Тёплая парная и удобные полки — основа комфортного отдыха.",
    "title": "Что происходит с организмом в бане: как получить удовольствие от тепла без перегрузки",
    "seoTitle": "Что происходит с организмом в бане — реакция на жар и правила посещения | BANGER",
    "metaDescription": "Как организм реагирует на жар и влажность, зачем нужны перерывы и как выбрать комфортный режим парения. Практические рекомендации BANGER.",
    "excerpt": "Баня — это не соревнование по температуре и не проверка выносливости. Хорошее посещение строится на другом: человек прогревается в комфортном режиме, отдыхает между заходами и выходит из парной без ощущения, что организм пришлось преодолевать. Понимание реакции тела на тепло помогает выбрать разумный режим и заранее предусмотреть удобную планировку.",
    "category": "Здоровье и отдых",
    "date": "2026-10-05",
    "readTime": 4,
    "image": "/images/articles/2026-11-26/chto-proishodit-s-organizmom-v-bane.webp",
    "imageAlt": "Тёплая парная и удобные полки — основа комфортного отдыха.",
    "imageCaption": "3D-визуализация. Тёплая парная и удобные полки — основа комфортного отдыха.",
    "content": "<p>Баня — это не соревнование по температуре и не проверка выносливости. Хорошее посещение строится на другом: человек прогревается в комфортном режиме, отдыхает между заходами и выходит из парной без ощущения, что организм пришлось преодолевать. Понимание реакции тела на тепло помогает выбрать разумный режим и заранее предусмотреть удобную планировку.</p>\n<h2 id=\"section-1\">Как организм реагирует на жар</h2>\n<p>Когда человек находится в горячем помещении, кожа нагревается, а поверхностные сосуды расширяются. Организм усиливает потоотделение и пытается отдать лишнее тепло. Сердце может работать чаще, дыхание становится интенсивнее, а артериальное давление у разных людей меняется по-разному. Реакция зависит от температуры, влажности, продолжительности захода, возраста, физического состояния и привычки к тепловым нагрузкам.</p>\n<p>Влажность особенно важна. В сухом горячем воздухе пот испаряется активнее и помогает охлаждению. Когда влажность высокая, испарение замедляется, поэтому одинаковая температура может ощущаться значительно тяжелее. Именно поэтому не стоит ориентироваться только на показания термометра. Важны ощущения, возможность свободно дышать, отсутствие головокружения и комфортный темп парения.</p>\n<p>Подача воды на камни меняет не только количество пара, но и тепловую нагрузку. Большая порция воды не обязательно делает парение лучше: если камни или печь не рассчитаны на такой режим, результат может быть резким и некомфортным. Лучше добавлять воду постепенно и следовать инструкции к конкретной печи.</p>\n<h2 id=\"section-3\">Зачем нужны перерывы</h2>\n<p>После выхода из парной организму нужно время, чтобы отдать накопленное тепло. Спокойный отдых помогает восстановить комфортное дыхание и пульс. Не стоит сразу переходить к интенсивной физической нагрузке, резко охлаждаться или продолжать заход только потому, что остальные ещё парятся.</p>\n<p>Универсального времени пребывания в парной не существует. Начинать разумно с умеренного жара и короткого посещения, постепенно оценивая самочувствие. Если появляется слабость, тошнота, головокружение, необычная одышка, боль в груди или сильное сердцебиение, нужно выйти из парной и прекратить процедуру. При тяжёлых симптомах требуется медицинская помощь.</p>\n<p>Пейте воду небольшими порциями до и после посещения. Алкоголь несовместим с безопасным парением: он ухудшает оценку собственного состояния и может усиливать риск обезвоживания и перегрева. При хронических заболеваниях, беременности, недавней болезни или приёме лекарств, влияющих на давление и терморегуляцию, режим посещения стоит обсудить с врачом.</p>\n<h2 id=\"section-5\">Что известно о пользе сауны</h2>\n<p>Научные публикации о финской сауне описывают связь регулярных посещений с некоторыми показателями здоровья. В крупном наблюдательном исследовании мужчин среднего возраста частое посещение сауны было связано с более низкой частотой отдельных сердечно-сосудистых исходов. Однако наблюдательная связь не доказывает, что именно сауна стала причиной результата. На неё могут влиять образ жизни, состояние здоровья и другие факторы.</p>\n<p>Нельзя переносить результаты исследования финской сухой сауны на любой режим русской бани, обещать лечение заболеваний или заменять парением медицинскую помощь. Не подтверждены и популярные обещания «вывести токсины» через пот: потоотделение прежде всего помогает регулировать температуру, а не заменяет работу печени и почек.</p>\n<h2 id=\"section-7\">Как планировка помогает комфортному посещению</h2>\n<p>Удобная баня должна позволять не только нагреться, но и спокойно восстановиться. Важны безопасный проход к полкам, устойчивые ступени, удобная высота посадки, нескользкие поверхности и возможность открыть дверь без препятствий. Комната отдыха должна быть отдельной зоной, где можно спокойно посидеть и попить воды, не находясь в потоке горячего влажного воздуха из парной.</p>\n<p>В мобильных банях BANGER планировка подбирается под сценарий использования. В одном проекте заказчику важнее просторная парная, в другом — полноценная комната отдыха и отдельная помывочная. Расположение печи и выносной топки также зависит от планировки: корпус печи находится в парной, а загрузка дров выполняется из соседнего помещения, предусмотренного проектом.</p>\n<h2 id=\"section-9\">Что важно помнить</h2>\n<p>Комфортная баня — это не максимальная температура, а управляемый режим, удобные помещения, исправная печь и понятная вентиляция. Не нужно терпеть неприятные ощущения или соревноваться с другими. Выбирайте умеренный жар, делайте перерывы и ориентируйтесь на собственное самочувствие.</p>\n<h2 id=\"section-11\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли ходить в баню каждый день?</h3><p>Частота зависит от здоровья, переносимости тепла и продолжительности посещения. Ежедневный режим не является обязательным или полезным для каждого человека.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Правда ли, что с потом выходят токсины?</h3><p>Основная функция потоотделения — охлаждение тела. Баня не заменяет работу органов выведения и медицинское лечение.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Нужно ли обязательно окунаться в холодную воду после парной?</h3><p>Нет. Резкое охлаждение подходит не всем. Выбирайте спокойное охлаждение, которое хорошо переносится.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Как понять, что пора выйти?</h3><p>При дискомфорте, головокружении, тошноте, слабости, боли в груди или необычной одышке нужно немедленно покинуть парную.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Как организм реагирует на жар",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Зачем нужны перерывы",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Что известно о пользе сауны",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Как планировка помогает комфортному посещению",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что важно помнить",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "ventilyatsiya-mobilnoy-bani",
      "kak-vybrat-pech-dlya-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "imageWidth": 1600,
    "imageHeight": 900,
    "updatedAt": "2026-11-27",
    "presentation": "immersive"
  },
  {
    "id": "word-01",
    "slug": "kak-vybrat-drevesinu-dlya-mobilnoy-bani",
    "coverImage": "/images/articles/2026-11-26/kak-vybrat-drevesinu-dlya-mobilnoy-bani.webp",
    "coverAlt": "Деревянные стойки образуют каркас; качество доски важно для геометрии конструкции.",
    "title": "Как выбрать древесину для мобильной бани: влажность, сорт и качество пиломатериала",
    "seoTitle": "Как выбрать древесину для мобильной бани: сухой пиломатериал и контроль качества | BANGER",
    "metaDescription": "Чем отличается сухая строганая доска от сырой, что проверять в каркасе и вагонке и почему качество скрытой древесины важнее красивого названия сорта.",
    "excerpt": "В готовой бане покупатель прежде всего замечает фасад, вагонку, полки и окна. Но долговечность конструкции во многом зависит от того, что после отделки уже не видно: качества пиломатериала, геометрии каркаса, состояния основания и правильной сборки узлов. Поэтому выбирать древесину нужно не только по породе и внешнему виду. Важно понимать, для какой детали она предназначена и в каких условиях будет работать.",
    "category": "Материалы",
    "date": "",
    "readTime": 4,
    "content": "<p>В готовой бане покупатель прежде всего замечает фасад, вагонку, полки и окна. Но долговечность конструкции во многом зависит от того, что после отделки уже не видно: качества пиломатериала, геометрии каркаса, состояния основания и правильной сборки узлов. Поэтому выбирать древесину нужно не только по породе и внешнему виду. Важно понимать, для какой детали она предназначена и в каких условиях будет работать.</p>\n<h2 id=\"section-1\">Сухая древесина — это не то же самое, что строганая</h2>\n<p>Во время высыхания древесина теряет влагу и меняет размеры. Если материал с высокой влажностью закрыть отделкой, утеплителем и мембранами, последующая усушка может привести к появлению щелей, изменению геометрии деталей и проблемам в местах крепления. Особенно неприятно, когда деформация затрагивает дверные и оконные проёмы или соединения каркаса.</p>\n<p>Строгание делает поверхность доски более ровной и удобной для сборки, но само по себе не означает, что доска сухая. Строганый пиломатериал может иметь повышенную влажность, а сухая доска не обязательно имеет идеально обработанную поверхность. Это два самостоятельных параметра, которые нужно оценивать отдельно.</p>\n<p>Влажность проверяют влагомером на нескольких элементах партии, а не по одной случайной доске. Показания зависят от породы, температуры и места измерения. Для ответственных несущих деталей важны не только проценты влажности, но и соответствие материала проекту и требованиям к прочности.</p>\n<h2 id=\"section-3\">Почему каркас и отделку оценивают по-разному</h2>\n<p>Для несущего каркаса важны прочность, прямолинейность, отсутствие опасных дефектов и соответствие заданному сечению. Крупные выпадающие сучки, глубокие трещины, сильная кривизна, следы гнили и биологического поражения могут быть основанием для отбраковки детали. Нельзя оценивать стойку по тем же критериям, что и декоративную вагонку.</p>\n<p>Для внутренней отделки на первый план выходят качество лицевой поверхности, стабильность профиля, отсутствие заноз и дефектов, которые будут мешать уборке или контакту с кожей. В парной особенно важны гладкая обработка, аккуратные стыки и подходящая порода древесины. Класс внешнего вида вагонки не является автоматической гарантией прочности полка или несущей способности доски.</p>\n<h2 id=\"section-5\">Порода древесины и назначение детали</h2>\n<p>Хвойные породы часто применяют в каркасных конструкциях и помещениях с умеренной температурой. Для парной выбирают материалы с учётом нагрева и контакта с человеком. В стандартной комплектации BANGER для парной используется осина класса А, а в других помещениях — хвойная вагонка. Полки базового исполнения также выполняются из осины.</p>\n<p>В индивидуальном проекте «Скандинавия» 6 × 2,6 м заказчик выбрал вагонку из липы класса АВ с естественными узорами, липовые полки и выдвижную лавочку. Это пример индивидуальной комплектации, а не характеристика всех моделей. Лиственница в отдельном проекте использовалась для подъёмных щитов проливного пола. Каждую породу выбирают по конкретной задаче, а не по принципу «самая дорогая значит лучшая».</p>\n<h2 id=\"section-7\">Что проверить на производстве</h2>\n<p>Если есть возможность осмотреть баню до закрытия каркаса, обратите внимание на прямолинейность стоек, совпадение диагоналей, качество соединений и аккуратность проёмов. Утеплитель должен заполнять предусмотренные ячейки без незаполненных участков и чрезмерного сжатия. Пароизоляция и ветровлагозащита должны быть смонтированы как система, а не отдельными случайными кусками.</p>\n<p>Уточните, как хранят пиломатериал до сборки: древесина не должна постоянно лежать на мокром грунте или находиться под осадками без защиты. Попросите показать спецификацию: какие материалы идут на основание, стойки, лаги, отделку парной, полки и фасад. Это позволит сравнить предложения разных производителей предметно.</p>\n<h2 id=\"section-9\">Почему не стоит выбирать баню только по фотографии</h2>\n<p>Красивый рендер показывает будущий внешний вид, но не раскрывает качество скрытых слоёв. Даже похожие снаружи бани могут различаться по устройству основания, утеплению, мембранам, внутренней отделке и инженерному оснащению. Поэтому вместе с визуализацией нужно изучать комплектацию и условия договора.</p>\n<p>В BANGER базовая каркасная конструкция стен имеет толщину 100 мм, а утепление стен, пола и потолка предусматривается минеральной ватой ISOVER или URSA толщиной 100 мм. Конкретный заказ проверяется по спецификации: дополнительные материалы и индивидуальные решения не следует считать включёнными автоматически.</p>\n<h2 id=\"section-11\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Сухая доска всегда лучше строганой?</h3><p>Это не взаимоисключающие характеристики. Для ответственной детали важны и влажность, и геометрия, и качество обработки.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли использовать одну породу во всей бане?</h3><p>Материал подбирают по назначению: условия парной, полков, фасада и скрытого каркаса различаются.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Почему важна влажность скрытого каркаса?</h3><p>После отделки его состояние сложнее контролировать. Деформация стоек или обвязки может повлиять на геометрию проёмов и примыканий.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Что важнее — сорт или сечение?</h3><p>Это разные параметры. Сечение и прочность несущего элемента должны соответствовать проекту, а сорт отделки влияет прежде всего на внешний вид.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Сухая древесина — это не то же самое, что строганая",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Почему каркас и отделку оценивают по-разному",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Порода древесины и назначение детали",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что проверить на производстве",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Почему не стоит выбирать баню только по фотографии",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "materialy-dlya-mobilnoy-bani",
      "pochemu-karkasnaya-banya"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/kak-vybrat-drevesinu-dlya-mobilnoy-bani.webp",
    "imageAlt": "Деревянные стойки образуют каркас; качество доски важно для геометрии конструкции.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Деревянные стойки образуют каркас; качество доски важно для геометрии конструкции.",
    "updatedAt": "2026-11-27",
    "presentation": "checklist"
  },
  {
    "id": "word-02",
    "slug": "obrabotka-drevesiny-neomid-v-bane",
    "coverImage": "/images/articles/2026-11-26/obrabotka-drevesiny-neomid-v-bane.webp",
    "coverAlt": "Деревянный фасад требует покрытия, рассчитанного на наружную эксплуатацию.",
    "image": "/images/articles/2026-11-26/obrabotka-drevesiny-neomid-v-bane.webp",
    "imageAlt": "Деревянный фасад требует покрытия, рассчитанного на наружную эксплуатацию.",
    "imageCaption": "3D-визуализация. Деревянный фасад требует покрытия, рассчитанного на наружную эксплуатацию.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "title": "Чем обрабатывать древесину в бане: как выбрать состав для каждой зоны",
    "seoTitle": "Обработка древесины в бане: антисептики и защитные составы по зонам | BANGER",
    "metaDescription": "Почему нельзя покрывать всю баню одним составом, чем отличаются парная, полки, скрытые детали и фасад, как читать инструкцию и не нарушать условия применения.",
    "excerpt": "Деревянная баня работает в нескольких разных режимах. В парной высокая температура и влажность, на полках человек соприкасается с поверхностью кожей, в помывочной регулярно появляется вода, а фасад постоянно испытывает воздействие дождя, солнца и мороза. Скрытые элементы основания могут увлажняться иначе, чем видимая вагонка. Поэтому универсального состава «для всей бани» не существует: защиту выбирают по месту применения и инструкции конкретного продукта.",
    "category": "Материалы",
    "date": "",
    "readTime": 4,
    "content": "<p>Деревянная баня работает в нескольких разных режимах. В парной высокая температура и влажность, на полках человек соприкасается с поверхностью кожей, в помывочной регулярно появляется вода, а фасад постоянно испытывает воздействие дождя, солнца и мороза. Скрытые элементы основания могут увлажняться иначе, чем видимая вагонка. Поэтому универсального состава «для всей бани» не существует: защиту выбирают по месту применения и инструкции конкретного продукта.</p>\n<h2 id=\"section-1\">Сначала определите, что именно нужно защитить</h2>\n<p>Перед покупкой состава разделите поверхности на зоны: полки и скамейки; стены и потолок парной; помывочная; комната отдыха; наружная облицовка; скрытые деревянные элементы. У каждой зоны свои требования. Средство, подходящее для фасада, не обязательно разрешено для полка. Состав для внутренних работ не автоматически рассчитан на высокую температуру. Даже если на упаковке есть изображение бани, необходимо прочитать технический лист и ограничения.</p>\n<p>Для поверхностей, к которым прикасаются кожей, особенно важно прямое указание производителя о допустимости применения на полках и скамейках. Не следует переносить рекомендации для стен на полки без проверки. Не наносите на горячие поверхности случайные лаки, мебельные масла или бытовые антисептики.</p>\n<h2 id=\"section-3\">Что важно знать о линейке NEOMID</h2>\n<p>В материалах производителя NEOMID отдельно выделяется состав NEOMID 200 ECO для древесины внутри бань и саун, включая полки и скамейки, при соблюдении инструкции. Но даже для специализированного продукта нужно проверить подготовку поверхности, расход, количество слоёв, время высыхания и порядок ввода помещения в эксплуатацию.</p>\n<p>Другие продукты линейки имеют собственные области применения. NEOMID 400, 430 ECO, 433, 440 ECO, 445 и огнебиозащитные составы нельзя считать взаимозаменяемыми только потому, что все они предназначены для древесины. У них различаются назначение, условия нанесения, возможность вымывания, декоративный эффект и ограничения по эксплуатации. Перед рекомендацией конкретной марки нужно сверить актуальную редакцию технического листа именно этого продукта.</p>\n<p>Если скрытый элемент нуждается в защите от биопоражения, выбирают состав, разрешённый для такой зоны и условий увлажнения. Для фасада важны стойкость к осадкам, совместимость с финишным покрытием и требования к обновлению. Для парной и полков приоритет — безопасность применения при нагреве и контакте с человеком.</p>\n<h2 id=\"section-5\">Как подготовить древесину</h2>\n<p>Поверхность должна соответствовать требованиям продукта: быть чистой, сухой и свободной от пыли, жира, старого несовместимого покрытия. Влажность древесины, температура воздуха и основания могут ограничивать нанесение. Если дерево ранее обрабатывали другим составом, нельзя автоматически наносить новый поверх него. Нужно проверить совместимость и при необходимости сделать пробный участок.</p>\n<p>Расход важен не меньше названия средства. Если производитель указывает определённое количество на квадратный метр, нельзя произвольно уменьшать его ради экономии. Недостаточное количество может не обеспечить заявленный эффект. Избыточный слой тоже не гарантирует лучшую защиту и может ухудшить внешний вид или высыхание.</p>\n<p>Соблюдайте время между слоями, время полного высыхания и условия проветривания. Не смешивайте разные составы, если производитель прямо не подтверждает совместимость. После обработки баню нельзя вводить в эксплуатацию раньше, чем это разрешено инструкцией. Если производитель требует технологическую просушку, прогрев или промывку поверхности, эти действия должны быть выполнены.</p>\n<h2 id=\"section-7\">Защита не заменяет правильную конструкцию</h2>\n<p>Антисептик не исправит протекающую кровлю, негерметичный слив или постоянное намокание утеплителя. Если вода задерживается под полками или в углах, сначала нужно устранить причину: наладить водоотведение, обеспечить просушку, проверить примыкания и вентиляцию. Пропитка — дополнительная мера, а не замена конструктивной защите.</p>\n<p>После каждого посещения удаляйте видимую воду, просушивайте помещение и не оставляйте мокрые полотенца на полках. Фасад осматривайте после сезона дождей и зимы. Периодичность обновления покрытия определяет производитель состава и фактическое состояние поверхности.</p>\n<h2 id=\"section-9\">Как BANGER подходит к обработке</h2>\n<p>Для каждого проекта важно заранее определить, какие поверхности будут обработаны, каким продуктом и на каком этапе производства. Не стоит обещать одинаковую обработку всех деталей, если состав предназначен только для конкретной зоны. При заказе можно уточнить, какие средства используются для парной, фасада и скрытых элементов, какие поверхности остаются без покрытия и какие правила ухода рекомендует производитель.</p>\n<h2 id=\"section-11\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли обработать всю баню одним антисептиком?</h3><p>Нет универсального ответа. Состав выбирают по назначению поверхности, температуре, влажности и контакту с кожей.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли покрыть полки обычным лаком?</h3><p>Не следует. Используйте только средство, прямо разрешённое производителем для полков и условий парной.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Нужно ли обрабатывать древесину, если баню хорошо проветривают?</h3><p>Просушка снижает риск длительного увлажнения, но не отменяет защиту там, где она предусмотрена проектом и условиями эксплуатации.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Когда можно начинать пользоваться баней после обработки?</h3><p>Только после выполнения требований технического листа: выдержки, высыхания, проветривания и других указанных операций.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Сначала определите, что именно нужно защитить",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Что важно знать о линейке NEOMID",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Как подготовить древесину",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Защита не заменяет правильную конструкцию",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Как BANGER подходит к обработке",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "uhod-za-mobilnoy-baney",
      "fasad-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "reference"
  },
  {
    "id": "word-03",
    "slug": "materialy-dlya-mobilnoy-bani",
    "coverImage": "/images/articles/2026-11-26/materialy-dlya-mobilnoy-bani.webp",
    "coverAlt": "Пример сочетания деревянного каркаса, утеплителя, мембран и облицовки.",
    "title": "Из чего состоит мобильная каркасная баня BANGER: материалы и устройство конструкции",
    "seoTitle": "Из чего состоит мобильная каркасная баня BANGER — материалы и комплектация",
    "metaDescription": "Разбираем основание, каркас, утепление, защиту от влаги, отделку, кровлю и оборудование. Что входит в базовую комплектацию, а что согласуется отдельно.",
    "excerpt": "Мобильная баня — это не бытовка на колёсах и не комплект деталей, который нужно собирать на участке. Это готовый каркасный модуль, который изготавливают по согласованной планировке, перевозят на объект и устанавливают на подготовленное основание. После доставки заказчик получает готовое изделие в той комплектации, которая указана в договоре и спецификации.",
    "category": "Материалы",
    "date": "",
    "readTime": 4,
    "content": "<p>Мобильная баня — это не бытовка на колёсах и не комплект деталей, который нужно собирать на участке. Это готовый каркасный модуль, который изготавливают по согласованной планировке, перевозят на объект и устанавливают на подготовленное основание. После доставки заказчик получает готовое изделие в той комплектации, которая указана в договоре и спецификации.</p>\n<p>Чтобы сравнить предложения разных производителей, полезно понимать не только внешний вид бани, но и состав её конструкции. Две модели одинакового размера могут отличаться основанием, утеплением, внутренней отделкой, печью, сливом, окнами и дополнительным оборудованием.</p>\n<h2 id=\"section-1\">Основание и несущий каркас</h2>\n<p>Основание принимает вес готового модуля и передаёт нагрузку на фундамент. Его геометрия должна соответствовать проекту, а опорные элементы — согласованной схеме установки. От правильности основания зависят устойчивость бани, работа дверей и окон, состояние пола и сохранение геометрии при эксплуатации.</p>\n<p>Стены каркасной бани состоят из деревянных стоек и обшивочных слоёв. В стандартной конструкции BANGER толщина каркаса стен составляет 100 мм. Это параметр стенового каркаса, а не универсальное сечение всех деталей основания, лаг и балок. Сечения элементов и узлы соединений определяются рабочей конструкцией конкретной модели.</p>\n<h2 id=\"section-3\">Утепление стен, пола и потолка</h2>\n<p>В стандартной комплектации BANGER для стен, пола и потолка используется минеральная вата ISOVER или URSA толщиной 100 мм. Она заполняет пространство между элементами каркаса и снижает передачу тепла. Но утеплитель работает только как часть системы: важны плотность укладки, отсутствие щелей, защита от продувания и правильное устройство пароизоляции.</p>\n<p>Толщина 100 мм — характеристика стандартного исполнения, а не обещание одинаковой температуры при любой погоде. На результат влияют площадь остекления, высота потолка, герметичность проёмов, печь, вентиляция и температура на участке. Если баня будет регулярно использоваться в сильные морозы, требования к утеплению и оборудованию стоит обсуждать заранее.</p>\n<h2 id=\"section-5\">Пароизоляция и ветровлагозащита</h2>\n<p>Со стороны тёплого помещения предусматривается пароизоляционный слой, который ограничивает проникновение водяного пара в толщу конструкции. Снаружи утеплитель защищается от ветра и случайного увлажнения подходящей мембраной. Эти материалы выполняют разные функции и не заменяют друг друга.</p>\n<p>В парной BANGER применяется фольгированная бумага. Стыки и нахлёсты проклеиваются алюминиевым скотчем, а примыкания и проходки требуют аккуратного выполнения. Снаружи предусматривается ветровлагозащита. Конкретный порядок слоёв зависит от узла стены и выбранной фасадной системы; нельзя произвольно менять местами материалы или закрывать конструкцию без проверки.</p>\n<h2 id=\"section-7\">Наружная и внутренняя отделка</h2>\n<p>В базовой комплектации каркасных моделей BANGER наружная отделка выполняется имитацией бруса, кровля — односкатная с профилированным листом. Внутри применяется хвойная вагонка, а парная отделывается осиной класса А. Полки базового исполнения также изготавливаются из осины.</p>\n<p>В индивидуальных проектах могут применяться другие решения. Например, в клиентской «Скандинавии» 6 × 2,6 м использованы вагонка из липы класса АВ с естественными узорами, липовые полки и выдвижная лавочка. Наружный цвет, ламинация окон и дверей, планкен или блок-хаус, дополнительные светильники и другие элементы согласуются отдельно.</p>\n<h2 id=\"section-9\">Печь, дымоход и инженерное оснащение</h2>\n<p>В стандартной комплектации предусмотрена печь-каменка «Ермак» с дымоходом; точная модель и состав комплекта указываются в актуальной спецификации. Корпус печи находится в парной, а загрузка дров выполняется из соседнего помещения — помывочной или комнаты отдыха — в зависимости от планировки. Это важно учитывать при проектировании перегородок, дверей и проходов.</p>\n<p>Стандартная электрика BANGER — открытая. Скрытая разводка, дополнительные розетки, подсветка полков, наружные светильники, бойлер, душ и дополнительные системы водоотведения могут быть отдельными опциями. Не следует считать их включёнными в базовую цену без прямого указания в предложении.</p>\n<h2 id=\"section-11\">Как правильно читать комплектацию</h2>\n<p>Перед заказом попросите спецификацию с перечнем материалов и оборудования. В ней должны быть понятны: конструкция основания, толщина утепления, тип мембран, внутренняя и наружная отделка, модель печи, двери и окна, электрика, полы, слив и дополнительные опции. Формулировка «полная комплектация» сама по себе мало что говорит, если не расшифровано, что именно входит.</p>\n<p>BANGER изготавливает каркасные мобильные бани по стандартным и индивидуальным проектам. Итоговый состав всегда определяется согласованной моделью, планировкой и заказанными дополнениями.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Мобильная баня — это баня на прицепе?</h3><p>Нет. Это готовый модуль, который перевозят на объект и устанавливают на подготовленное основание.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">100 мм утеплителя достаточно для зимы?</h3><p>Это стандартное исполнение BANGER. Для оценки зимнего комфорта нужно учитывать весь проект, регион, режим эксплуатации, печь, окна и вентиляцию.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Входит ли скрытая электрика в базовую комплектацию?</h3><p>В стандартном исполнении предусмотрена открытая электрика. Скрытая разводка согласуется отдельно.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Можно ли изменить материалы отделки?</h3><p>Да, индивидуальная комплектация обсуждается до изготовления и фиксируется в спецификации.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Основание и несущий каркас",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Утепление стен, пола и потолка",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Пароизоляция и ветровлагозащита",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Наружная и внутренняя отделка",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Печь, дымоход и инженерное оснащение",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Как правильно читать комплектацию",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "pirog-steny-mobilnoy-bani",
      "uteplenie-isover-ursa-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/materialy-dlya-mobilnoy-bani.webp",
    "imageAlt": "Пример сочетания деревянного каркаса, утеплителя, мембран и облицовки.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Пример сочетания деревянного каркаса, утеплителя, мембран и облицовки.",
    "updatedAt": "2026-11-27",
    "presentation": "anatomy"
  },
  {
    "id": "word-04",
    "slug": "podgotovka-ploshchadki-pod-mobilnuyu-banyu",
    "coverImage": "/images/articles/2026-11-26/podgotovka-ploshchadki-pod-mobilnuyu-banyu.webp",
    "coverAlt": "Готовый модуль устанавливают на заранее подготовленное место с доступом для техники.",
    "title": "Как подготовить участок под мобильную баню: площадка, подъезд и установка",
    "seoTitle": "Подготовка участка под мобильную баню: фундамент, подъезд и кран | BANGER",
    "metaDescription": "Что проверить до доставки готовой бани: место установки, грунт, опоры, проезд грузовика, работу крана, коммуникации и отвод воды. Практический чек-лист.",
    "excerpt": "Готовая мобильная баня приезжает на участок уже собранным модулем. Поэтому подготовка площадки начинается не в день доставки, а заранее — ещё до завершения изготовления. Нужно проверить не только место, где будет стоять баня, но и весь путь от дороги до точки установки: ширину ворот, повороты, состояние грунта, провода, деревья и возможность работы подъёмной техники.",
    "category": "Монтаж",
    "date": "",
    "readTime": 5,
    "content": "<p>Готовая мобильная баня приезжает на участок уже собранным модулем. Поэтому подготовка площадки начинается не в день доставки, а заранее — ещё до завершения изготовления. Нужно проверить не только место, где будет стоять баня, но и весь путь от дороги до точки установки: ширину ворот, повороты, состояние грунта, провода, деревья и возможность работы подъёмной техники.</p>\n<p>Чем раньше производитель получит фотографии и размеры участка, тем меньше риск, что в день монтажа выяснится, что модуль невозможно подать к фундаменту или крану негде безопасно развернуться.</p>\n<h2 id=\"section-1\">Выберите место установки</h2>\n<p>Сначала определите, как баня будет использоваться. Удобно ли подходить к входу? Есть ли место для ступеней, обслуживания фасада и доступа к инженерным вводам? Не будет ли вода с крыши или из системы слива попадать к фундаменту? Нужно предусмотреть отвод дождевой воды и не размещать деревянное основание в постоянно сырой зоне.</p>\n<p>Проверьте границы участка, существующие постройки, деревья, подземные коммуникации и воздушные линии. Расстояния до соседних объектов и границ участка определяются применимыми требованиями и особенностями конкретной территории. Их нельзя назначать по универсальной картинке из интернета: учитывайте местные правила, пожарные требования и назначение соседних строений.</p>\n<p>Продумайте приватность и ориентацию окон. Большое панорамное остекление приятно, когда из комнаты отдыха открывается вид на сад, но важно учитывать соседние участки и вечернее освещение внутри.</p>\n<h2 id=\"section-3\">Оцените грунт и подготовьте основание</h2>\n<p>До монтажа нужно согласовать тип основания и схему опирания под конкретную модель. На выбор влияют грунт, перепад высот, масса бани, расположение печи, перегородок и несущих элементов. Блоки и винтовые сваи — разные решения, и ни одно из них нельзя назначить только по длине бани.</p>\n<p>Поверхность под опорами должна быть подготовлена с учётом грунтовых условий и нагрузки. Если выбран свайный фундамент, важны параметры свай, глубина, несущая способность, положение оголовков и соответствие нижней обвязке. Если применяются блоки, необходимо исключить неравномерную осадку и обеспечить устойчивую опорную поверхность.</p>\n<p>Перед доставкой проверьте, что верхние отметки опор соответствуют согласованной схеме, а диагонали и расстояния между опорами не расходятся с чертежом. Не корректируйте высоту случайными обрезками или непрочными подкладками. Если фундамент готовит сторонняя бригада, передайте ей чертёж и согласуйте приёмку основания до отправки бани.</p>\n<h2 id=\"section-5\">Проверьте подъезд и место для крана</h2>\n<p>Для доставки важны габариты транспортного средства и готового модуля, а для разгрузки — рабочая зона крана. Измерьте ширину ворот, высоту проезда, радиусы поворотов и расстояние от дороги до места установки. Обратите внимание на низкие провода, ветви деревьев, навесы, заборы, мягкий грунт и уклоны.</p>\n<p>Крану нужна площадка, на которой можно безопасно установить опоры. Допустимость работы зависит от массы модуля, вылета стрелы, грузоподъёмности техники и несущей способности грунта. Эти параметры рассчитывает и проверяет специалист по подъёмным работам. Нельзя самостоятельно назначать место установки крана или проводить подъём рядом с линиями электропередачи без соблюдения требований безопасности.</p>\n<p>Отправьте производителю фотографии въезда, поворотов, места разгрузки и точки установки. Если участок сложный, полезно заранее организовать осмотр или консультацию с перевозчиком и крановщиком.</p>\n<h2 id=\"section-7\">Заранее продумайте воду, электричество и слив</h2>\n<p>Если в бане предусмотрены душ, бойлер или проливные полы, до доставки нужно определить, куда будут подключаться вода и канализация. Слив должен вести в согласованную систему, подходящую для условий участка. Нельзя просто вывести трубу в случайное место под баней: это может привести к переувлажнению грунта и проблемам с основанием.</p>\n<p>Электрический ввод планируют с учётом мощности оборудования и требований к защите. Подключение выполняет квалифицированный специалист. Точки ввода и трассы лучше согласовать до изготовления, чтобы не сверлить готовые конструкции в случайных местах.</p>\n<h2 id=\"section-9\">Чек-лист перед приездом</h2>\n<p>За несколько дней до доставки проверьте:\n- фундамент готов и соответствует чертежу;\n- подъезд свободен для транспортного средства;\n- ветви, временные конструкции и предметы, мешающие подъёму, убраны;\n- площадка для крана согласована;\n- нет препятствий по высоте и ширине;\n- место установки освобождено;\n- вводы коммуникаций подготовлены в согласованных точках;\n- есть контакт ответственного человека на участке.</p>\n<h2 id=\"section-11\">Что нужно сообщить BANGER</h2>\n<p>Перед изготовлением и доставкой сообщите размеры ворот и проездов, фотографии участка, перепады высот, расположение проводов и деревьев, выбранное место установки, сведения о готовности фундамента и планируемых коммуникациях. Не скрывайте ограничения: лучше заранее пересчитать маршрут и технику, чем решать проблему в день монтажа.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли подготовить фундамент самостоятельно?</h3><p>Можно, если есть согласованная схема и понимание грунтовых условий. Перед доставкой основание необходимо проверить по чертежу.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Нужен ли кран для любой мобильной бани?</h3><p>Способ разгрузки зависит от габаритов модуля, маршрута и условий участка. Вариант техники согласовывается заранее.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Можно ли поставить баню на блоки без подготовки?</h3><p>Не всегда. Устойчивость зависит от грунта, нагрузки и схемы опирания.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Когда лучше обсуждать доставку?</h3><p>До завершения изготовления, чтобы заранее проверить маршрут, подъезд и возможность разгрузки.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Выберите место установки",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Оцените грунт и подготовьте основание",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Проверьте подъезд и место для крана",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Заранее продумайте воду, электричество и слив",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Чек-лист перед приездом",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Что нужно сообщить BANGER",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "fundament-dlya-mobilnoy-bani-bloki-ili-svai",
      "dostavka-i-ustanovka-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/podgotovka-ploshchadki-pod-mobilnuyu-banyu.webp",
    "imageAlt": "Готовый модуль устанавливают на заранее подготовленное место с доступом для техники.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Готовый модуль устанавливают на заранее подготовленное место с доступом для техники.",
    "updatedAt": "2026-11-27",
    "presentation": "process"
  },
  {
    "id": "word-05",
    "slug": "fundament-dlya-mobilnoy-bani-bloki-ili-svai",
    "coverImage": "/images/articles/2026-11-26/fundament-dlya-mobilnoy-bani-bloki-ili-svai.webp",
    "coverAlt": "Пример опирания готового модуля; число, тип и расположение опор определяются проектом.",
    "title": "Блоки или винтовые сваи: какой фундамент выбрать для мобильной бани",
    "seoTitle": "Фундамент для мобильной бани: блоки или винтовые сваи — сравнение | BANGER",
    "metaDescription": "Сравниваем опорные блоки и винтовые сваи для готовой каркасной бани. Что зависит от грунта, нагрузки, перепада высот и схемы нижней обвязки.",
    "excerpt": "Основание мобильной бани должно не просто приподнимать модуль над землёй. Оно передаёт нагрузку на грунт, поддерживает геометрию конструкции и помогает сохранить правильную работу дверей, окон, пола и инженерных систем. Ошибки в фундаменте могут проявиться не сразу: после сезонного изменения влажности грунта появляются перекосы, а слив и проёмы начинают работать не так, как задумано.",
    "category": "Монтаж",
    "date": "",
    "readTime": 4,
    "content": "<p>Основание мобильной бани должно не просто приподнимать модуль над землёй. Оно передаёт нагрузку на грунт, поддерживает геометрию конструкции и помогает сохранить правильную работу дверей, окон, пола и инженерных систем. Ошибки в фундаменте могут проявиться не сразу: после сезонного изменения влажности грунта появляются перекосы, а слив и проёмы начинают работать не так, как задумано.</p>\n<p>Для готовой каркасной бани часто рассматривают два варианта опирания — подготовленные блоки или винтовые сваи. Но правильный выбор нельзя сделать только по цене или длине модуля. Нужно учитывать грунт, рельеф, массу изделия и схему основания.</p>\n<h2 id=\"section-1\">Опорные блоки: когда их рассматривают</h2>\n<p>Блоки могут подойти для участка с устойчивым подготовленным основанием и подходящими условиями опирания. Их преимущество — относительно простая организация работ и возможность обойтись без завинчивания свай. Однако блоки не устраняют проблему слабого или неоднородного грунта. Если один участок основания проседает сильнее другого, нагрузка распределяется неравномерно, а модуль может получить перекос.</p>\n<p>Под блоками должна быть подготовлена опорная поверхность, рассчитанная на нагрузку и защищённая от размыва. Важно обеспечить одинаковые отметки опор и правильное расположение относительно несущих элементов нижней обвязки. Нельзя ставить блоки на рыхлый насыпной грунт или случайные подкладки, не проверив устойчивость основания.</p>\n<h2 id=\"section-3\">Винтовые сваи: особенности решения</h2>\n<p>Винтовые сваи позволяют передавать нагрузку на грунтовые слои, выбранные по результатам оценки участка. Их применяют, в том числе, когда есть перепад высот и требуется вывести оголовки в согласованную горизонтальную плоскость. Но сама по себе свая не гарантирует надёжность. Важны диаметр и длина ствола, параметры лопасти, качество металла, защита от коррозии, глубина установки и фактическая несущая способность грунта.</p>\n<p>Каменистый грунт, строительные остатки под поверхностью, крупные включения и сложные геологические условия могут затруднить монтаж или сделать выбранный тип сваи неподходящим. Поэтому решение принимают после оценки участка, а не по универсальному правилу «для мобильной бани всегда нужны сваи».</p>\n<h2 id=\"section-5\">Почему количество опор нельзя назначать на глаз</h2>\n<p>Две бани одинаковой длины могут иметь разную массу и распределение нагрузки. На результат влияют расположение печи, перегородок, окон, тяжёлого оборудования, продольных балок и других элементов. Схема опирания должна учитывать конструкцию основания и расчётные нагрузки.</p>\n<p>Количество свай, расстояния между ними и размеры оголовков определяют по рабочей схеме конкретного изделия. Нельзя переносить свайное поле одной модели на другую только потому, что внешние размеры похожи. При монтаже проверяют расположение опор, отметки верха оголовков, диагонали и соответствие чертежу. Все элементы должны обеспечивать передачу нагрузки без случайного смещения или опирания на край.</p>\n<h2 id=\"section-7\">Что важно проверить до установки бани</h2>\n<p>До доставки необходимо:\n1. Уточнить тип и состояние грунта, наличие уклона и возможных подземных коммуникаций.\n2. Получить согласованную схему основания именно под заказанную модель.\n3. Проверить размеры и положение опор по чертежу.\n4. Убедиться, что верхние отметки соответствуют проекту.\n5. Проверить, что к месту монтажа можно безопасно подать модуль и технику.\n6. Согласовать, кто отвечает за фундамент, его приёмку и устранение возможных отклонений.</p>\n<p>Если основание выполняет сторонняя организация, передайте ей чертёж BANGER до начала работ. После монтажа полезно сохранить фотографии расположения опор и результаты проверки геометрии.</p>\n<h2 id=\"section-9\">Что выбрать для своего участка</h2>\n<p>Блоки могут быть рациональным вариантом при подходящем грунте и правильно подготовленной площадке. Сваи могут быть удобнее на участках с перепадом высот или там, где проектом предусмотрено опирание на определённые грунтовые слои. Но окончательное решение зависит от инженерной оценки, а не от общего рейтинга материалов.</p>\n<p>BANGER согласует габариты и конструкцию конкретной бани, но фундамент должен соответствовать реальным условиям участка. Если есть сомнения в грунте или нагрузке, лучше привлечь специалиста по основаниям до закупки материалов.</p>\n<h2 id=\"section-11\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Что дешевле — блоки или сваи?</h3><p>Цена зависит от подготовки площадки, числа и типа опор, грунта, доставки материалов и объёма работ. Сравнивать нужно готовые сметы.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли использовать одну схему свай для всех бань 6 метров?</h3><p>Нет. Схема зависит от основания, массы, планировки и распределения нагрузок конкретной модели.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Нужно ли выравнивать оголовки?</h3><p>Да, верхние отметки должны соответствовать согласованной схеме, иначе нагрузка может распределяться неправильно.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Кто должен выбирать фундамент?</h3><p>Решение принимают с учётом проекта бани и условий участка. При сложном грунте требуется оценка профильного специалиста.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Опорные блоки: когда их рассматривают",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Винтовые сваи: особенности решения",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Почему количество опор нельзя назначать на глаз",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что важно проверить до установки бани",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что выбрать для своего участка",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "podgotovka-ploshchadki-pod-mobilnuyu-banyu",
      "dostavka-i-ustanovka-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/fundament-dlya-mobilnoy-bani-bloki-ili-svai.webp",
    "imageAlt": "Пример опирания готового модуля; число, тип и расположение опор определяются проектом.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Пример опирания готового модуля; число, тип и расположение опор определяются проектом.",
    "updatedAt": "2026-11-27",
    "presentation": "comparison"
  },
  {
    "id": "word-06",
    "slug": "karkas-ili-brus-dlya-bani",
    "coverImage": "/images/articles/2026-11-26/karkas-ili-brus-dlya-bani.webp",
    "coverAlt": "Слева — каркасная конструкция, справа — массивная брусовая стена.",
    "title": "Каркасная баня или баня из бруса: что действительно отличается в эксплуатации",
    "seoTitle": "Каркасная баня или из бруса: сравнение прогрева, усадки и ухода | BANGER",
    "metaDescription": "Честно сравниваем каркас и брус: устройство стен, прогрев, усадку, обслуживание и требования к монтажу. Почему BANGER специализируется на каркасных мобильных банях.",
    "excerpt": "Каркасная баня и баня из бруса могут выглядеть похоже после отделки, но внутри это разные конструкции. В брусовой стене основную толщину образует массив древесины. В каркасной стене нагрузку несут стойки, а пространство между ними заполняется утеплителем и закрывается защитными и отделочными слоями. Разница влияет на массу модуля, характер прогрева, требования к защите от влаги и особенности обслуживания.",
    "category": "Конструкция",
    "date": "",
    "readTime": 5,
    "content": "<p>Каркасная баня и баня из бруса могут выглядеть похоже после отделки, но внутри это разные конструкции. В брусовой стене основную толщину образует массив древесины. В каркасной стене нагрузку несут стойки, а пространство между ними заполняется утеплителем и закрывается защитными и отделочными слоями. Разница влияет на массу модуля, характер прогрева, требования к защите от влаги и особенности обслуживания.</p>\n<p>Сравнивать технологии правильно не по рекламным обещаниям, а по тому, как баня будет использоваться: постоянно или по выходным, зимой или преимущественно летом, на каком участке и с какой комплектацией.</p>\n<h2 id=\"section-1\">Как устроена стена</h2>\n<p>В брусовой бане стена собирается из горизонтальных элементов, которые образуют массивную деревянную конструкцию. Древесина одновременно участвует в несущей работе и формирует ограждение. Состояние материала, влажность, профиль соединения и качество сборки влияют на плотность стыков.</p>\n<p>В каркасной бане нагрузку воспринимает деревянный каркас. Между стойками размещается теплоизоляция, со стороны помещения предусматривается парозащитный слой, снаружи — защита от ветра и влаги, затем монтируется фасад. Такая конструкция требует аккуратного выполнения скрытых слоёв: ошибки в пароизоляции или защите от продувания могут привести к увлажнению утеплителя и деревянных деталей.</p>\n<h2 id=\"section-3\">Прогрев и сохранение тепла</h2>\n<p>Массивная деревянная стена имеет большую теплоёмкость, поэтому часть энергии уходит на прогрев самой древесины. Каркасная стена с утеплителем устроена иначе: утеплитель снижает передачу тепла, а внутренняя облицовка имеет меньшую массу, чем толстая стена из бруса. Для периодически используемой бани это может быть удобным свойством.</p>\n<p>Но нельзя обещать, что любая каркасная баня всегда прогревается быстрее любой брусовой. На результат влияют объём парной, мощность и тип печи, высота потолка, площадь стекла, состояние дверей, качество утепления, влажность древесины и температура снаружи. Для сравнения нужны конкретные модели с сопоставимыми условиями.</p>\n<h2 id=\"section-5\">Усадка и изменение геометрии</h2>\n<p>Брус естественной влажности меняет размеры по мере высыхания. Это может приводить к усадке стен, появлению трещин и изменению положения проёмов. Поэтому в брусовой конструкции предусматривают соответствующие узлы и учитывают движение древесины при монтаже дверей, окон и отделки. Сухой профилированный брус ведёт себя иначе, но также реагирует на изменения влажности.</p>\n<p>Каркасная конструкция обычно позволяет точнее выдерживать геометрию при изготовлении, если использован подготовленный пиломатериал и соблюдена технология. Но каркас не является «неподвижным навсегда»: дерево может деформироваться при намокании, неправильном хранении или ошибках сборки. Его долговечность зависит от защиты от влаги и качества скрытых соединений.</p>\n<h2 id=\"section-7\">Масса, доставка и установка</h2>\n<p>Готовый каркасный модуль часто легче массивной конструкции сопоставимого размера, однако фактическую массу определяют по проекту и комплектации. Печь, стеклянные двери, оборудование, отделка и дополнительные элементы меняют нагрузку. Для доставки важны габариты, точки подъёма, маршрут и способ разгрузки.</p>\n<p>Мобильная баня BANGER изготавливается как готовый модуль, перевозится на участок и устанавливается на заранее подготовленное основание. Это не баня на колёсах и не прицеп. Тип фундамента выбирают по грунту, нагрузкам и схеме опирания конкретной модели.</p>\n<h2 id=\"section-9\">Обслуживание и типичные риски</h2>\n<p>В брусовой бане важно следить за состоянием межвенцовых соединений, трещин, проёмов и защитного покрытия. В каркасной — за исправностью кровли, фасада, водоотведения, вентиляции и герметичностью слоёв. Обе конструкции требуют просушки после использования и своевременного ремонта повреждённой древесины.</p>\n<p>В каркасной бане особенно важно не допускать длительного увлажнения скрытых слоёв. Если вода попала за облицовку, проблема может оставаться незаметной. Поэтому значение имеют правильная конструкция пола, слив в мокрых зонах, наружные примыкания и качественная пароизоляция парной.</p>\n<h2 id=\"section-11\">Почему BANGER выбрал каркасную технологию</h2>\n<p>BANGER специализируется на готовых каркасных мобильных банях. Такая технология позволяет заранее собрать модуль на производстве, согласовать планировку и комплектацию, выполнить внутреннюю и наружную отделку, а затем доставить изделие на участок. Для заказчика это означает, что значительная часть работ выполняется до монтажа на объекте.</p>\n<p>В стандартном исполнении используется каркас стен толщиной 100 мм и минеральная вата ISOVER или URSA толщиной 100 мм в стенах, полу и потолке. Парная отделывается осиной класса А, снаружи применяется имитация бруса. Конкретные материалы и оборудование фиксируются в спецификации выбранной модели.</p>\n<p>Мы не утверждаем, что каркасная технология подходит абсолютно каждому. Если покупателю нужна массивная брусовая баня, это другой тип изделия и другой сценарий строительства. Но для готового перевозимого модуля каркасная конструкция позволяет объединить заводскую сборку, утепление, отделку и индивидуальную планировку.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Какая баня быстрее прогревается?</h3><p>Это зависит от всей конструкции и печи. Каркасная стена с утеплителем имеет меньшую теплоёмкость, но сравнивать нужно конкретные модели и одинаковые условия.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Каркасная баня не гниёт?</h3><p>Любая деревянная конструкция может повреждаться при длительном увлажнении. Каркасной бане необходимы исправная кровля, водоотведение, пароизоляция и просушка.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Брусовая баня всегда долговечнее?</h3><p>Нет универсального ответа. Срок службы зависит от качества древесины, узлов, фундамента, защиты от влаги и обслуживания.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Можно ли заказать у BANGER баню из бруса?</h3><p>Текущая линейка BANGER ориентирована на каркасные мобильные бани. Актуальные модели представлены в каталоге.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Как устроена стена",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Прогрев и сохранение тепла",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Усадка и изменение геометрии",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Масса, доставка и установка",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Обслуживание и типичные риски",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Почему BANGER выбрал каркасную технологию",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "pochemu-karkasnaya-banya",
      "materialy-dlya-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/karkas-ili-brus-dlya-bani.webp",
    "imageAlt": "Слева — каркасная конструкция, справа — массивная брусовая стена.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Слева — каркасная конструкция, справа — массивная брусовая стена.",
    "updatedAt": "2026-11-27",
    "presentation": "comparison"
  },
  {
    "id": "word-07",
    "slug": "pirog-steny-mobilnoy-bani",
    "coverImage": "/images/articles/2026-11-26/pirog-steny-mobilnoy-bani.webp",
    "coverAlt": "Снаружи внутрь: облицовка, фасадная прослойка, ветровлагозащита, утеплённый каркас, фольгированная парозащита и внутренняя вагонка. Зазоры уточняют по проекту.",
    "title": "Пирог стены каркасной бани: утепление, пароизоляция и вентиляционные зазоры",
    "seoTitle": "Пирог стены каркасной бани: утепление, фольга и вентзазоры | BANGER",
    "metaDescription": "Слои стены мобильной бани изнутри наружу: вагонка, парозащита, утеплитель, мембрана и фасад. Почему зазоры выполняют разные задачи.",
    "excerpt": "Стена каркасной бани — это не просто стойки с утеплителем. Она должна удерживать тепло, ограничивать поступление водяного пара в холодные слои и защищать конструкцию от наружной влаги и ветра. Поэтому важна не только толщина утеплителя, но и последовательность материалов, герметичность стыков и аккуратное выполнение примыканий.",
    "category": "Конструкция",
    "date": "",
    "readTime": 4,
    "content": "<p>Стена каркасной бани — это не просто стойки с утеплителем. Она должна удерживать тепло, ограничивать поступление водяного пара в холодные слои и защищать конструкцию от наружной влаги и ветра. Поэтому важна не только толщина утеплителя, но и последовательность материалов, герметичность стыков и аккуратное выполнение примыканий.</p>\n<h2 id=\"section-1\">Из чего состоит стена — от помещения к улице</h2>\n<p>Внутренняя вагонка формирует поверхность парной или комнаты отдыха. В базовых каркасных моделях BANGER для парной применяется осина класса А, а в остальных помещениях — хвойная вагонка. Материал отделки индивидуального проекта может отличаться и должен быть указан в спецификации.</p>\n<p>За внутренней облицовкой может предусматриваться монтажная полость на рейках, если она заложена в принятом узле. Она позволяет организовать крепление отделки и не повреждать основной парозащитный слой каждым крепежом. Наличие и размеры такой полости нельзя назначать произвольно: они зависят от проекта стены.</p>\n<p>В парной BANGER применяется фольгированная бумага. Её задача — ограничивать перенос водяного пара из помещения в конструкцию и отражать часть теплового излучения при правильном устройстве системы. Нахлёсты и стыки проклеиваются алюминиевым скотчем, а места примыканий к полу, потолку, проёмам и проходкам требуют особого внимания. Непроклеенный разрыв может стать путём для влажного воздуха.</p>\n<p>Далее располагается деревянный каркас с теплоизоляцией. Стандартная толщина стенового каркаса BANGER — 100 мм; в стандартной комплектации используется минеральная вата ISOVER или URSA толщиной 100 мм. Утеплитель должен заполнять предусмотренные ячейки без щелей, пустот и чрезмерного сжатия. Нельзя оставлять незаполненные участки вокруг стоек и в углах: локальные мостики холода повышают риск конденсации и снижают комфорт.</p>\n<p>С наружной стороны утеплитель защищается ветровлагозащитным материалом, предназначенным для соответствующего узла. Он снижает продувание и помогает защитить волокнистый материал от случайной наружной влаги, но не заменяет кровлю, водоотведение или гидроизоляцию мокрых зон.</p>\n<p>За наружной мембраной в зависимости от фасадной системы могут располагаться контробрешётка и вентилируемая прослойка, а затем облицовка. В базовой комплектации BANGER используется имитация бруса. В индивидуальном исполнении могут обсуждаться другие варианты отделки. Фасадный зазор, если он предусмотрен системой, помогает удалять влагу за облицовкой и не является вентиляцией парной.</p>\n<h2 id=\"section-3\">Не путайте два разных зазора</h2>\n<p>В конструкции могут встречаться внутренняя монтажная полость за вагонкой и наружная вентиляционная прослойка за фасадом. Это разные элементы с разными задачами. Внутреннюю полость определяет узел отделки и парозащиты. Наружная прослойка относится к фасадной системе и помогает отводу влаги с внешней стороны стены.</p>\n<p>Нельзя соединять эти пространства между собой или открывать их в помещение без проектного решения. Нельзя также считать, что наличие любого зазора автоматически решает проблему конденсата. Результат зависит от пароизоляции, мембран, герметичности, температуры и режима эксплуатации.</p>\n<h2 id=\"section-5\">Где чаще всего возникают ошибки</h2>\n<p>Проблемные места — углы, стык стены с полом и потолком, откосы окон и дверей, вводы кабеля и труб, места крепления оборудования. Если фольга порвана или не соединена с соседними участками, влажный воздух может проникать в толщу стены. Если наружная мембрана повреждена или фасадное примыкание пропускает воду, утеплитель может намокать снаружи.</p>\n<p>Нельзя заменять материалы похожими по внешнему виду без проверки их назначения. Пароизоляция и ветровлагозащита не взаимозаменяемы. Фольгированная бумага не является наружной гидроизоляцией, а фасадная мембрана не должна использоваться вместо парозащиты со стороны парной.</p>\n<h2 id=\"section-7\">Что важно проверить покупателю</h2>\n<p>Попросите показать разрез стены именно вашей модели и уточните, какие материалы входят в заказ. Проверьте, указаны ли утеплитель, пароизоляция, наружная мембрана и отделка. Если в проекте есть индивидуальные окна, панорамное остекление или скрытая электрика, места примыканий и проходок нужно предусмотреть заранее.</p>\n<p>В BANGER стандартная конструкция включает каркас стен 100 мм, минеральную вату ISOVER или URSA 100 мм, пароизоляцию и ветровлагозащиту. Для парной применяется фольгированная бумага с проклейкой стыков. Конкретный рабочий узел и дополнительные элементы следует сверять с документацией заказа.</p>\n<h2 id=\"section-9\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли убрать вентиляционный зазор?</h3><p>Сначала нужно понять, о каком зазоре идёт речь. Наружная фасадная прослойка и внутренняя монтажная полость имеют разные функции. Решение принимают по конкретному узлу.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Фольга заменяет утеплитель?</h3><p>Нет. Она выполняет функцию парозащитного слоя и отражающей поверхности при правильном монтаже, но не заменяет минеральную вату.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Почему важно проклеивать стыки?</h3><p>Неплотные соединения создают пути для проникновения влажного воздуха в конструкцию.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Из чего состоит стена — от помещения к улице",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Не путайте два разных зазора",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Где чаще всего возникают ошибки",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что важно проверить покупателю",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "materialy-dlya-mobilnoy-bani",
      "ventilyatsiya-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/pirog-steny-mobilnoy-bani.webp",
    "imageAlt": "Снаружи внутрь: облицовка, фасадная прослойка, ветровлагозащита, утеплённый каркас, фольгированная парозащита и внутренняя вагонка. Зазоры уточняют по проекту.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Снаружи внутрь: облицовка, фасадная прослойка, ветровлагозащита, утеплённый каркас, фольгированная парозащита и внутренняя вагонка. Зазоры уточняют по проекту.",
    "updatedAt": "2026-11-27",
    "presentation": "anatomy"
  },
  {
    "id": "word-08",
    "slug": "uteplenie-mobilnoy-bani-dlya-zimy",
    "coverImage": "/images/articles/2026-11-26/uteplenie-mobilnoy-bani-dlya-zimy.webp",
    "coverAlt": "Утепление стен, потолка и пола — часть единого теплового контура.",
    "title": "Как утеплить мобильную баню для зимы: стены, пол, потолок и проёмы",
    "seoTitle": "Утепление мобильной бани для зимы: стены, пол и потолок | BANGER",
    "metaDescription": "Что влияет на зимний комфорт готовой каркасной бани: утеплитель, герметичность, пол, потолок, окна, печь и вентиляция. Возможности и ограничения слоя 100 мм.",
    "excerpt": "Зимняя баня должна не только прогреться, но и удерживать комфортную температуру во время использования. На результат влияет вся конструкция: стены, пол, потолок, окна, двери, печь, вентиляция и качество монтажа. Усиление одного слоя не компенсирует холодный пол, продуваемый проём или неправильно подобранное оборудование.",
    "category": "Конструкция",
    "date": "",
    "readTime": 4,
    "content": "<p>Зимняя баня должна не только прогреться, но и удерживать комфортную температуру во время использования. На результат влияет вся конструкция: стены, пол, потолок, окна, двери, печь, вентиляция и качество монтажа. Усиление одного слоя не компенсирует холодный пол, продуваемый проём или неправильно подобранное оборудование.</p>\n<h2 id=\"section-1\">Где баня теряет тепло</h2>\n<p>Тепло уходит через все ограждающие конструкции. Через потолок потери могут быть заметными, потому что нагретый воздух поднимается вверх. Поэтому важны не только толщина утеплителя, но и непрерывность слоя, примыкания к стенам, проходки и отсутствие щелей.</p>\n<p>Пол мобильной бани находится над наружным воздухом или открытым подпольным пространством. Если нижняя защита повреждена или утеплитель продувается, поверхность пола может оставаться холодной даже при хорошо прогретой парной. В мокрых зонах добавляются требования к гидроизоляции и сливу: утеплитель не должен становиться частью водосборной системы.</p>\n<p>Окна и двери тоже влияют на тепловой баланс. Чем больше площадь остекления, тем выше значение стеклопакета, профиля, уплотнений и качества установки. Панорамная дверь или крупное окно могут быть красивым решением, но их нужно учитывать при подборе печи и оценке зимнего режима.</p>\n<h2 id=\"section-3\">Что предусмотрено в стандартной комплектации BANGER</h2>\n<p>В стандартных каркасных банях BANGER для стен, пола и потолка используется минеральная вата ISOVER или URSA толщиной 100 мм. Такой слой является частью комплексной конструкции, где также важны пароизоляция со стороны помещения и ветровлагозащита с наружной стороны утеплителя.</p>\n<p>В парной применяется фольгированная бумага, стыки и нахлёсты проклеиваются алюминиевым скотчем. Наружная защита ограничивает продувание и помогает не допустить попадания случайной влаги в теплоизоляционный слой. Если эти слои повреждены или неправильно соединены, заявленная толщина утеплителя сама по себе не обеспечит ожидаемый результат.</p>\n<p>Важно понимать: 100 мм — это стандарт BANGER, а не универсальная гарантия одинакового комфорта при любой температуре и в любом регионе. Для бани, которую планируют часто использовать в сильные морозы, необходимо оценить весь проект, мощность печи, объём помещений, остекление, герметичность и режим эксплуатации.</p>\n<h2 id=\"section-5\">Почему утеплитель должен быть сухим и правильно уложенным</h2>\n<p>Минеральная вата работает благодаря структуре с большим количеством воздушных промежутков. Если материал сильно сжат, имеет незаполненные участки или намокает, свойства конструкции ухудшаются. Небольшие щели между плитами и деревянными элементами могут стать местами локального охлаждения.</p>\n<p>Утеплитель должен соответствовать ширине ячейки и инструкции производителя. Его нельзя оставлять открытым на строительной площадке под дождём, а после монтажа важно закрыть конструкцию предусмотренными мембранами. Нельзя набивать материал в ячейку с усилием или оставлять пустоты в углах и вокруг проёмов.</p>\n<h2 id=\"section-7\">Пароизоляция и защита от продувания</h2>\n<p>Изнутри помещения водяной пар стремится проникнуть в более холодные слои стены. Парозащитный слой ограничивает этот перенос. В парной BANGER используется фольгированная бумага с проклейкой стыков. Наружная ветровлагозащита выполняет другую задачу: уменьшает продувание утеплителя и защищает его от наружной влаги.</p>\n<p>Если перепутать материалы или нарушить герметичность, внутри конструкции может накапливаться влага. Поэтому при проверке бани важно смотреть не только на толщину утеплителя, но и на то, как соединены полотна, обработаны примыкания и выполнены проходки коммуникаций.</p>\n<h2 id=\"section-9\">Что подготовить для зимней эксплуатации</h2>\n<p>Перед холодным сезоном проверьте уплотнения наружной двери и окон, состояние фасада, кровли и доступных участков пола. Убедитесь, что вентиляционные отверстия не закрыты случайными предметами. Если в бане есть вода, бойлер или душ, заранее изучите порядок полного слива системы на время простоя. Трубы, фильтры, смесители и оборудование могут замёрзнуть даже при утеплённых стенах, если помещение долго не отапливается.</p>\n<p>Не пытайтесь экономить тепло, полностью перекрывая вентиляцию вопреки инструкции печи. Дровяному оборудованию нужен воздух для горения, а людям — безопасный воздухообмен. Если баня используется зимой, режим проветривания и просушки нужно организовать так, чтобы не создавать опасных условий.</p>\n<h2 id=\"section-11\">Когда стоит обсуждать дополнительное утепление</h2>\n<p>Если планируется регулярное использование в сильные морозы, круглогодичное поддержание плюсовой температуры или установка большого панорамного остекления, эти условия нужно сообщить до изготовления. Производитель сможет оценить, какие изменения конструкции и оборудования целесообразны. Нельзя просто добавить материал в одну стену и считать задачу решённой.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Достаточно ли 100 мм утеплителя для зимы?</h3><p>Это стандартное исполнение BANGER. Достаточность для конкретного режима зависит от климата, объёма парной, печи, остекления и герметичности.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Что важнее — стены или потолок?</h3><p>Важны все ограждающие конструкции и их примыкания. Локальная недоработка может свести на нет преимущества остальных слоёв.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Можно ли закрыть вентиляцию, чтобы баня быстрее прогревалась?</h3><p>Нельзя перекрывать предусмотренный приток воздуха и нарушать требования к работе печи.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Что делать с водой зимой?</h3><p>Перед длительным простоем выполняйте слив по инструкции бойлера, смесителей, фильтров и трубопроводов.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Где баня теряет тепло",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Что предусмотрено в стандартной комплектации BANGER",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Почему утеплитель должен быть сухим и правильно уложенным",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Пароизоляция и защита от продувания",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что подготовить для зимней эксплуатации",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Когда стоит обсуждать дополнительное утепление",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "uteplenie-isover-ursa-bani",
      "pochemu-ne-ispolzuem-epps-v-polu"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/uteplenie-mobilnoy-bani-dlya-zimy.webp",
    "imageAlt": "Утепление стен, потолка и пола — часть единого теплового контура.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Утепление стен, потолка и пола — часть единого теплового контура.",
    "updatedAt": "2026-11-27",
    "presentation": "reference"
  },
  {
    "id": "word-09",
    "slug": "pol-i-sliv-v-bane",
    "coverImage": "/images/articles/2026-11-26/pol-i-sliv-v-bane.webp",
    "coverAlt": "Водосборная поверхность направляет воду к трапу под деревянным настилом.",
    "title": "Пол и слив в мобильной бане: сухая зона, мокрая зона и отвод воды",
    "seoTitle": "Пол и слив в мобильной бане: гидроизоляция, трап и водоотведение | BANGER",
    "metaDescription": "Как устроить пол в комнате отдыха, парной и помывочной, зачем нужна гидроизоляция и чем отличается настил от системы слива.",
    "excerpt": "Пол в бане испытывает разные нагрузки в зависимости от помещения. В комнате отдыха обычно достаточно сухого утеплённого основания, а в парной и помывочной на поверхность регулярно попадают вода и конденсат. Поэтому ещё до изготовления нужно определить, где будет сухая зона, где предусмотрено проливание воды и как она будет уходить из модуля.",
    "category": "Конструкция",
    "date": "",
    "readTime": 4,
    "content": "<p>Пол в бане испытывает разные нагрузки в зависимости от помещения. В комнате отдыха обычно достаточно сухого утеплённого основания, а в парной и помывочной на поверхность регулярно попадают вода и конденсат. Поэтому ещё до изготовления нужно определить, где будет сухая зона, где предусмотрено проливание воды и как она будет уходить из модуля.</p>\n<h2 id=\"section-1\">Почему настил и слив — не одно и то же</h2>\n<p>Деревянный настил — это поверхность, по которой ходит человек. Гидроизоляция и водосборный слой находятся ниже и выполняют другую функцию. Трап принимает воду, а трубопровод отводит её в предусмотренную систему. Если вода просто проходит между досками и попадает на лаги или утеплитель, это не правильно организованный проливной пол.</p>\n<p>В мокрой зоне нужна конструкция, которая направляет воду к сливу и защищает деревянные элементы. Гидроизоляция должна быть совместима с выбранной системой, а примыкания к стенам и трапу — герметичными. Уклон формируется в сторону водоприёмника, чтобы не оставались лужи в углах и труднодоступных местах.</p>\n<h2 id=\"section-3\">Сухой пол в комнате отдыха</h2>\n<p>Комната отдыха не предназначена для постоянного проливания воды. Здесь важны теплоизоляция, ровная поверхность, отсутствие сквозняков и защита конструкции от случайной влаги. Если в помещение попадает вода с обуви или мокрой одежды, её нужно своевременно убрать и просушить поверхность.</p>\n<p>Не стоит без необходимости переносить в комнату отдыха конструкцию мокрой зоны. Это усложняет устройство пола и может ухудшить комфорт. Планировка должна учитывать реальные сценарии: где человек переодевается, где находится душ, где хранится вода и как перемещаются посетители после парной.</p>\n<h2 id=\"section-5\">Как работает слив в помывочной и парной</h2>\n<p>Если проектом предусмотрен проливной пол, вода проходит через настил на водосборную поверхность. Её направляют к трапу или другому предусмотренному водоприёмнику. Далее сток уходит в согласованную систему участка. Конкретное решение зависит от планировки, высоты основания, трассы труб и условий эксплуатации.</p>\n<p>Сухой затвор может препятствовать поступлению запаха из канализации, когда вода в обычном гидрозатворе испарилась. Но он не заменяет правильный монтаж труб и не защищает систему от промерзания. Трап должен оставаться доступным для очистки, а его конструкция — соответствовать выбранному сливу.</p>\n<h2 id=\"section-7\">Подъёмные щиты и удобство обслуживания</h2>\n<p>В реализованной клиентской «Скандинавии» 6 × 2,6 м проливные полы выполнены в виде подъёмных деревянных щитов из лиственницы. Такое решение позволяет поднять настил, убрать загрязнения и просушить поверхность под ним. В этом же проекте предусмотрено организованное водоотведение с сухим затвором.</p>\n<p>Важно не воспринимать это исполнение как обязательную часть каждой стандартной модели. Подъёмные щиты, порода древесины, водосборный слой, трап и сухой затвор должны быть перечислены в комплектации конкретного заказа.</p>\n<p>Лиственница не является водонепроницаемым материалом. Деревянные щиты всё равно нужно очищать и просушивать, а нижнюю поверхность — периодически осматривать. Подъёмные элементы должны быть устойчивыми, удобными для снятия и не создавать опасных перепадов высоты.</p>\n<h2 id=\"section-9\">Что проверить до заказа</h2>\n<p>Спросите производителя: в каких помещениях будет проливной пол; какой настил предусмотрен и можно ли его поднимать; из какой древесины изготовлены щиты; есть ли гидроизоляция и как выполнено примыкание к трапу; предусмотрен ли сухой затвор; куда отводится вода и кто выполняет подключение на участке; как обслуживать слив зимой.</p>\n<p>Если эти пункты не указаны в спецификации, не считайте их автоматически включёнными в цену.</p>\n<h2 id=\"section-11\">Уход после посещения</h2>\n<p>После банных процедур удалите видимую воду, очистите доступный трап от волос и мусора, поднимите съёмные щиты, если они предусмотрены, и дайте поверхностям просохнуть. Не оставляйте воду в трубах на морозе. Если баня будет долго стоять без отопления, выполните слив системы по инструкции.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли просто сделать щели между досками?</h3><p>Нет. Вода должна попадать на предусмотренную водосборную поверхность, а не на открытые лаги или утеплитель.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Зачем нужны подъёмные щиты?</h3><p>Они облегчают уборку и просушку пространства под настилом.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Сухой затвор нужен всегда?</h3><p>Нет. Его целесообразность зависит от схемы водоотведения и условий эксплуатации.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Входит ли проливной пол в стандартную комплектацию?</h3><p>Это нужно проверять по спецификации выбранной модели и заказанных опций.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Почему настил и слив — не одно и то же",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Сухой пол в комнате отдыха",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Как работает слив в помывочной и парной",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Подъёмные щиты и удобство обслуживания",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что проверить до заказа",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Уход после посещения",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "prolivnoy-pol-v-bane",
      "uhod-za-mobilnoy-baney"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/pol-i-sliv-v-bane.webp",
    "imageAlt": "Водосборная поверхность направляет воду к трапу под деревянным настилом.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Водосборная поверхность направляет воду к трапу под деревянным настилом.",
    "updatedAt": "2026-11-27",
    "presentation": "process"
  },
  {
    "id": "word-10",
    "slug": "ventilyatsiya-mobilnoy-bani",
    "coverImage": "/images/articles/2026-11-26/ventilyatsiya-mobilnoy-bani.webp",
    "coverAlt": "Парная с выносной топкой. Приток и вытяжку размещают по инструкции печи и проекту вентиляции.",
    "title": "Вентиляция мобильной бани: свежий воздух во время парения и просушка после",
    "seoTitle": "Вентиляция мобильной бани: воздухообмен, печь и просушка | BANGER",
    "metaDescription": "Как организовать приток и вытяжку в парной и помывочной, почему нельзя нарушать тягу печи и как просушивать баню после использования.",
    "excerpt": "Вентиляция бани должна решать сразу несколько задач: обеспечивать свежий воздух во время посещения, поддерживать корректную работу печи и помогать удалять влагу после процедур. В небольшой мобильной бане помещения расположены компактно, поэтому ошибка в одном отверстии или вытяжном вентиляторе может повлиять на весь воздухообмен.",
    "category": "Эксплуатация",
    "date": "",
    "readTime": 4,
    "content": "<p>Вентиляция бани должна решать сразу несколько задач: обеспечивать свежий воздух во время посещения, поддерживать корректную работу печи и помогать удалять влагу после процедур. В небольшой мобильной бане помещения расположены компактно, поэтому ошибка в одном отверстии или вытяжном вентиляторе может повлиять на весь воздухообмен.</p>\n<p>Важно не переносить готовую схему из чужой бани без проверки. Расположение притока и вытяжки зависит от типа печи, её инструкции, планировки, способа топки и наличия механической вентиляции.</p>\n<h2 id=\"section-1\">Три разные задачи вентиляции</h2>\n<p>Первая задача — воздух для людей. В парной должно быть достаточно свежего воздуха, чтобы посетители не ощущали духоту и не находились в помещении с нарушенным воздухообменом.</p>\n<p>Вторая задача — воздух для горения. Дровяная печь потребляет кислород и должна получать необходимый воздух. Если топочная дверца вынесена в помывочную или комнату отдыха, это соседнее помещение также участвует в работе системы. Сильная вытяжка, закрытые двери или недостаточный приток могут нарушить тягу и привести к поступлению дыма в помещение.</p>\n<p>Третья задача — удаление остаточной влаги после парения. Влажный воздух нужно выводить наружу предусмотренным способом, а деревянным поверхностям дать просохнуть. Переносить влажный воздух из парной в холодные полости стены или в закрытые конструкции нельзя: вентиляция помещения и вентиляция фасадного зазора — разные системы.</p>\n<h2 id=\"section-3\">Как учитывать выносную топку</h2>\n<p>В банях BANGER корпус дровяной печи располагается в парной, а дрова загружаются из соседнего помещения — помывочной или комнаты отдыха — в зависимости от планировки. Поэтому важно не путать расположение корпуса печи и топочной дверцы. Печь остаётся в парной, но человек может обслуживать её из смежного помещения.</p>\n<p>Воздух, необходимый для горения, должен поступать так, как предусмотрено инструкцией конкретной печи и проектом. Нельзя считать, что обычная щель под дверью всегда достаточна. Нельзя также устанавливать мощную вытяжку без проверки её влияния на тягу. Если дым поступает в помещение, появляется обратная тяга или срабатывает сигнализатор угарного газа, эксплуатацию нужно немедленно прекратить и вызвать специалиста для проверки.</p>\n<h2 id=\"section-5\">Парная, помывочная и комната отдыха</h2>\n<p>Парная получает собственный приток и вытяжку по принятой схеме. Производители оборудования могут рекомендовать разные расположения отверстий в зависимости от естественной или механической вентиляции. Поэтому точные места, высоты и диаметры нужно брать из инструкции печи и расчёта системы, а не из универсальной статьи.</p>\n<p>В помывочной важно удалять влагу, которая появляется во время душа и уборки. Воздух должен уходить наружу через предусмотренную вытяжку, а не постоянно перемещаться в комнату отдыха или в скрытые полости. В комнате отдыха нужен свой комфортный воздухообмен, но она не должна становиться случайным каналом для удаления влажного воздуха из мокрых помещений.</p>\n<h2 id=\"section-7\">Что делать после парения</h2>\n<p>Сначала уберите воду с пола, очистите трап и вынесите мокрые полотенца. Если в полу предусмотрены подъёмные щиты, поднимите их для просушки. Затем используйте режим проветривания, предусмотренный конструкцией. В зависимости от системы может потребоваться открыть заслонку, дверь или отдельный сушильный канал. Не оставляйте печь без контроля и соблюдайте инструкцию производителя.</p>\n<p>В холодную погоду порядок сушки может отличаться от летнего. Резкий приток холодного наружного воздуха не всегда ускоряет сушку; важно обеспечить управляемый воздухообмен и не допустить замерзания воды в системе. Не закрывайте вентиляцию полностью ради сохранения тепла.</p>\n<h2 id=\"section-9\">Как проверить вентиляцию при заказе</h2>\n<p>Уточните, где расположены приточные и вытяжные отверстия, как обеспечивается воздух для горения, каким образом проветривается помывочная и как сушится баня после использования. Попросите показать схему именно вашей планировки. В компактной бане положение двери, печи, полков и перегородок меняет воздушные потоки, поэтому схема одной модели не всегда подходит другой.</p>\n<h2 id=\"section-11\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли поставить вытяжной вентилятор в парной?</h3><p>Только после проверки схемы и совместимости с печью. Неправильно выбранная вытяжка может повлиять на тягу.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Нужно ли проветривать баню после каждого использования?</h3><p>Да, влагу необходимо удалять, а деревянные поверхности — просушивать предусмотренным способом.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Можно ли выводить влажный воздух из помывочной в комнату отдыха?</h3><p>Не следует делать комнату отдыха транзитным каналом для постоянного переноса влаги. Вытяжку проектируют с удалением воздуха наружу.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Где должен находиться приток?</h3><p>Положение зависит от печи и типа вентиляции. Используйте схему изготовителя оборудования и проект конкретной бани.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Три разные задачи вентиляции",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Как учитывать выносную топку",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Парная, помывочная и комната отдыха",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что делать после парения",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Как проверить вентиляцию при заказе",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "pirog-steny-mobilnoy-bani",
      "voda-i-boyler-v-mobilnoy-bane"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/ventilyatsiya-mobilnoy-bani.webp",
    "imageAlt": "Парная с выносной топкой. Приток и вытяжку размещают по инструкции печи и проекту вентиляции.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Парная с выносной топкой. Приток и вытяжку размещают по инструкции печи и проекту вентиляции.",
    "updatedAt": "2026-11-27",
    "presentation": "anatomy"
  },
  {
    "id": "word-11",
    "slug": "kak-vybrat-pech-dlya-mobilnoy-bani",
    "coverImage": "/images/articles/2026-11-26/kak-vybrat-pech-dlya-mobilnoy-bani.webp",
    "coverAlt": "Корпус печи находится в парной; загрузка дров — через топочный канал из смежного помещения.",
    "title": "Как выбрать печь для мобильной бани: мощность, каменка и выносная топка",
    "seoTitle": "Как выбрать печь для мобильной бани: мощность и тип каменки | BANGER",
    "metaDescription": "Как подобрать печь по объёму парной, остеклению и режиму парения, чем отличаются каменки и что учитывать при выносной топке.",
    "excerpt": "Печь выбирают не по общей длине бани и не только по внешнему виду. В двух модулях одинакового размера может быть разный объём парной, высота потолка, площадь остекления и количество поверхностей, которые отбирают тепло. Поэтому сначала определяют характеристики помещения и только потом сравнивают модели оборудования.",
    "category": "Печи и пар",
    "date": "",
    "readTime": 4,
    "content": "<p>Печь выбирают не по общей длине бани и не только по внешнему виду. В двух модулях одинакового размера может быть разный объём парной, высота потолка, площадь остекления и количество поверхностей, которые отбирают тепло. Поэтому сначала определяют характеристики помещения и только потом сравнивают модели оборудования.</p>\n<h2 id=\"section-1\">Начните с объёма парной</h2>\n<p>Для предварительной оценки измеряют длину, ширину и высоту парной. Полученный объём сравнивают с диапазоном, который указан производителем печи. Но геометрический объём — не единственный параметр. Большое стекло, неутеплённые поверхности, особенности стен и интенсивность воздухообмена могут увеличивать тепловую нагрузку. Производители печей могут предлагать поправки к расчёту — используйте методику конкретной модели.</p>\n<p>Слишком слабая печь будет долго выводить помещение на рабочий режим и работать с повышенной нагрузкой. Избыточная мощность тоже не всегда полезна: воздух может стать слишком горячим раньше, чем прогреются камни и поверхности. Выбирать оборудование с большим запасом «на всякий случай» без проверки объёма и инструкции не стоит.</p>\n<h2 id=\"section-3\">Открытая и закрытая каменка</h2>\n<p>В открытой каменке камни располагаются в доступной чаше или сетке и контактируют с воздухом парной. Воду подают на нагретые камни в пределах, разрешённых производителем. Конструкция обычно удобна для визуального контроля и обслуживания после полного остывания.</p>\n<p>В закрытой каменке камни находятся во внутренней камере. В зависимости от модели вода подаётся через предусмотренное отверстие или распределительное устройство. Некоторые конструкции позволяют нагревать камни до более высокой температуры при умеренном нагреве воздуха, но само название «закрытая» не гарантирует определённый режим. Существуют и комбинированные решения.</p>\n<p>При выборе сравнивайте не только тип каменки, но и допустимую массу камней, устройство подачи воды, режим нагрева и требования к обслуживанию. Не подавайте воду в места, не предусмотренные конструкцией печи.</p>\n<h2 id=\"section-5\">Что означает выносная топка</h2>\n<p>В мобильных банях BANGER корпус печи находится в парной, а топочная дверца может выходить в помывочную или комнату отдыха — в зависимости от планировки. Это позволяет загружать дрова из соседнего помещения и не заносить их в парную. При этом расположение печи, защитных экранов и прохода дымохода должно быть предусмотрено проектом.</p>\n<p>Нельзя переносить печь или менять сторону топки после изготовления без проверки конструкции и требований производителя. Нужно учитывать расстояния до деревянной отделки, защиту прилегающих поверхностей, удобство загрузки и безопасный проход людей.</p>\n<h2 id=\"section-7\">Чугунная или стальная печь</h2>\n<p>Материал корпуса влияет на массу, скорость нагрева, теплоёмкость и конструкцию изделия, но сам по себе не определяет качество пара. Чугунные модели могут быть массивнее и дольше сохранять тепло, стальные — отличаться конструкцией и динамикой прогрева. Сравнивать следует конкретные модели: паспортную мощность, диапазон объёма парной, массу камней, размеры топочного канала, требования к дымоходу и гарантию производителя.</p>\n<p>В клиентском проекте «Скандинавия» 6 × 2,6 м использована чугунная печь «ЭТНА Стандарт 18 Панорама». Это характеристика конкретного индивидуального исполнения, а не автоматическая комплектация всех бань BANGER. В базовом предложении используется печь-каменка «Ермак» с дымоходом; точная модель и состав комплекта должны быть указаны в актуальной спецификации.</p>\n<h2 id=\"section-9\">Что проверить перед заказом</h2>\n<p>До выбора печи нужно знать фактический объём парной, площадь стеклянных поверхностей, тип и расположение топочной дверцы, допустимую массу камней, требования к основанию и защитным экранам, диаметр дымохода и требования к притоку воздуха. Первый запуск и монтаж выполняют по инструкции производителя и с соблюдением применимых требований пожарной безопасности.</p>\n<p>Если есть сомнения в подборе, передайте продавцу печи размеры и планировку парной, а не только название модели бани.</p>\n<h2 id=\"section-11\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли поставить более мощную печь, чтобы быстрее прогревалась баня?</h3><p>Не всегда. Мощность должна соответствовать расчётному объёму и требованиям производителя.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Где должна стоять печь?</h3><p>Корпус находится в парной, а топочная дверца в проектах BANGER может быть выведена в соседнее помещение.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Что лучше — открытая или закрытая каменка?</h3><p>Универсального ответа нет. Выбор зависит от модели, режима парения и предпочтений пользователя.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Входит ли конкретная модель печи в цену бани?</h3><p>Проверяйте спецификацию. Базовая комплектация и индивидуальные замены могут различаться.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Начните с объёма парной",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Открытая и закрытая каменка",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Что означает выносная топка",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Чугунная или стальная печь",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что проверить перед заказом",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "dymohod-v-derevyannoy-bane",
      "otkrytaya-ili-zakrytaya-kamenka",
      "parovaya-pushka-v-bane"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/kak-vybrat-pech-dlya-mobilnoy-bani.webp",
    "imageAlt": "Корпус печи находится в парной; загрузка дров — через топочный канал из смежного помещения.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Корпус печи находится в парной; загрузка дров — через топочный канал из смежного помещения.",
    "updatedAt": "2026-11-27",
    "presentation": "comparison"
  },
  {
    "id": "word-12",
    "slug": "dymohod-v-derevyannoy-bane",
    "coverImage": "/images/articles/2026-11-26/dymohod-v-derevyannoy-bane.webp",
    "coverAlt": "Дымоход и потолочный проход: внешний вид не подтверждает правильность скрытой разделки.",
    "title": "Дымоход в деревянной бане: проход через потолок и кровлю без опасных ошибок",
    "seoTitle": "Дымоход в деревянной бане: безопасный монтаж и обслуживание | BANGER",
    "metaDescription": "На что обратить внимание при выборе дымохода, проходе через деревянные конструкции, примыкании к кровле и регулярном осмотре печной системы.",
    "excerpt": "Дымоход — одна из самых ответственных частей дровяной бани. Он отводит продукты сгорания, работает при высокой температуре и проходит рядом с деревянными элементами. Ошибка в соединении трубы, проходе через потолок или примыкании к кровле может привести не только к задымлению, но и к перегреву конструкций.",
    "category": "Безопасность",
    "date": "",
    "readTime": 4,
    "content": "<p>Дымоход — одна из самых ответственных частей дровяной бани. Он отводит продукты сгорания, работает при высокой температуре и проходит рядом с деревянными элементами. Ошибка в соединении трубы, проходе через потолок или примыкании к кровле может привести не только к задымлению, но и к перегреву конструкций.</p>\n<p>Внешне аккуратная труба ещё не означает, что скрытые узлы выполнены безопасно. Поэтому дымоход нужно рассматривать как систему, в которой печь, соединительные элементы, проходные узлы, крепления и кровельное примыкание должны быть совместимы между собой.</p>\n<h2 id=\"section-1\">Почему нельзя выбирать элементы случайно</h2>\n<p>Печь имеет собственные требования к диаметру дымохода, высоте, конфигурации и допустимым соединениям. Производитель указывает, какие элементы подходят к модели и как их монтировать. Нельзя произвольно уменьшать диаметр, добавлять лишние повороты или использовать случайные переходники. Это может ухудшить тягу и изменить режим работы печи.</p>\n<p>Утеплённая труба типа «сэндвич» также не отменяет противопожарных требований. Её наружная поверхность может нагреваться, а деревянные элементы рядом требуют предусмотренных расстояний и правильного проходного узла. Конкретные размеры зависят от конструкции дымохода, печи, защитных элементов и действующих требований.</p>\n<h2 id=\"section-3\">Проход через потолок</h2>\n<p>Самое ответственное место — пересечение дымоходом перекрытия с горючими материалами. Здесь должен использоваться предназначенный для конкретной системы проходной узел. Он обеспечивает требуемое расстояние до древесины и исключает контакт горячих частей с отделкой, утеплителем или случайными материалами.</p>\n<p>Обычная монтажная пена, бытовой герметик, кусок минеральной ваты неизвестного назначения или декоративная накладка не заменяют сертифицированный и правильно смонтированный узел. Нельзя закрывать проход так, чтобы невозможно было проверить его состояние. Конструкция должна соответствовать документации изготовителей печи и дымохода.</p>\n<h2 id=\"section-5\">Проход через кровлю</h2>\n<p>В месте выхода трубы через кровлю важно решить две разные задачи. Первая — пожарная безопасность и соблюдение расстояний до деревянных элементов. Вторая — защита кровли от осадков. Кровельное примыкание должно не пропускать воду и учитывать температурные перемещения трубы. Герметизация от дождя не заменяет противопожарную разделку, а противопожарный узел не заменяет водонепроницаемое примыкание.</p>\n<p>Высота трубы, положение относительно кровли, крепление и конфигурация определяются проектом и документацией оборудования. Не следует использовать случайную схему из интернета как монтажный чертёж. Нормативные требования могут обновляться; при проектировании и монтаже нужно учитывать актуальную редакцию применимых документов, в том числе СП 7.13130.2013 с действующими изменениями.</p>\n<h2 id=\"section-7\">Тяга и воздух для горения</h2>\n<p>Печь нуждается в достаточном количестве воздуха. Сильная вытяжка, закрытые приточные отверстия или неправильная организация топки могут нарушить тягу. В банях BANGER корпус печи находится в парной, а топочная дверца может быть выведена в помывочную или комнату отдыха. Поэтому при проектировании учитывают не только дымоход, но и подачу воздуха в помещение, откуда загружают дрова.</p>\n<p>Если дым поступает в помещение, появляется запах гари, нестабильная тяга или сигнализирует датчик угарного газа, топку нужно прекратить, проветрить помещение и обратиться к специалисту. Не пытайтесь исправить проблему самостоятельным изменением трубы или перекрытием вентиляции.</p>\n<h2 id=\"section-9\">Осмотр и обслуживание</h2>\n<p>Печь и дымоход осматривают перед началом сезона и далее с периодичностью, установленной производителем и интенсивностью использования. Следят за целостностью соединений, креплений, следами коррозии, загрязнениями и состоянием проходных узлов. Очистку выполняют по регламенту; если нет опыта или доступа к нужным участкам, работу поручают специалисту.</p>\n<p>Потемнение дерева рядом с дымоходом, трещины, запах перегретой древесины, дым в помещении или ухудшение тяги — повод прекратить эксплуатацию до проверки. Не ждите появления открытого пламени или сильного задымления.</p>\n<h2 id=\"section-11\">Что уточнить при заказе бани</h2>\n<p>Попросите указать модель печи, состав дымохода, проходные элементы, защиту прилегающих поверхностей и порядок обслуживания. Уточните, какие работы выполняет производитель, а какие — монтажная организация на участке. Важно, чтобы ответственность за установку и проверку была определена до начала эксплуатации.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли использовать любой сэндвич-дымоход?</h3><p>Нет. Система должна быть совместима с печью и соответствовать условиям монтажа.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли уменьшить отступ от дерева, если труба утеплённая?</h3><p>Самостоятельно — нет. Требуемые расстояния определяются документацией системы и действующими противопожарными требованиями.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Кто должен проверять дымоход?</h3><p>Монтаж и проверку выполняют специалисты, знакомые с требованиями конкретной печи и дымоходной системы.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Почему важна вентиляция?</h3><p>Печь должна получать воздух для горения. Нарушение притока или сильная вытяжка могут повлиять на тягу.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Почему нельзя выбирать элементы случайно",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Проход через потолок",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Проход через кровлю",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Тяга и воздух для горения",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Осмотр и обслуживание",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Что уточнить при заказе бани",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "kak-vybrat-pech-dlya-mobilnoy-bani",
      "elektrika-v-bane"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/dymohod-v-derevyannoy-bane.webp",
    "imageAlt": "Дымоход и потолочный проход: внешний вид не подтверждает правильность скрытой разделки.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Дымоход и потолочный проход: внешний вид не подтверждает правильность скрытой разделки.",
    "updatedAt": "2026-11-27",
    "presentation": "checklist"
  },
  {
    "id": "word-13",
    "slug": "elektrika-v-bane",
    "coverImage": "/images/articles/2026-11-26/elektrika-v-bane.webp",
    "coverAlt": "Пример освещения деревянной парной; оборудование выбирают по температуре и влажности.",
    "title": "Электрика в бане: освещение, розетки и защита во влажных помещениях",
    "seoTitle": "Электрика в мобильной бане: освещение, розетки и безопасность | BANGER",
    "metaDescription": "Что учитывать при размещении светильников, розеток, бойлера и скрытой проводки в деревянной бане. Почему проект и проверка электрика обязательны.",
    "excerpt": "Электрика в бане работает в условиях, которые отличаются от обычной комнаты: высокая влажность, перепады температуры, деревянные конструкции и оборудование с заметной потребляемой мощностью. Поэтому недостаточно выбрать красивые светильники и розетки. Нужно заранее определить зоны размещения, тип оборудования, нагрузку на сеть и способы защиты.",
    "category": "Безопасность",
    "date": "",
    "readTime": 4,
    "content": "<p>Электрика в бане работает в условиях, которые отличаются от обычной комнаты: высокая влажность, перепады температуры, деревянные конструкции и оборудование с заметной потребляемой мощностью. Поэтому недостаточно выбрать красивые светильники и розетки. Нужно заранее определить зоны размещения, тип оборудования, нагрузку на сеть и способы защиты.</p>\n<h2 id=\"section-1\">Разные помещения — разные условия</h2>\n<p>В парной температура значительно меняется по высоте и возле печи. Кабель, светильник и соединительные элементы должны быть рассчитаны на условия конкретного места установки. Обычная бытовая фурнитура не обязательно подходит для горячей зоны. Важно учитывать не только влажность, но и допустимую температуру, расстояние до печи и возможность обслуживания.</p>\n<p>В помывочной оборудование может подвергаться прямому попаданию воды. Здесь учитывают расположение душа, направление брызг, высоту установки и степень защиты корпуса. В комнате отдыха условия мягче, но она остаётся частью деревянного модуля, поэтому кабельные трассы и соединения должны быть выполнены аккуратно и безопасно.</p>\n<h2 id=\"section-3\">Открытая и скрытая электрика</h2>\n<p>В стандартной комплектации BANGER предусмотрена открытая электрика. Такой вариант позволяет видеть трассу и облегчает доступ для осмотра. Скрытая разводка согласовывается отдельно, потому что её нужно предусмотреть до закрытия стен и потолка отделкой.</p>\n<p>Если электрика скрытая, особенно важно заранее определить места светильников, выключателей, розеток, бойлера, подсветки полков и других потребителей. После завершения отделки произвольное сверление и прокладка кабеля могут повредить пароизоляцию, мембраны или деревянные элементы. Все проходки через защитные слои должны быть предусмотрены и герметизированы в соответствии с узлом.</p>\n<h2 id=\"section-5\">Нагрузка и защитные устройства</h2>\n<p>До подключения составляют перечень оборудования: освещение, бойлер, насос, розетки, дополнительные приборы и другие потребители. По этому перечню квалифицированный электрик определяет нагрузку, сечение кабеля, номиналы защитных аппаратов и требования к системе питания. Нельзя выбирать автомат «с запасом» только потому, что прежний отключается. Срабатывание защиты может указывать на перегрузку, повреждение или неправильный подбор оборудования.</p>\n<p>В проекте предусматривают защиту от короткого замыкания и перегрузки, защитное заземление и дифференциальную защиту там, где она требуется применимыми правилами. Конкретные решения зависят от схемы питания, мощности оборудования и условий участка. Подключение должен выполнять квалифицированный специалист, а после монтажа необходимо провести предусмотренные проверки и измерения.</p>\n<h2 id=\"section-7\">Освещение парной и подсветка полков</h2>\n<p>Свет в парной должен быть комфортным, не слепить и не создавать опасности при высокой температуре. Светильники и элементы подсветки выбирают по температурным и влажностным условиям их расположения. Блоки питания, драйверы и соединения нельзя устанавливать в произвольной горячей зоне, если изготовитель оборудования не допускает такой монтаж.</p>\n<p>Подсветка полков — эффектная опция, но её нужно проектировать вместе с конструкцией полков и отделкой. Важно предусмотреть доступ для обслуживания, защиту кабеля от механических повреждений и возможность безопасного отключения.</p>\n<h2 id=\"section-9\">Бойлер и другие мощные приборы</h2>\n<p>Бойлер, насос и дополнительное оборудование влияют на общую нагрузку. Если они предусмотрены индивидуальной комплектацией, их мощность и способ подключения нужно согласовать до изготовления. Нельзя подключать новый прибор к существующей линии без проверки допустимой нагрузки. Особенно важно учитывать, что баня может питаться от сети участка с ограниченной доступной мощностью.</p>\n<h2 id=\"section-11\">Что проверить перед первым использованием</h2>\n<p>Попросите электрика проверить правильность подключения, защитное заземление, работу защитных устройств, состояние кабелей и соответствие оборудования условиям помещений. Обычное включение ламп не заменяет электрических измерений. Получите понятную схему расположения основных точек и инструкции на установленное оборудование.</p>\n<p>Если появляется запах перегретой изоляции, искрение, следы нагрева, потрескивание или повторное срабатывание защиты, отключите питание и не используйте систему до проверки. Не разбирайте электрооборудование под напряжением.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Можно ли установить обычную розетку в парной?</h3><p>Не следует. Оборудование подбирают по температуре, влажности и требованиям применимых правил; размещение розеток определяет проект.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Что входит в базовую электрику BANGER?</h3><p>В стандартной комплектации предусмотрена открытая электрика. Скрытая разводка и дополнительные точки согласуются отдельно.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Можно ли добавить бойлер после доставки?</h3><p>Сначала нужно проверить мощность сети, кабель, защиту и место установки. Лучше согласовать бойлер до изготовления.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Кто должен подключать баню к электросети?</h3><p>Квалифицированный электрик с проверкой защитных устройств и заземления.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Разные помещения — разные условия",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Открытая и скрытая электрика",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Нагрузка и защитные устройства",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Освещение парной и подсветка полков",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Бойлер и другие мощные приборы",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Что проверить перед первым использованием",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "voda-i-boyler-v-mobilnoy-bane",
      "kak-prinyat-mobilnuyu-banyu"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/elektrika-v-bane.webp",
    "imageAlt": "Пример освещения деревянной парной; оборудование выбирают по температуре и влажности.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Пример освещения деревянной парной; оборудование выбирают по температуре и влажности.",
    "updatedAt": "2026-11-27",
    "presentation": "checklist"
  },
  {
    "id": "word-14",
    "slug": "voda-i-boyler-v-mobilnoy-bane",
    "coverImage": "/images/articles/2026-11-26/voda-i-boyler-v-mobilnoy-bane.webp",
    "coverAlt": "Душевая зона мобильной бани; ввод воды, нагрев и слив согласовывают при заказе.",
    "title": "Вода, душ и бойлер в мобильной бане: подвод, нагрев и зимняя защита",
    "seoTitle": "Вода и бойлер в мобильной бане: душ, нагрев и слив системы | BANGER",
    "metaDescription": "Как спланировать подвод воды, выбрать бойлер, организовать душ и подготовить систему к зимнему простою.",
    "excerpt": "Душ и горячая вода делают мобильную баню удобнее для регулярного использования. Но водоснабжение — это не только бойлер и смеситель. Нужно заранее продумать источник воды, давление, нагрев, разводку, слив и возможность полностью опорожнить систему в холодный период. Если хотя бы один участок останется заполненным водой и промёрзнет, можно получить повреждение труб, арматуры или самого оборудования.",
    "category": "Инженерные системы",
    "date": "",
    "readTime": 4,
    "content": "<p>Душ и горячая вода делают мобильную баню удобнее для регулярного использования. Но водоснабжение — это не только бойлер и смеситель. Нужно заранее продумать источник воды, давление, нагрев, разводку, слив и возможность полностью опорожнить систему в холодный период. Если хотя бы один участок останется заполненным водой и промёрзнет, можно получить повреждение труб, арматуры или самого оборудования.</p>\n<h2 id=\"section-1\">Откуда поступает вода</h2>\n<p>Источник зависит от участка: это может быть существующая система дома, скважина, колодец или отдельная ёмкость. До проектирования важно знать доступное давление, качество воды, сезонность подачи и расстояние до бани. Если вода подаётся насосом, учитывают его характеристики и место установки. Если давление нестабильно, может потребоваться дополнительное оборудование, но его подбирают по параметрам конкретной системы.</p>\n<p>Не следует прокладывать трубы так, чтобы соединения оказались недоступны для осмотра. Запорные краны, фильтры, сливные точки и обслуживаемые элементы должны оставаться доступными. Трассы согласуют с расположением печи, дымохода, электрики и конструктивных элементов.</p>\n<h2 id=\"section-3\">Как выбрать бойлер</h2>\n<p>Накопительный бойлер нагревает запас воды и отдаёт её по мере использования. Объём выбирают по числу пользователей, расходу душа, температуре входящей воды и привычному сценарию посещения. Больший бак занимает больше места, добавляет вес и требует надёжного крепления. Также учитывают мощность нагревательного элемента и доступную электрическую мощность участка.</p>\n<p>Проточный водонагреватель работает иначе: он нагревает воду во время прохождения через прибор и может предъявлять более высокие требования к электросети. Нельзя выбирать оборудование только по цене или внешнему виду. Сравните паспортные параметры, требования к подключению и условия обслуживания.</p>\n<p>Бак для воды над печью и электрический бойлер — разные решения. Они не взаимозаменяемы автоматически и могут иметь разный порядок наполнения, нагрева и слива. В спецификации должно быть понятно, какое именно оборудование входит в заказ.</p>\n<h2 id=\"section-5\">Душ и мокрая зона</h2>\n<p>В помывочной важно согласовать расположение душа, смесителя, полок для принадлежностей и водосборной поверхности. Вода должна попадать на предусмотренный пол и уходить через трап или другую систему отвода. Отделка мокрой зоны, примыкания и гидроизоляция должны соответствовать выбранному решению. Нельзя допускать, чтобы вода регулярно затекала за отделку или к деревянным элементам пола.</p>\n<p>Если предусмотрен проливной пол, уточните, где находится трап, как к нему получить доступ и куда уходит сток. Слив должен быть согласован с условиями участка и местными требованиями. Самовольный вывод воды под баню может привести к переувлажнению грунта и проблемам с основанием.</p>\n<h2 id=\"section-7\">Зимняя эксплуатация: вода должна иметь возможность уйти</h2>\n<p>Если баня зимой остаётся без отопления, вода в трубах, смесителе, фильтрах, бойлере и трапе может замёрзнуть. Утепление труб лишь замедляет охлаждение и не гарантирует защиту при длительном морозе. Греющий кабель, если он предусмотрен, должен соответствовать условиям монтажа и безопасно подключаться.</p>\n<p>Порядок слива зависит от конструкции каждого прибора. Некоторые бойлеры требуют определённой последовательности отключения, охлаждения и опорожнения. Не открывайте сливные соединения под давлением и не запускайте пустой нагреватель. Перед повторным включением накопительного бойлера убедитесь, что он заполнен водой согласно инструкции.</p>\n<h2 id=\"section-9\">Что согласовать с BANGER до изготовления</h2>\n<p>Заранее определите источник воды, место ввода, расположение бойлера, его объём и мощность, точки душа, способ отвода стоков и сценарий зимнего простоя. Эти решения влияют на планировку, отделку и электрику. Чем позже они принимаются, тем больше вероятность переделок.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Какой бойлер выбрать для небольшой бани?</h3><p>Объём зависит от количества пользователей и расхода воды. Подбирать его нужно вместе с доступной электрической мощностью.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли оставить воду в трубах зимой?</h3><p>Только если система специально рассчитана на такой режим и поддерживается нужная температура. В неотапливаемой бане обычно требуется слив по инструкции.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Бак над печью заменяет бойлер?</h3><p>Это разные системы. Выбор зависит от комплектации и того, как вы планируете пользоваться горячей водой.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Кто подключает воду и слив на участке?</h3><p>Объём работ и ответственность сторон должны быть зафиксированы в договоре и спецификации.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Откуда поступает вода",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Как выбрать бойлер",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Душ и мокрая зона",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Зимняя эксплуатация: вода должна иметь возможность уйти",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что согласовать с BANGER до изготовления",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "pol-i-sliv-v-bane",
      "ventilyatsiya-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/voda-i-boyler-v-mobilnoy-bane.webp",
    "imageAlt": "Душевая зона мобильной бани; ввод воды, нагрев и слив согласовывают при заказе.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Душевая зона мобильной бани; ввод воды, нагрев и слив согласовывают при заказе.",
    "updatedAt": "2026-11-27",
    "presentation": "process"
  },
  {
    "id": "word-15",
    "slug": "otdelka-parnoy-i-polki",
    "coverImage": "/images/articles/2026-11-26/otdelka-parnoy-i-polki.webp",
    "coverAlt": "Деревянная вагонка и полки; породу древесины и размеры подбирают под проект.",
    "title": "Отделка парной и полки: осина, липа, удобство и уход",
    "seoTitle": "Отделка парной и полки: осина, липа и правильный уход | BANGER",
    "metaDescription": "Как выбрать древесину для парной и полков, чем отличаются осина и липа, что важно в обработке, крепеже, эргономике и ежедневном уходе.",
    "excerpt": "Парная — помещение, где отделка постоянно испытывает действие высокой температуры, влажности и контакта с человеком. Поэтому материал выбирают не только по цвету и рисунку. Важны гладкость поверхности, отсутствие опасных дефектов, стабильность древесины, удобство уборки и безопасность покрытия при нагреве.",
    "category": "Материалы",
    "date": "",
    "readTime": 4,
    "content": "<p>Парная — помещение, где отделка постоянно испытывает действие высокой температуры, влажности и контакта с человеком. Поэтому материал выбирают не только по цвету и рисунку. Важны гладкость поверхности, отсутствие опасных дефектов, стабильность древесины, удобство уборки и безопасность покрытия при нагреве.</p>\n<h2 id=\"section-1\">Почему для парной выбирают отдельную древесину</h2>\n<p>Для стен и потолка парной используют древесину, подходящую для переменных температур и влажности. В стандартной комплектации BANGER парная отделывается осиной класса А, а полки базового исполнения также выполняются из осины. В других помещениях применяется хвойная вагонка.</p>\n<p>Осина имеет спокойную светлую текстуру и обычно не содержит характерных для многих хвойных пород смоляных карманов. Липа ценится за мягкий рисунок и приятный оттенок. Но ни одна порода не освобождает от необходимости правильной сушки, обработки поверхности и ухода. Для полков особенно важны гладкие кромки, отсутствие заноз и надёжное крепление.</p>\n<p>В индивидуальной клиентской «Скандинавии» 6 × 2,6 м использована вагонка из липы класса АВ с естественными узорами, липовые полки и выдвижная лавочка. Это пример персональной комплектации. Он не означает, что липа класса АВ автоматически входит в базовую комплектацию всех моделей.</p>\n<h2 id=\"section-3\">Чем отличаются вагонка и полки</h2>\n<p>Вагонка образует облицовку стен и потолка. Для неё важны геометрия профиля, качество лицевой поверхности, стыки и возможность древесины работать при изменении влажности. Полки испытывают нагрузку от веса человека, поэтому к их конструкции предъявляются дополнительные требования: прочность опор, устойчивость, отсутствие острых кромок, безопасные зазоры и удобная высота.</p>\n<p>Нельзя оценивать полок только по породе доски. Важны толщина и ширина элементов, схема опирания, крепёж и качество сборки. Полок должен выдерживать предусмотренную нагрузку без заметного расшатывания. Крепёж не должен выступать в местах контакта с телом или создавать риск ожога при нагреве.</p>\n<h2 id=\"section-5\">Как выбрать планировку полков</h2>\n<p>Количество уровней, ширина и расположение полков зависят от размеров парной, положения печи, двери и проходов. Слишком узкая площадка неудобна для отдыха, а чрезмерно широкая может затруднять перемещение и уборку. Нужно заранее определить, как люди будут заходить в парную, где размещаются ковши и веники и как безопасно обходить печь.</p>\n<p>Если планируется выдвижная лавочка или переставной элемент, проверьте, где он хранится, насколько устойчив и не мешает ли проходу. Все дополнительные элементы лучше согласовать до изготовления, чтобы крепления и размеры соответствовали планировке.</p>\n<h2 id=\"section-7\">Обработка древесины: не любое покрытие подходит</h2>\n<p>Не используйте в парной обычный мебельный лак или случайный антисептик. Средство должно быть прямо разрешено изготовителем для конкретной поверхности и температурного режима. Для полков особенно важно подтверждение, что состав допускается на поверхностях, контактирующих с кожей. Соблюдайте расход, время высыхания и порядок ввода помещения в эксплуатацию.</p>\n<p>Часто лучший уход начинается не с пропитки, а с правильной просушки. После посещения уберите воду, проветрите помещение и не оставляйте мокрые полотенца на полках. Если появились стойкие пятна или запах, сначала выясните причину увлажнения.</p>\n<h2 id=\"section-9\">Как ухаживать за полками</h2>\n<p>Используйте чистую подстилку или полотенце, чтобы уменьшить прямой контакт кожи с поверхностью и облегчить уборку. После использования удаляйте капли воды и загрязнения мягким способом, подходящим для древесины. Не применяйте агрессивную бытовую химию без проверки совместимости. Периодически осматривайте крепёж, кромки и места, где может задерживаться влага.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Что лучше для парной — осина или липа?</h3><p>Обе породы применяются в парных. Выбор зависит от внешнего вида, доступности материала, качества обработки и требований к уходу.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Почему в базовой комплектации BANGER осина?</h3><p>Это утверждённое стандартное исполнение парной и полков. Другие материалы могут согласовываться индивидуально.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Можно ли покрыть полки лаком?</h3><p>Только если производитель состава прямо допускает его применение на полках в условиях парной. Обычный интерьерный лак для этого не подходит.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Что означает класс АВ?</h3><p>Это обозначение сорта внешнего вида по правилам поставщика материала; оно не заменяет оценку прочности и качества изготовления полка.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Почему для парной выбирают отдельную древесину",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Чем отличаются вагонка и полки",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Как выбрать планировку полков",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Обработка древесины: не любое покрытие подходит",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Как ухаживать за полками",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "obrabotka-drevesiny-neomid-v-bane",
      "uhod-za-mobilnoy-baney"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/otdelka-parnoy-i-polki.webp",
    "imageAlt": "Деревянная вагонка и полки; породу древесины и размеры подбирают под проект.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Деревянная вагонка и полки; породу древесины и размеры подбирают под проект.",
    "updatedAt": "2026-11-27",
    "presentation": "reference"
  },
  {
    "id": "word-16",
    "slug": "okna-i-dveri-v-bane",
    "coverImage": "/images/articles/2026-11-26/okna-i-dveri-v-bane.webp",
    "coverAlt": "Наружные окна и входная дверь — часть теплового контура бани.",
    "title": "Окна и двери в бане: остекление, ламинация и сохранение тепла",
    "seoTitle": "Окна и двери в мобильной бане: остекление, ламинация и тепло | BANGER",
    "metaDescription": "Как выбрать окна, наружную дверь и стеклянную дверь парной, что учитывать при панорамном остеклении, конденсате и индивидуальном цвете.",
    "excerpt": "Окна и двери сильно влияют на внешний вид мобильной бани. Панорамное остекление делает комнату отдыха светлее, стеклянная дверь визуально расширяет парную, а ламинация помогает связать окна с фасадом. Но кроме дизайна нужно учитывать теплоизоляцию, влажность, температурные перепады, герметичность и безопасность фурнитуры.",
    "category": "Материалы",
    "date": "",
    "readTime": 3,
    "content": "<p>Окна и двери сильно влияют на внешний вид мобильной бани. Панорамное остекление делает комнату отдыха светлее, стеклянная дверь визуально расширяет парную, а ламинация помогает связать окна с фасадом. Но кроме дизайна нужно учитывать теплоизоляцию, влажность, температурные перепады, герметичность и безопасность фурнитуры.</p>\n<h2 id=\"section-1\">Окна: размер и расположение важнее одного цвета</h2>\n<p>В стандартной комплектации BANGER предусмотрены белые окна и двери по планировке. Цветная ламинация, тонировка, панорамное остекление и нестандартные размеры согласуются отдельно. Большое окно может стать главным элементом интерьера, но увеличивает площадь остекления и влияет на тепловой баланс помещения.</p>\n<p>При выборе обращайте внимание на профиль, стеклопакет, уплотнители и качество монтажа. Даже хороший оконный блок не обеспечит комфорт, если примыкание к стене продувается или пропускает воду. Откосы и наружные отливы должны защищать узел от осадков. Для индивидуальных проектов расположение окон нужно согласовать до сборки каркаса: изменение проёма после изготовления может затронуть конструкцию.</p>\n<h2 id=\"section-3\">Панорамная дверь и приватность</h2>\n<p>Панорамная входная дверь может визуально объединить баню с участком и дать больше естественного света. При выборе учитывают не только оттенок стекла, но и то, как помещение будет выглядеть вечером при включённом освещении. Тонировка не всегда гарантирует приватность: при ярком свете внутри силуэты могут быть заметны снаружи.</p>\n<p>В клиентском проекте «Скандинавия» 6 × 2,6 м была установлена панорамная входная дверь с ламинацией и тонировкой. Это индивидуальное решение. Цвет и степень затемнения на экране или рендере могут отличаться от реального образца, поэтому перед изготовлением полезно согласовать материал и цвет по физическому образцу.</p>\n<h2 id=\"section-5\">Дверь парной — отдельный тип изделия</h2>\n<p>Дверь в парную работает при повышенной температуре и влажности. Если выбрана стеклянная модель, она должна быть предназначена для сауны или бани, иметь подходящее безопасное стекло и фурнитуру. Важны отсутствие острых кромок, надёжность петель и возможность быстро выйти из помещения. Запирание не должно мешать безопасному выходу.</p>\n<p>Наружную ПВХ-дверь, межкомнатную дверь и специализированную дверь парной нельзя считать взаимозаменяемыми. У них разные условия эксплуатации. Дверь парной выбирают вместе с планировкой, направлением открывания, расположением печи и проходом.</p>\n<h2 id=\"section-7\">Конденсат на стекле</h2>\n<p>После парения стекло может запотевать из-за контакта влажного воздуха с более холодной поверхностью. Кратковременный конденсат сам по себе не означает дефект окна. Но если вода постоянно скапливается на откосах, стекает в примыкания или остаётся на деревянных элементах, нужно проверить вентиляцию и качество монтажа.</p>\n<p>После использования удаляйте излишнюю влагу и просушивайте помещение. Не пытайтесь решить проблему конденсата только заменой стеклопакета: причина может быть в воздухообмене, температуре поверхности или негерметичном узле.</p>\n<h2 id=\"section-9\">Цвета и ламинация: что согласовать заранее</h2>\n<p>Код RAL помогает обозначить желаемый оттенок, но разные материалы могут визуально отличаться даже при одинаковом номере цвета. Профиль окна, металлический наличник, дверь и профлист имеют разные фактуры и степень блеска. Поэтому итоговый вид лучше согласовать по образцам. Если нужной ламинации нет в ассортименте поставщика, необходимо выбрать доступный вариант до производства, а не рассчитывать на точное совпадение с рендером.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Входит ли ламинация в стандартную цену?</h3><p>Нет, цветные варианты и нестандартное остекление согласуются отдельно.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли установить большое панорамное окно?</h3><p>Возможность зависит от планировки, конструкции стены, теплопотерь и доступных изделий. Решение нужно согласовать до изготовления.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Почему запотевает дверь парной?</h3><p>Это может быть нормальным кратковременным явлением после парения. Постоянная влага на откосах требует проверки вентиляции и примыканий.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Подойдёт ли обычная стеклянная дверь?</h3><p>Для парной нужна дверь, предназначенная для соответствующих температурных и влажностных условий.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Окна: размер и расположение важнее одного цвета",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Панорамная дверь и приватность",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Дверь парной — отдельный тип изделия",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Конденсат на стекле",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Цвета и ламинация: что согласовать заранее",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "fasad-mobilnoy-bani",
      "materialy-dlya-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/okna-i-dveri-v-bane.webp",
    "imageAlt": "Наружные окна и входная дверь — часть теплового контура бани.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Наружные окна и входная дверь — часть теплового контура бани.",
    "updatedAt": "2026-11-27",
    "presentation": "anatomy"
  },
  {
    "id": "word-17",
    "slug": "fasad-mobilnoy-bani",
    "coverImage": "/images/articles/2026-11-26/fasad-mobilnoy-bani.webp",
    "coverAlt": "Деревянная облицовка и графитовые элементы фасада.",
    "title": "Фасад мобильной бани: древесина, планкен, цвет и защита от погоды",
    "seoTitle": "Фасад мобильной бани: дерево, планкен и защита от погоды | BANGER",
    "metaDescription": "Чем отличаются имитация бруса, планкен и блок-хаус, как выбрать цвет, защитить торцы и примыкания и ухаживать за деревянной облицовкой.",
    "excerpt": "Фасад задаёт характер мобильной бани, но его задача не только эстетическая. Наружная древесина постоянно испытывает воздействие солнца, дождя, снега и изменения влажности. Даже качественная доска требует правильно устроенных примыканий, подходящего покрытия и регулярного осмотра. Красивый цвет не компенсирует отсутствие защиты от воды и продувания.",
    "category": "Материалы",
    "date": "",
    "readTime": 4,
    "content": "<p>Фасад задаёт характер мобильной бани, но его задача не только эстетическая. Наружная древесина постоянно испытывает воздействие солнца, дождя, снега и изменения влажности. Даже качественная доска требует правильно устроенных примыканий, подходящего покрытия и регулярного осмотра. Красивый цвет не компенсирует отсутствие защиты от воды и продувания.</p>\n<h2 id=\"section-1\">Имитация бруса, планкен и блок-хаус</h2>\n<p>В базовой комплектации каркасных моделей BANGER применяется имитация бруса. Её профиль создаёт выразительные горизонтальные линии и визуально напоминает стену из массивного бруса. При этом за облицовкой находится каркасная конструкция с утеплением и защитными слоями.</p>\n<p>Планкен имеет другой профиль и может создавать более современный фасад с выраженными теневыми линиями. Блок-хаус имитирует поверхность бревенчатой стены. Это разные виды облицовки, и у каждого свои требования к креплению, зазорам, торцам и отводу воды. Нельзя заменить один профиль другим, сохранив все детали монтажа без проверки.</p>\n<h2 id=\"section-3\">Почему важен фасадный узел</h2>\n<p>За наружной облицовкой располагаются защитные слои стены. В зависимости от принятой фасадной системы может предусматриваться вентилируемая прослойка, которая помогает удалять влагу за облицовкой. Её задача — не вентиляция парной, а работа наружной стороны ограждающей конструкции.</p>\n<p>Нужно учитывать нижний торец фасада, углы, места примыкания к кровле, наличники, окна и двери. Вода не должна задерживаться на горизонтальных полках или затекать за облицовку. Свесы крыши, отливы и корректно выполненные примыкания уменьшают воздействие осадков на наиболее уязвимые участки.</p>\n<p>Крепёж выбирают с учётом наружных условий и совместимости с древесиной. Если материал крепления подвержен коррозии или установлен неправильно, на фасаде могут появиться потёки и ослабление соединений.</p>\n<h2 id=\"section-5\">Цвет и защита древесины</h2>\n<p>Тонирующие покрытия подчёркивают природный рисунок дерева, а укрывные составы дают более равномерный цвет. Итоговый оттенок зависит от породы, подготовки доски, числа слоёв, партии материала и освещения. Один и тот же цвет на экране, на образце и на готовом фасаде может выглядеть по-разному.</p>\n<p>Для современных проектов BANGER часто рассматриваются сочетания натурального дерева и графитовых элементов. Например, фасад в тёплом оттенке дерева может сочетаться с тёмной кровлей, наличниками и наружными светильниками. Но точное сочетание лучше утверждать по образцам: окна, двери, металл и окрашенная древесина имеют разную фактуру и блеск.</p>\n<p>Покрытие должно быть предназначено для наружной эксплуатации и совместимо с основанием. Соблюдайте инструкцию по подготовке, расходу и обновлению. Не наносите фасадный состав на внутренние поверхности парной, если производитель не разрешает такое применение.</p>\n<h2 id=\"section-7\">Как ухаживать за фасадом</h2>\n<p>Осматривайте фасад после зимы и сезона дождей. Особое внимание уделяйте нижним торцам, местам рядом с отливами, наличникам, углам и участкам под свесом. Если покрытие выцвело или стало разрушаться, сначала определите причину и подготовьте поверхность по инструкции изготовителя состава. Не закрывайте свежей краской участки с постоянным увлажнением, пока не устранён источник воды.</p>\n<p>Периодичность обновления зависит от ориентации фасада, интенсивности солнца, количества осадков, типа покрытия и качества подготовки. Южная и западная стороны могут стареть быстрее из-за солнца и дождя.</p>\n<h2 id=\"section-9\">Что согласовать до изготовления</h2>\n<p>Перед заказом определите тип облицовки, цвет, фактуру, цвет кровли, наличников, окон и дверей, а также наличие наружного освещения. Если выбирается нестандартный фасад, уточните, как он влияет на конструкцию и стоимость. Зафиксируйте согласованный вариант в спецификации и, по возможности, утвердите выкраску на реальном образце.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Планкен входит в базовую комплектацию?</h3><p>Базовый вариант BANGER — имитация бруса. Планкен и другие профили обсуждаются как индивидуальное исполнение.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли сделать фасад графитовым?</h3><p>Цветное исполнение можно согласовать с учётом доступных покрытий и образцов.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Нужно ли красить фасад каждый год?</h3><p>Нет универсального интервала. Он зависит от покрытия, стороны света и состояния древесины.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Фасадный вентзазор сушит парную?</h3><p>Нет. Он относится к наружной фасадной системе и не заменяет вентиляцию внутренних помещений.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Имитация бруса, планкен и блок-хаус",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Почему важен фасадный узел",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Цвет и защита древесины",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Как ухаживать за фасадом",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что согласовать до изготовления",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "obrabotka-drevesiny-neomid-v-bane",
      "okna-i-dveri-v-bane"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/fasad-mobilnoy-bani.webp",
    "imageAlt": "Деревянная облицовка и графитовые элементы фасада.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Деревянная облицовка и графитовые элементы фасада.",
    "updatedAt": "2026-11-27",
    "presentation": "immersive"
  },
  {
    "id": "word-18",
    "slug": "dostavka-i-ustanovka-mobilnoy-bani",
    "coverImage": "/images/articles/2026-11-26/dostavka-i-ustanovka-mobilnoy-bani.webp",
    "coverAlt": "Готовая каркасная баня на участке после установки — иллюстрация результата монтажа.",
    "title": "Как доставляют и устанавливают готовую мобильную баню: что происходит в день монтажа",
    "seoTitle": "Доставка и установка мобильной бани: этапы монтажа на участке | BANGER",
    "metaDescription": "Как готовую каркасную баню перевозят на участок, что проверяют перед разгрузкой, зачем нужен подготовленный фундамент и что входит в завершение установки.",
    "excerpt": "Главное отличие мобильной бани от строительства на участке в том, что большая часть работ выполняется заранее. Заказчик согласует планировку и комплектацию, производитель изготавливает готовый модуль, а затем его перевозят на объект и устанавливают на подготовленное основание. Это не баня на колёсах и не прицеп: готовое изделие доставляется транспортом и размещается на фундаменте участка.",
    "category": "Монтаж",
    "date": "",
    "readTime": 4,
    "content": "<p>Главное отличие мобильной бани от строительства на участке в том, что большая часть работ выполняется заранее. Заказчик согласует планировку и комплектацию, производитель изготавливает готовый модуль, а затем его перевозят на объект и устанавливают на подготовленное основание. Это не баня на колёсах и не прицеп: готовое изделие доставляется транспортом и размещается на фундаменте участка.</p>\n<p>Чтобы день монтажа прошёл без неожиданностей, условия доставки нужно согласовать заранее. Важны не только габариты бани, но и маршрут, подъезд, состояние грунта, место для техники и готовность основания.</p>\n<h2 id=\"section-1\">Что проверяют до отправки</h2>\n<p>Перед доставкой уточняют фактические габариты и массу модуля, особенности маршрута и условия разгрузки. Важно знать ширину ворот, высоту проездов, радиусы поворотов, наличие низких проводов, деревьев и навесов. Если подъезд узкий или участок имеет сложный рельеф, производителю нужно сообщить об этом до отправки.</p>\n<p>Отдельно проверяют готовность фундамента. Опоры должны соответствовать согласованной схеме, а отметки и расположение — рабочему чертежу конкретной модели. Если основание готовила сторонняя организация, его желательно принять заранее, чтобы не обнаружить отклонения уже во время разгрузки.</p>\n<p>Также согласуют способ подъёма. Возможность использования крана зависит от массы модуля, вылета стрелы, грузоподъёмности техники, места установки опор и несущей способности грунта. Эти параметры оценивает специалист по подъёмным работам. Нельзя назначать место крана только по фотографии или проводить подъём рядом с линиями электропередачи без соблюдения требований безопасности.</p>\n<h2 id=\"section-3\">Как проходит разгрузка</h2>\n<p>Перед подъёмом освобождают рабочую зону и ограничивают доступ посторонних. Модуль поднимают за предусмотренные производителем точки с подходящим грузозахватным оборудованием. Способ строповки, положение строп и последовательность перемещения определяют специалисты с учётом конструкции изделия и массы.</p>\n<p>Во время подъёма люди не должны находиться под грузом или в опасной зоне. Нельзя пытаться удерживать модуль руками, проходить под стрелой или самостоятельно менять положение строп. Все команды крановщику подаёт назначенный ответственный специалист.</p>\n<p>После перемещения баню устанавливают на подготовленные опоры. Проверяют положение модуля, соответствие опорам и отсутствие заметного перекоса. Крепление к основанию выполняют в соответствии с предусмотренным решением.</p>\n<h2 id=\"section-5\">Что проверяют после установки</h2>\n<p>После размещения осматривают наружную отделку, кровлю, окна, двери и доступные элементы основания. Внутри сверяют планировку и комплектацию: расположение помещений, полков, светильников, розеток, печи и дополнительных опций. Если в заказе предусмотрены проливные полы, трап или сухой затвор, проверяют доступность узлов и согласованный порядок обслуживания.</p>\n<p>Подключение воды, канализации и электричества выполняют в объёме, указанном в договоре. Установка модуля на фундамент не означает автоматическое подключение всех коммуникаций. Если часть работ выполняет заказчик или сторонний подрядчик, это нужно согласовать до доставки.</p>\n<p>Печь и дымоход проверяют по документации изготовителей и требованиям монтажа. Электрическую часть должен проверить квалифицированный специалист. Первый запуск печи проводят по инструкции, а не сразу после разгрузки без проверки оборудования.</p>\n<h2 id=\"section-7\">Что подготовить заказчику</h2>\n<p>До приезда бригады:\n- освободите подъезд и место установки;\n- проверьте готовность фундамента по чертежу;\n- уберите предметы, мешающие работе техники;\n- согласуйте место установки крана и рабочую зону;\n- сообщите о проводах, деревьях и ограничениях по высоте;\n- подготовьте точки подключения коммуникаций, если это входит в ваш объём работ;\n- назначьте человека, который будет присутствовать на участке и принимать результат.</p>\n<h2 id=\"section-9\">Почему подготовка важна</h2>\n<p>Неподготовленный подъезд может потребовать другой техники или переноса даты. Неготовый фундамент задерживает установку. Неучтённые провода и деревья могут сделать подъём невозможным или небезопасным. Большинство таких проблем решается заранее, если производитель получает реальные фотографии и размеры участка.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Мобильная баня приезжает на прицепе?</h3><p>Нет. Это готовый каркасный модуль, который перевозят на транспортном средстве и устанавливают на подготовленное основание.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Нужен ли кран?</h3><p>Способ разгрузки зависит от габаритов, массы и условий участка. Его определяют до отправки.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Входит ли подключение воды и электричества?</h3><p>Только если это прямо указано в договоре и спецификации. Объём работ нужно согласовать заранее.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Можно ли ставить баню на неподготовленные опоры?</h3><p>Нет. Основание должно соответствовать согласованной схеме и быть принято до доставки.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Что проверяют до отправки",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Как проходит разгрузка",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Что проверяют после установки",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что подготовить заказчику",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Почему подготовка важна",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "podgotovka-ploshchadki-pod-mobilnuyu-banyu",
      "kak-prinyat-mobilnuyu-banyu"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/dostavka-i-ustanovka-mobilnoy-bani.webp",
    "imageAlt": "Готовая каркасная баня на участке после установки — иллюстрация результата монтажа.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Готовая каркасная баня на участке после установки — иллюстрация результата монтажа.",
    "updatedAt": "2026-11-27",
    "presentation": "process"
  },
  {
    "id": "word-19",
    "slug": "kak-prinyat-mobilnuyu-banyu",
    "coverImage": "/images/articles/2026-11-26/kak-prinyat-mobilnuyu-banyu.webp",
    "coverAlt": "Комната отдыха: при приёмке проверяют отделку, окна, двери и комплектность.",
    "title": "Как принять мобильную баню после доставки: подробный чек-лист покупателя",
    "seoTitle": "Приёмка мобильной бани: что проверить после доставки и установки | BANGER",
    "metaDescription": "Проверяем комплектацию, фасад, окна, двери, полы, печь, электрику и документы. Что зафиксировать в акте и какие проверки требуют специалиста.",
    "excerpt": "Приёмка готовой мобильной бани — это не формальность и не только осмотр фасада. Важно убедиться, что установленный модуль соответствует согласованной модели, планировке и комплектации, а доставка не повредила отделку и оборудование. Удобнее проводить проверку при дневном свете, имея под рукой договор, спецификацию, планировку и перечень дополнительных опций.",
    "category": "Покупка",
    "date": "",
    "readTime": 4,
    "content": "<p>Приёмка готовой мобильной бани — это не формальность и не только осмотр фасада. Важно убедиться, что установленный модуль соответствует согласованной модели, планировке и комплектации, а доставка не повредила отделку и оборудование. Удобнее проводить проверку при дневном свете, имея под рукой договор, спецификацию, планировку и перечень дополнительных опций.</p>\n<p>Главное правило: проверяйте не абстрактную «полную комплектацию», а именно то, что записано в вашем заказе. Панорамное окно, скрытая электрика, бойлер или подъёмные щиты не являются обязательными элементами каждой модели, если они не указаны в спецификации.</p>\n<h2 id=\"section-1\">Осмотр снаружи</h2>\n<p>Сначала проверьте расположение бани на участке и её соответствие согласованной ориентации. Осмотрите фасад, кровлю, углы, наличники, отливы и доступные места креплений. Обратите внимание на царапины, вмятины, повреждения облицовки и следы контакта с техникой во время перевозки.</p>\n<p>Откройте и закройте наружную дверь и окна. Они должны работать без заметного заедания. Осмотрите стекло, уплотнители и примыкания. Цвет и фактуру сравнивайте с согласованным образцом или спецификацией: фотография и рендер на экране не всегда точно передают оттенок материала.</p>\n<p>Проверьте положение модуля на основании. Он должен стоять устойчиво и соответствовать согласованной схеме опирания. Если есть сомнения в геометрии, зафиксируйте их и попросите специалиста проверить отметки и положение опор. Не пытайтесь самостоятельно поднимать баню или подкладывать случайные материалы.</p>\n<h2 id=\"section-3\">Проверка помещений и отделки</h2>\n<p>Внутри сверьте планировку: расположение парной, помывочной и комнаты отдыха, размеры и положение дверей, окон и перегородок. Сравните отделочные материалы с заказом. В базовом исполнении BANGER для парной применяется осина класса А, а для других помещений — хвойная вагонка. Индивидуальная комплектация может отличаться.</p>\n<p>Осмотрите стены, потолок, углы и места примыканий. Поверхности должны быть аккуратно обработаны, без опасных заноз и выступающих крепежей. Проверьте устойчивость полков, лавок, ступеней и ограждений. Убедитесь, что проходы не загромождены, а дверь парной открывается свободно и не блокирует выход.</p>\n<h2 id=\"section-5\">Полы, трапы и вода</h2>\n<p>Если заказан проливной пол, уточните, где находятся съёмные или подъёмные элементы, как их поднимать и как очищать пространство под настилом. Проверьте доступность трапа и возможность его обслуживания. Если предусмотрен сухой затвор, попросите показать его расположение и объяснить порядок очистки.</p>\n<p>Проверку водоотведения проводят только при готовой и подключённой системе. Вода должна уходить предусмотренным способом, не попадать на открытые деревянные элементы и не задерживаться в недоступных полостях. Если подключение на участке ещё не выполнено, это отмечают отдельно и согласуют порядок последующей проверки.</p>\n<h2 id=\"section-7\">Печь и дымоход</h2>\n<p>Сверьте название и модель печи с договором. Проверьте комплектность доступных элементов, защитных экранов и дымоходной системы. Уточните, откуда загружаются дрова: в проектах BANGER корпус печи находится в парной, а топочная дверца выводится в соседнее помещение в соответствии с планировкой.</p>\n<p>Осмотр внешнего вида не заменяет проверку монтажа дымохода и противопожарных узлов. Попросите документы и инструкцию производителя, уточните, кто отвечает за проверку и первый запуск. Не начинайте топить баню, если есть сомнения в безопасном монтаже.</p>\n<h2 id=\"section-9\">Электрика и оборудование</h2>\n<p>Сверьте расположение светильников, выключателей, розеток и дополнительных опций с заказом. Проверьте включение света и доступность элементов управления, если подключение уже выполнено. Но обычное включение лампы не заменяет проверку заземления, защитных устройств и сопротивления изоляции. Эти работы выполняет квалифицированный электрик.</p>\n<p>Если установлен бойлер, насос или другое оборудование, получите инструкции и уточните порядок заполнения, запуска и зимнего слива. Не включайте накопительный водонагреватель пустым, если инструкция требует предварительного заполнения.</p>\n<h2 id=\"section-11\">Документы и фиксация замечаний</h2>\n<p>Получите договор, спецификацию, гарантийные условия, инструкции на печь, дымоход, бойлер и другое установленное оборудование. Замечания фиксируйте в акте с фотографиями, описанием и согласованным сроком устранения. Если элемент невозможно проверить в день установки — например, водоотведение без подключения, — укажите это отдельно и согласуйте последующую проверку.</p>\n<p>Не подписывайте формулировку об отсутствии замечаний, если дефекты обнаружены. При этом не следует самостоятельно разбирать конструкцию или проводить опасные испытания: спорные технические вопросы должны проверять профильные специалисты.</p>\n<h2 id=\"section-13\">Частые вопросы</h2>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Что взять на приёмку?</h3><p>Договор, спецификацию, планировку, список дополнительных опций и телефон ответственного представителя.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Нужно ли проверять все коммуникации в день доставки?</h3><p>Проверяют то, что уже подключено и входит в объём работ. Остальное фиксируют и согласуют отдельно.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Достаточно ли включить свет и открыть дверь?</h3><p>Нет. Для электрики, печи, дымохода и водоотведения нужны профильные проверки.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Что делать, если обнаружено повреждение?</h3><p>Сфотографировать, описать в акте и согласовать порядок устранения с исполнителем.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Осмотр снаружи",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Проверка помещений и отделки",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Полы, трапы и вода",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Печь и дымоход",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Электрика и оборудование",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Документы и фиксация замечаний",
        "level": 2
      },
      {
        "id": "section-13",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "dostavka-i-ustanovka-mobilnoy-bani",
      "uhod-za-mobilnoy-baney"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/kak-prinyat-mobilnuyu-banyu.webp",
    "imageAlt": "Комната отдыха: при приёмке проверяют отделку, окна, двери и комплектность.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Комната отдыха: при приёмке проверяют отделку, окна, двери и комплектность.",
    "updatedAt": "2026-11-27",
    "presentation": "checklist"
  },
  {
    "id": "word-20",
    "slug": "uhod-za-mobilnoy-baney",
    "coverImage": "/images/articles/2026-11-26/uhod-za-mobilnoy-baney.webp",
    "coverAlt": "Поднятый настил открывает доступ к водосборной поверхности для уборки и сушки.",
    "title": "Уход за мобильной баней: просушка, древесина, фасад и оборудование",
    "seoTitle": "Уход за мобильной баней: как сохранить древесину и оборудование | BANGER",
    "metaDescription": "Практический уход после каждого посещения и по сезонам: просушка, чистка полков, фасад, слив, печь, дымоход и подготовка к зиме.",
    "excerpt": "Деревянная баня не требует сложного ухода каждый день, но нуждается в регулярной просушке и осмотре. Самая полезная привычка — не оставлять помещение влажным после отдыха. Если вода долго задерживается на полу, под полками или в углах, древесина медленнее высыхает, а риск появления запаха и биопоражения возрастает.",
    "category": "Эксплуатация",
    "date": "",
    "readTime": 4,
    "content": "<p>Деревянная баня не требует сложного ухода каждый день, но нуждается в регулярной просушке и осмотре. Самая полезная привычка — не оставлять помещение влажным после отдыха. Если вода долго задерживается на полу, под полками или в углах, древесина медленнее высыхает, а риск появления запаха и биопоражения возрастает.</p>\n<p>Уход лучше разделить на три режима: после каждого посещения, периодически в течение сезона и перед длительным зимним простоем. Такой порядок помогает вовремя заметить проблему, пока она не затронула скрытые элементы конструкции.</p>\n<h2 id=\"section-1\">Что сделать после каждого посещения</h2>\n<p>Уберите видимую воду с пола, полков и других поверхностей. Очистите доступный трап от волос, листьев и мусора. Если в бане предусмотрены подъёмные щиты проливного пола, поднимите их для уборки и просушки пространства под настилом. Мокрые полотенца, коврики и веники лучше вынести из помещения.</p>\n<p>Используйте предусмотренный режим проветривания. Не перекрывайте вентиляцию полностью и не оставляйте работающую печь без необходимого контроля. Порядок сушки зависит от конструкции и инструкции оборудования. После высыхания осмотрите углы, нижние части стен и места под полками: там влага может задерживаться дольше.</p>\n<h2 id=\"section-3\">Как ухаживать за древесиной парной</h2>\n<p>Полки и стены очищают мягким способом, подходящим для конкретной породы и покрытия. Не используйте агрессивную бытовую химию без проверки совместимости. Не наносите на горячие поверхности случайные лаки, мебельные составы или антисептики. Если требуется обработка, выбирайте только средства, которые производитель прямо разрешает для соответствующей зоны и температуры.</p>\n<p>Осматривайте поверхность на предмет заноз, трещин, ослабленного крепежа и стойких пятен. Если пятна появляются снова, сначала выясните причину: возможно, поверхность постоянно намокает или недостаточно просыхает. Повторное нанесение пропитки не устранит протечку или плохой воздухообмен.</p>\n<h2 id=\"section-5\">Фасад и наружные элементы</h2>\n<p>Снаружи следите за состоянием покрытия, торцов досок, наличников, отливов и мест, где может задерживаться вода. После зимы и сезона дождей осмотрите нижнюю часть фасада, углы и участки под свесами крыши. Если покрытие выцвело или стало разрушаться, подготовьте поверхность и обновите его по инструкции производителя состава.</p>\n<p>Не закрывайте новым покрытием древесину, которая остаётся мокрой. Сначала нужно определить источник влаги и обеспечить высыхание. Периодичность обновления зависит от типа покрытия, ориентации фасада, солнца, осадков и качества подготовки.</p>\n<h2 id=\"section-7\">Печь, камни и дымоход</h2>\n<p>Печь обслуживают только после полного остывания и по инструкции изготовителя. Периодически осматривают корпус, дверцу, уплотнения и защитные элементы. Камни проверяют на трещины и разрушение, удаляют раскрошившиеся фрагменты и заменяют загрузку по рекомендациям производителя печи.</p>\n<p>Дымоход требует регулярного осмотра и очистки с учётом интенсивности топки и требований изготовителя. Не допускайте накопления отложений. Если нет опыта или доступа к нужным участкам, поручите обслуживание специалисту. Потемнение дерева рядом с трубой, запах перегрева, дым в помещении или ухудшение тяги — повод прекратить топку до проверки.</p>\n<h2 id=\"section-9\">Вода и зимний простой</h2>\n<p>Если баня зимой остаётся без отопления, систему водоснабжения нужно подготовить к морозу. Вода может оставаться в трубах, бойлере, фильтрах, смесителе, насосе и сливных элементах. Порядок опорожнения зависит от конструкции каждого прибора. Следуйте его инструкции и не включайте пустой нагреватель.</p>\n<p>Утеплённая труба не гарантирует защиту от промерзания при длительном морозе. Если используется греющий кабель, он должен быть предназначен для соответствующих условий и безопасно подключён. Перед повторным запуском системы проверьте соединения на протечки.</p>\n<h2 id=\"section-11\">Сезонный чек-лист</h2>\n<p>Весной и осенью осматривайте кровлю, фасад, окна, двери, уплотнители, доступные элементы основания, слив и вентиляционные отверстия. Проверяйте, не появились ли следы протечки, плесени, коррозии или механических повреждений. Перед зимним простоем опорожните водяные линии, уберите текстиль и принадлежности, очистите трап и оставьте баню в режиме, предусмотренном производителем.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Нужно ли поднимать щиты проливного пола?</h3><p>Если они предусмотрены конструкцией, это облегчает уборку и просушку нижней поверхности.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли мыть полки обычным средством для кухни?</h3><p>Только если оно подходит для конкретной древесины и не оставляет нежелательных остатков. Лучше использовать рекомендованные средства для бань и саун.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Как часто обновлять фасадное покрытие?</h3><p>Интервал зависит от состава и воздействия погоды. Ориентируйтесь на инструкцию и фактическое состояние покрытия.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Что делать при запахе гари или дыме?</h3><p>Прекратить эксплуатацию, проветрить помещение и вызвать специалиста для проверки печи и дымохода.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Что сделать после каждого посещения",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Как ухаживать за древесиной парной",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Фасад и наружные элементы",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Печь, камни и дымоход",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Вода и зимний простой",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Сезонный чек-лист",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "otdelka-parnoy-i-polki",
      "prolivnoy-pol-v-bane"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "image": "/images/articles/2026-11-26/uhod-za-mobilnoy-baney.webp",
    "imageAlt": "Поднятый настил открывает доступ к водосборной поверхности для уборки и сушки.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "3D-визуализация. Поднятый настил открывает доступ к водосборной поверхности для уборки и сушки.",
    "updatedAt": "2026-11-27",
    "presentation": "reference"
  },
  {
    "id": "editorial-20261116-01",
    "slug": "pochemu-karkasnaya-banya",
    "title": "Как проходит заказ мобильной бани BANGER: от выбора до разгрузки",
    "seoTitle": "Как проходит заказ бани BANGER: от выбора до разгрузки",
    "metaDescription": "Шесть этапов заказа мобильной бани BANGER: выбор модели и комплектации, оформление, оплата, производство, поставка и разгрузка.",
    "excerpt": "Заказ мобильной бани BANGER проходит шесть этапов: выбор модели и комплектации, оформление заказа, оплата, производство, поставка готовой бани и разгрузка на участке заказчика.",
    "category": "Производство BANGER",
    "date": "2026-11-16",
    "readTime": 1,
    "coverImage": "/images/articles/2026-11-26/pochemu-karkasnaya-banya-production.webp",
    "coverAlt": "Каркас мобильной бани на этапе сборки в производственном помещении — 3D-визуализация",
    "image": "/images/articles/2026-11-26/pochemu-karkasnaya-banya-production.webp",
    "imageAlt": "Каркас мобильной бани на этапе сборки в производственном помещении — 3D-визуализация",
    "imageCaption": "Нейтральная 3D-визуализация условного этапа каркасного производства BANGER; не технический чертёж и не фотография конкретного заказа.",
    "imageWidth": 1672,
    "imageHeight": 941,
    "content": "<p>Заказ мобильной бани BANGER проходит шесть этапов: выбор модели и комплектации, оформление заказа, оплата, производство, поставка готовой бани и разгрузка на участке заказчика.</p>\n<p>Ниже приведён порядок работы с клиентом. Технические процессы производства здесь не описываются.</p>\n<h2 id=\"section-1\">1. Выбор модели и комплектации</h2>\n<p>На первом этапе заказчик выбирает модель и комплектацию мобильной бани.</p>\n<h2 id=\"section-3\">2. Оформление заказа</h2>\n<p>После выбора модели и комплектации оформляется заказ.</p>\n<h2 id=\"section-5\">3. Оплата</h2>\n<p>Следующий этап — оплата заказа.</p>\n<h2 id=\"section-7\">4. Производство</h2>\n<p>После оплаты заказ переходит к этапу производства. В статье описана последовательность работы с клиентом, а не технические операции в цехе.</p>\n<h2 id=\"section-9\">5. Поставка готовой бани</h2>\n<p>После производства заказчику поставляют готовую баню.</p>\n<h2 id=\"section-11\">6. Разгрузка на участке заказчика</h2>\n<p>Завершающий этап — разгрузка готовой бани на участке заказчика.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">С чего начинается заказ?</h3><p>С выбора модели мобильной бани и комплектации.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Что следует после оформления заказа?</h3><p>После оформления заказа выполняется оплата, затем начинается производство.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Какие последние этапы процесса?</h3><p>Поставка готовой бани и её разгрузка на участке заказчика.</p></section>",
    "toc": [{"id":"section-1","title":"1. Выбор модели и комплектации","level":2},{"id":"section-3","title":"2. Оформление заказа","level":2},{"id":"section-5","title":"3. Оплата","level":2},{"id":"section-7","title":"4. Производство","level":2},{"id":"section-9","title":"5. Поставка готовой бани","level":2},{"id":"section-11","title":"6. Разгрузка на участке заказчика","level":2},{"id":"subsection-1","title":"Частые вопросы","level":3}],
    "relatedSlugs": [
      "karkas-ili-brus-dlya-bani",
      "materialy-dlya-mobilnoy-bani",
      "dostavka-i-ustanovka-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "process"
  },
  {
    "id": "editorial-20261116-02",
    "slug": "uteplenie-isover-ursa-bani",
    "title": "Почему в каркасной бане BANGER используется минеральная вата ISOVER или URSA",
    "seoTitle": "Утеплитель для каркасной бани: почему BANGER использует ISOVER или URSA",
    "metaDescription": "Чем важны свойства минеральной ваты, плотность укладки, защита от влаги и соответствие конкретной серии назначению. Что означает стандарт 100 мм в BANGER.",
    "excerpt": "В каркасной бане утеплитель находится внутри стен, пола и потолка. После завершения отделки его уже не видно, но именно от правильного выбора и монтажа теплоизоляции во многом зависит комфорт. Важно не просто назвать известный бренд, а подобрать конкретное изделие по назначению и правильно встроить его в конструкцию.",
    "category": "О технологии BANGER",
    "date": "2026-11-16",
    "readTime": 4,
    "coverImage": "/images/articles/2026-11-26/uteplenie-isover-ursa-bani.webp",
    "coverAlt": "Минеральная вата между стойками каркаса; базовая толщина в BANGER — 100 мм.",
    "image": "/images/articles/2026-11-26/uteplenie-isover-ursa-bani.webp",
    "imageAlt": "Минеральная вата между стойками каркаса; базовая толщина в BANGER — 100 мм.",
    "imageCaption": "3D-визуализация. Минеральная вата между стойками каркаса; базовая толщина в BANGER — 100 мм.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "content": "<p>В каркасной бане утеплитель находится внутри стен, пола и потолка. После завершения отделки его уже не видно, но именно от правильного выбора и монтажа теплоизоляции во многом зависит комфорт. Важно не просто назвать известный бренд, а подобрать конкретное изделие по назначению и правильно встроить его в конструкцию.</p>\n<p>В стандартной комплектации BANGER для стен, пола и потолка применяется минеральная вата ISOVER или URSA толщиной 100 мм. Конкретную серию материала нужно сверять с рабочей спецификацией: у одного производителя могут быть изделия с разными характеристиками и областью применения.</p>\n<h2 id=\"section-1\">Как работает минеральная вата</h2>\n<p>Волокнистая структура материала удерживает воздух в многочисленных мелких промежутках и замедляет передачу тепла. Но результат зависит от того, насколько корректно материал установлен. Если утеплитель не подходит по ширине ячейки, провисает, сильно сжат или оставляет щели, в конструкции появляются участки с повышенными теплопотерями.</p>\n<p>Минеральную вату подбирают для конкретного типа конструкции и условий эксплуатации. Нельзя считать, что все изделия одной марки одинаковы: отличаются теплопроводность, плотность, упругость, пожарно-технические характеристики и рекомендации по монтажу. Поэтому при сравнении важно смотреть технический лист конкретной серии, а не только название производителя.</p>\n<h2 id=\"section-3\">Почему важна правильная укладка</h2>\n<p>Утеплитель должен заполнять предусмотренное пространство без разрывов. Вокруг стоек, в углах и у проёмов не должно оставаться случайных пустот. При этом чрезмерное сжатие тоже нежелательно: материал должен сохранять структуру и соответствовать проектной толщине.</p>\n<p>Особое внимание уделяют участкам пола и потолка. В полу важно защитить конструкцию от продувания снизу и не допустить попадания воды из мокрой зоны в утеплитель. В потолке нужно обеспечить непрерывность теплоизоляционного слоя и аккуратное выполнение примыканий. Любая проходка кабеля или трубы должна быть предусмотрена заранее.</p>\n<h2 id=\"section-5\">Пароизоляция и ветровлагозащита</h2>\n<p>Минеральная вата не заменяет пароизоляцию, гидроизоляцию или ветровлагозащиту. В парной BANGER применяется фольгированная бумага, стыки и нахлёсты которой проклеиваются алюминиевым скотчем. Снаружи утеплитель защищается ветровлагозащитным слоем, предусмотренным конструкцией.</p>\n<p>Эти материалы выполняют разные задачи. Парозащита ограничивает поступление влажного воздуха из помещения в стену. Наружный защитный слой снижает продувание и помогает защитить утеплитель от случайной влаги. В мокрых зонах отдельно предусматривается система водоотведения и гидроизоляция — минеральная вата не должна принимать на себя роль водосборного слоя.</p>\n<h2 id=\"section-7\">Что означает толщина 100 мм</h2>\n<p>Толщина 100 мм — стандартное исполнение BANGER для стен, пола и потолка. Но одна цифра не позволяет гарантировать одинаковый результат для любого региона и режима использования. На тепловой баланс влияют площадь остекления, высота потолка, герметичность окон и дверей, мощность печи, вентиляция и температура наружного воздуха.</p>\n<p>Если баню планируют часто использовать в сильные морозы, эти условия следует сообщить до изготовления. Производитель сможет обсудить конструкцию и оборудование применительно к заказу. Нельзя просто добавить утеплитель в одну стену и считать, что зимний комфорт гарантирован.</p>\n<h2 id=\"section-9\">Что спросить у производителя</h2>\n<p>Попросите указать марку и серию утеплителя, толщину в стенах, полу и потолке, способ защиты от влаги и ветра, а также состав отделочных слоёв. Уточните, как обрабатываются примыкания и проходки. Если в заказе есть панорамное остекление, бойлер или нестандартная планировка, убедитесь, что это учтено при оценке теплопотерь и инженерных систем.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Почему в BANGER указаны ISOVER или URSA?</h3><p>Это материалы, предусмотренные стандартной комплектацией. Конкретная серия указывается в спецификации.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Минеральная вата боится воды?</h3><p>Увлажнение может ухудшить работу конструкции. Поэтому нужны правильно устроенные парозащитные и наружные защитные слои, а мокрые зоны должны иметь отдельную гидроизоляцию.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">100 мм достаточно для зимней бани?</h3><p>Это стандартное решение BANGER, но итоговый комфорт зависит от всего проекта и условий использования.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Можно ли заменить утеплитель другим брендом?</h3><p>Только после проверки характеристик конкретного изделия и совместимости с конструкцией.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Как работает минеральная вата",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Почему важна правильная укладка",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Пароизоляция и ветровлагозащита",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что означает толщина 100 мм",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что спросить у производителя",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "uteplenie-mobilnoy-bani-dlya-zimy",
      "pirog-steny-mobilnoy-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "anatomy"
  },
  {
    "id": "editorial-20261116-03",
    "slug": "pochemu-ne-ispolzuem-epps-v-polu",
    "title": "Почему BANGER не использует ЭППС в стандартном деревянном полу",
    "seoTitle": "ЭППС в деревянном полу бани: почему BANGER выбирает минеральную вату",
    "metaDescription": "Разбираем свойства экструдированного пенополистирола и минеральной ваты в деревянном перекрытии. Почему решение зависит от всей конструкции, а не от одного материала.",
    "excerpt": "ЭППС — экструдированный пенополистирол. Это жёсткий теплоизоляционный материал с низким водопоглощением и высокой прочностью на сжатие. Его применяют в ряде конструкций, например в специально рассчитанных полах и основаниях. Но материал нельзя оценивать отдельно от того узла, в который его устанавливают.",
    "category": "О технологии BANGER",
    "date": "2026-11-16",
    "readTime": 3,
    "coverImage": "/images/articles/2026-11-26/pochemu-ne-ispolzuem-epps-v-polu.webp",
    "coverAlt": "Волокнистый утеплитель в деревянном каркасе. Выбор теплоизоляции зависит от всей конструкции пола.",
    "image": "/images/articles/2026-11-26/pochemu-ne-ispolzuem-epps-v-polu.webp",
    "imageAlt": "Волокнистый утеплитель в деревянном каркасе. Выбор теплоизоляции зависит от всей конструкции пола.",
    "imageCaption": "3D-визуализация. Волокнистый утеплитель в деревянном каркасе. Выбор теплоизоляции зависит от всей конструкции пола.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "content": "<p>ЭППС — экструдированный пенополистирол. Это жёсткий теплоизоляционный материал с низким водопоглощением и высокой прочностью на сжатие. Его применяют в ряде конструкций, например в специально рассчитанных полах и основаниях. Но материал нельзя оценивать отдельно от того узла, в который его устанавливают.</p>\n<p>В стандартном деревянном полу BANGER используется минеральная вата ISOVER или URSA толщиной 100 мм. Такой выбор связан с принятой каркасной конструкцией и способом заполнения пространства между деревянными элементами. Это не означает, что ЭППС запрещён для любых банных конструкций. Важно понять, почему в одном узле подходит один материал, а в другом — другой.</p>\n<h2 id=\"section-1\">Чем отличается деревянный пол мобильной бани</h2>\n<p>В каркасном перекрытии утеплитель размещается между деревянными лагами. В конструкции есть древесина, защитные слои, нижняя обшивка и, в мокрых зонах, отдельная система водоотведения. Для такого пола важны не только теплоизоляционные характеристики, но и возможность контролировать влажность деревянных элементов.</p>\n<p>Минеральная вата заполняет пространство между лагами и подходит для ненагружаемых полостей при условии правильного монтажа. Она должна быть защищена от продувания и увлажнения. Со стороны помещения предусматриваются необходимые парозащитные и гидроизоляционные решения в зависимости от зоны. В парной и помывочной вода должна уходить по предусмотренной водосборной поверхности, а не попадать в утеплитель.</p>\n<h2 id=\"section-3\">Что важно учитывать при применении ЭППС</h2>\n<p>ЭППС имеет низкую паропроницаемость и работает иначе, чем волокнистая изоляция. В некоторых конструкциях это полезно, но в деревянном перекрытии нужно заранее понимать, как будут высыхать лаги и соседние материалы, если влага всё же попадёт внутрь. Жёсткие плиты также требуют точной подгонки и решения стыков. Незаполненные щели могут стать местами продувания.</p>\n<p>Дополнительно проверяют температурные ограничения, пожарно-технические характеристики и требования производителя к защите материала. Нельзя использовать один показатель из паспорта отдельной марки как характеристику всех видов ЭППС. Разные изделия и области применения могут отличаться.</p>\n<h2 id=\"section-5\">Почему BANGER придерживается выбранной системы</h2>\n<p>В стандартной конструкции BANGER используется минеральная вата ISOVER или URSA толщиной 100 мм в стенах, полу и потолке. Это единый подход к заполнению каркасных полостей. Он требует аккуратной установки, защиты от продувания и влаги, герметичных примыканий и правильной организации мокрых зон.</p>\n<p>Выбор минеральной ваты не означает, что она сама по себе решает все вопросы влажности. Если в полу нет корректной гидроизоляции, трапа и отвода воды, никакой утеплитель не исправит конструктивную ошибку. И наоборот, правильно рассчитанный узел с ЭППС может применяться в тех местах, где это допускает проект и документация материала.</p>\n<h2 id=\"section-7\">Почему нельзя говорить, что ЭППС «всегда плохой»</h2>\n<p>ЭППС используется в разных строительных системах и может быть уместен при проектном обосновании. Некорректно утверждать, что он совершенно непригоден для любой бани. Вопрос в том, подходит ли он конкретному деревянному перекрытию, как защищены горючие материалы, как решены стыки и где будет отводиться влага.</p>\n<p>Для покупателя практический вывод простой: сравнивать нужно не названия утеплителей, а полную конструкцию пола. Попросите показать разрез, указать слои, способ гидроизоляции, защиту снизу, трап и путь отвода воды.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">ЭППС совсем нельзя использовать в бане?</h3><p>Нет. Возможность применения зависит от конструкции, назначения слоя и требований производителя материала.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Почему в стандартном полу BANGER минеральная вата?</h3><p>Она предусмотрена в принятой деревянной каркасной конструкции для заполнения полостей.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Минеральная вата не намокает?</h3><p>Она может увлажняться, поэтому необходимы корректные защитные слои и водоотведение в мокрых зонах.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Что важнее — утеплитель или гидроизоляция?</h3><p>Они выполняют разные функции. В мокрой зоне сначала нужно обеспечить правильный сбор и отвод воды, а утеплитель защитить от увлажнения.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Чем отличается деревянный пол мобильной бани",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Что важно учитывать при применении ЭППС",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Почему BANGER придерживается выбранной системы",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Почему нельзя говорить, что ЭППС «всегда плохой»",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "uteplenie-mobilnoy-bani-dlya-zimy",
      "pol-i-sliv-v-bane"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "comparison"
  },
  {
    "id": "editorial-20261116-04",
    "slug": "prolivnoy-pol-v-bane",
    "title": "Проливной пол в бане: подъёмные щиты из лиственницы и система водоотведения",
    "seoTitle": "Проливной пол в бане: щиты из лиственницы, трап и сухой затвор | BANGER",
    "metaDescription": "Как устроен проливной настил, зачем поднимать деревянные щиты, что находится под ними и как обслуживать водоотведение после банных процедур.",
    "excerpt": "Проливной пол — это не просто доски с промежутками. Его задача — дать воде пройти через настил и направить её на специально подготовленную водосборную поверхность, откуда она уходит через трап в систему отвода стоков. Деревянная поверхность остаётся удобной для ходьбы, а гидроизоляция и слив защищают конструкцию от постоянного увлажнения.",
    "category": "О технологии BANGER",
    "date": "2026-11-16",
    "readTime": 4,
    "coverImage": "/images/articles/2026-11-26/prolivnoy-pol-v-bane.webp",
    "coverAlt": "Подъёмные деревянные щиты над водосборной поверхностью с трапом. Тип затвора определяет проект.",
    "image": "/images/articles/2026-11-26/prolivnoy-pol-v-bane.webp",
    "imageAlt": "Подъёмные деревянные щиты над водосборной поверхностью с трапом. Тип затвора определяет проект.",
    "imageCaption": "3D-визуализация. Подъёмные деревянные щиты над водосборной поверхностью с трапом. Тип затвора определяет проект.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "content": "<p>Проливной пол — это не просто доски с промежутками. Его задача — дать воде пройти через настил и направить её на специально подготовленную водосборную поверхность, откуда она уходит через трап в систему отвода стоков. Деревянная поверхность остаётся удобной для ходьбы, а гидроизоляция и слив защищают конструкцию от постоянного увлажнения.</p>\n<p>Такое исполнение нужно проектировать заранее. Если вода попадает на лаги, утеплитель или нижнюю обшивку, а не в предусмотренный водосборный слой, это уже не корректно устроенная система проливного пола.</p>\n<h2 id=\"section-1\">Верхний настил: почему используют съёмные щиты</h2>\n<p>Верхняя часть пола может быть выполнена в виде отдельных съёмных или подъёмных деревянных щитов. Между элементами предусмотрены промежутки, через которые вода проходит вниз. Щиты должны быть устойчивыми, иметь безопасные кромки и сниматься без чрезмерных усилий. Их конструкция зависит от планировки и доступной высоты пола.</p>\n<p>В клиентской бане BANGER «Скандинавия» 6 × 2,6 м использованы подъёмные щиты из лиственницы. Это индивидуальное исполнение конкретного заказа. Такой настил удобен тем, что после использования его можно поднять, убрать загрязнения и просушить поверхность под ним. Лиственница имеет выразительную текстуру и применяется в наружных и влажных условиях, но сама по себе не является водонепроницаемой. Дерево всё равно нуждается в уходе и просушке.</p>\n<h2 id=\"section-3\">Что находится под щитами</h2>\n<p>Под деревянным настилом располагается водосборная поверхность с гидроизоляцией и предусмотренным уклоном к трапу. Гидроизоляционный слой должен быть совместим с выбранной системой, а примыкания к стенам и сливному узлу — герметичными. Вода направляется к водоприёмнику и далее уходит по трубопроводу в согласованную систему участка.</p>\n<p>Трап должен оставаться доступным для очистки. В нём могут скапливаться волосы, листья, песок и другие загрязнения. Если узел полностью закрыт несъёмной отделкой, обслуживание становится сложнее. Поэтому доступ к сливу нужно предусмотреть в конструкции.</p>\n<p>В клиентском проекте «Скандинавия» 6 × 2,6 м дополнительно предусмотрено организованное водоотведение с сухим затвором. Он препятствует поступлению запаха из канализации при отсутствии воды в обычном гидрозатворе. Устройство и обслуживание сухого затвора зависят от конкретной модели изделия.</p>\n<h2 id=\"section-5\">Чем подъёмный настил удобен в эксплуатации</h2>\n<p>После парения можно поднять щиты, удалить загрязнения, промыть доступную водосборную поверхность и дать древесине просохнуть. Это облегчает уборку и позволяет заметить, если вода задерживается в углах или возле трапа. При регулярном уходе легче поддерживать чистоту и контролировать состояние пола.</p>\n<p>При этом подъёмные щиты не отменяют необходимости просушки помещения. После использования нужно удалить видимую воду, очистить трап и использовать предусмотренную вентиляцию. Деревянные элементы нельзя оставлять постоянно мокрыми.</p>\n<h2 id=\"section-7\">Зимняя эксплуатация</h2>\n<p>Если баня зимой не отапливается, вода в трубах и сливной системе может замёрзнуть. Подъём настила не защищает трубопровод от промерзания. Перед длительным простоем выполняют слив системы по инструкции и проверяют, не осталось ли воды в доступных участках. Порядок зависит от конфигурации водоотведения и установленного оборудования.</p>\n<h2 id=\"section-9\">Что согласовать при заказе</h2>\n<p>Проливной пол — отдельное исполнение, поэтому в спецификации нужно зафиксировать:\n- помещения, где он предусмотрен;\n- материал и конструкцию настила;\n- возможность подъёма или снятия щитов;\n- состав и устройство гидроизоляции;\n- расположение трапа;\n- тип затвора;\n- направление и точку отвода стоков;\n- порядок обслуживания зимой.</p>\n<p>Не следует считать подъёмные щиты из лиственницы и сухой затвор обязательной частью стандартной комплектации всех бань BANGER. Эти элементы указываются для конкретного проекта.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Чем проливной пол отличается от обычного деревянного?</h3><p>Вода проходит через настил на отдельную водосборную поверхность и уходит через трап, а не попадает на деревянные лаги.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Зачем нужны подъёмные щиты?</h3><p>Они облегчают уборку и просушку поверхности под настилом.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Лиственница не боится воды?</h3><p>Она подходит для ряда влажных условий, но не является водонепроницаемой. Её нужно очищать и просушивать.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Сухой затвор обязателен?</h3><p>Нет. Его применение зависит от схемы водоотведения и выбранного оборудования.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Верхний настил: почему используют съёмные щиты",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Что находится под щитами",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Чем подъёмный настил удобен в эксплуатации",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Зимняя эксплуатация",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Что согласовать при заказе",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "pol-i-sliv-v-bane",
      "uhod-za-mobilnoy-baney"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "anatomy"
  },
  {
    "id": "editorial-20261116-05",
    "slug": "otkrytaya-ili-zakrytaya-kamenka",
    "title": "Открытая или закрытая каменка: в чём разница и что выбрать для бани",
    "seoTitle": "Открытая или закрытая каменка: отличия и выбор печи | BANGER",
    "metaDescription": "Сравниваем устройство открытой и закрытой каменки, подачу воды, нагрев камней, обслуживание и подбор печи под объём парной.",
    "excerpt": "Открытая и закрытая каменка отличаются не внешним видом печи, а тем, как расположены камни и каким образом они взаимодействуют с воздухом парной. От этого зависят особенности нагрева, подача воды, обслуживание и ощущения во время парения. Но нельзя утверждать, что один тип каменки всегда лучше другого: результат определяется конструкцией конкретной печи и режимом её эксплуатации.",
    "category": "Печи и пар",
    "date": "2026-11-16",
    "readTime": 4,
    "coverImage": "/images/articles/2026-11-26/otkrytaya-ili-zakrytaya-kamenka.webp",
    "coverAlt": "Сравнение верхних частей открытой и закрытой каменок; устройство конкретной печи уточняют по паспорту.",
    "image": "/images/articles/2026-11-26/otkrytaya-ili-zakrytaya-kamenka.webp",
    "imageAlt": "Сравнение верхних частей открытой и закрытой каменок; устройство конкретной печи уточняют по паспорту.",
    "imageCaption": "3D-визуализация. Сравнение верхних частей открытой и закрытой каменок; устройство конкретной печи уточняют по паспорту.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "content": "<p>Открытая и закрытая каменка отличаются не внешним видом печи, а тем, как расположены камни и каким образом они взаимодействуют с воздухом парной. От этого зависят особенности нагрева, подача воды, обслуживание и ощущения во время парения. Но нельзя утверждать, что один тип каменки всегда лучше другого: результат определяется конструкцией конкретной печи и режимом её эксплуатации.</p>\n<h2 id=\"section-1\">Как устроена открытая каменка</h2>\n<p>В открытой каменке камни располагаются в доступной чаше, корзине или сетке. Они контактируют с воздухом парной и отдают ему тепло. Воду подают непосредственно на нагретые камни в пределах, разрешённых производителем. Количество воды и интервалы между подачами влияют на результат: чрезмерная порция может резко увеличить влажность и охладить поверхность камней.</p>\n<p>Открытая конструкция обычно удобна для визуального контроля и обслуживания. После полного остывания можно осмотреть загрузку, удалить раскрошившиеся фрагменты и проверить, не забились ли промежутки между камнями. Однако доступность камней не означает, что к ним можно прикасаться во время работы: они способны сохранять очень высокую температуру.</p>\n<h2 id=\"section-3\">Как устроена закрытая каменка</h2>\n<p>В закрытой каменке камни находятся во внутренней камере, отделённой от воздуха парной корпусом или специальной конструкцией. Вода подаётся через предусмотренное отверстие, дверцу или распределитель. В некоторых моделях закрытая камера позволяет нагревать камни до более высокой температуры, при этом воздух в помещении может оставаться относительно умеренным.</p>\n<p>Но слово «закрытая» само по себе не гарантирует определённый режим или качество пара. Конструкции отличаются: у одних печей есть отдельный канал подачи воды, у других — комбинированная система с открытой и закрытой зонами. Поэтому сравнивать нужно не названия, а паспортные характеристики и рекомендации производителя.</p>\n<h2 id=\"section-5\">Как каменка влияет на парение</h2>\n<p>При подаче воды часть тепла камней расходуется на нагрев и испарение. Если камни достаточно прогреты и конструкция рассчитана на выбранный объём воды, парообразование происходит в предусмотренном режиме. Если камни холодные или вода подаётся слишком быстро, результат может быть менее комфортным.</p>\n<p>Ощущения зависят не только от типа каменки. Важны температура воздуха, влажность, масса и расположение камней, вентиляция, объём парной и привычки человека. Поэтому по одной фотографии печи невозможно определить, насколько комфортным будет парение.</p>\n<h2 id=\"section-7\">Что учитывать при выборе печи</h2>\n<p>Сначала определяют объём парной и сопоставляют его с диапазоном, указанным изготовителем печи. Затем учитывают площадь остекления, утепление, высоту потолка, желаемый режим парения, допустимую массу камней и требования к дымоходу. Важны также удобство загрузки дров и расположение топочной дверцы.</p>\n<p>В проектах BANGER корпус дровяной печи находится в парной, а топочная дверца выводится в соседнее помещение — помывочную или комнату отдыха — в зависимости от планировки. Это позволяет обслуживать печь, не занося дрова в парную. Но положение корпуса, защитных экранов и дымохода должно быть предусмотрено проектом.</p>\n<h2 id=\"section-9\">Обслуживание каменки</h2>\n<p>Камни осматривают только после полного остывания печи. Удаляют разрушившиеся фрагменты и пыль, проверяют состояние камеры и укладывают загрузку в соответствии с инструкцией. Не превышайте допустимую массу и не перекрывайте воздушные каналы, если производитель требует их свободного прохождения.</p>\n<p>Воду подают только в те места и в том количестве, которые разрешены паспортом печи. Не используйте ароматические смеси, масла и другие добавки, если изготовитель прямо не допускает их применение.</p>\n<h2 id=\"section-11\">Какую каменку выбрать</h2>\n<p>Если важны простота осмотра и привычная подача воды на доступные камни, может подойти открытая конструкция. Если хочется другого режима нагрева и управляемой подачи воды в отдельную камеру, стоит рассмотреть закрытую. Для комбинированных моделей сравните, как работают обе зоны и какие ограничения указаны в инструкции.</p>\n<p>Главный критерий — не модное название, а соответствие печи объёму парной, безопасный монтаж и понятное обслуживание. При заказе бани согласуйте модель печи до изготовления, чтобы правильно расположить топочную дверцу, защиту и дымоход.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Закрытая каменка всегда даёт более лёгкий пар?</h3><p>Нет. Это зависит от конструкции, температуры камней, количества воды и режима эксплуатации.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли лить воду на любую часть печи?</h3><p>Нет. Подача воды допускается только в зоны, предусмотренные производителем.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Можно ли менять камни самостоятельно?</h3><p>Только после полного остывания и по инструкции конкретной печи.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Что важнее — открытая или закрытая каменка?</h3><p>Важнее, чтобы печь подходила объёму парной и желаемому режиму, а её установка соответствовала требованиям производителя.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Как устроена открытая каменка",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Как устроена закрытая каменка",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Как каменка влияет на парение",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что учитывать при выборе печи",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Обслуживание каменки",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Какую каменку выбрать",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "kak-vybrat-pech-dlya-mobilnoy-bani",
      "kakie-kamni-luchshe-dlya-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "comparison"
  },
  {
    "id": "editorial-20261116-06",
    "slug": "kakie-kamni-luchshe-dlya-bani",
    "title": "Какие камни выбрать для банной печи: порода, размер и уход",
    "seoTitle": "Камни для банной печи: как выбрать породу, размер и загрузку | BANGER",
    "metaDescription": "Разбираем популярные породы камней, совместимость с каменкой, правильный размер, укладку, осмотр и замену без мифов о лечебных свойствах.",
    "excerpt": "Камни в банной печи накапливают тепло и участвуют в образовании пара. Их нельзя выбирать только по цвету, красивому названию или обещаниям продавца о лечебных свойствах. Гораздо важнее совместимость с конкретной печью, подходящий размер, устойчивость к нагреву и правильная укладка.",
    "category": "Печи и пар",
    "date": "2026-11-16",
    "readTime": 4,
    "coverImage": "/images/articles/2026-11-26/kakie-kamni-luchshe-dlya-bani.webp",
    "coverAlt": "Фактура и форма камней для каменки; пригодность подтверждают паспортом материала.",
    "image": "/images/articles/2026-11-26/kakie-kamni-luchshe-dlya-bani.webp",
    "imageAlt": "Фактура и форма камней для каменки; пригодность подтверждают паспортом материала.",
    "imageCaption": "3D-визуализация. Фактура и форма камней для каменки; пригодность подтверждают паспортом материала.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "content": "<p>Камни в банной печи накапливают тепло и участвуют в образовании пара. Их нельзя выбирать только по цвету, красивому названию или обещаниям продавца о лечебных свойствах. Гораздо важнее совместимость с конкретной печью, подходящий размер, устойчивость к нагреву и правильная укладка.</p>\n<h2 id=\"section-1\">Какие породы используют</h2>\n<p>Для банных каменок продаются габбро-диабаз, жадеит, талькохлорит, кварцит и другие породы. Они отличаются внешним видом, плотностью, структурой и поведением при нагреве. Габбро-диабаз часто выбирают как доступный вариант. Жадеит ценят за характерный зеленоватый оттенок и плотную структуру. Талькохлорит и кварцит имеют собственные особенности и различаются по происхождению и качеству конкретной партии.</p>\n<p>Нельзя оценивать пригодность только по названию породы. Камень должен быть предназначен для банной печи, не иметь видимых трещин и соответствовать требованиям изготовителя каменки. Случайные камни с дороги, строительный щебень, неизвестные минералы и материалы с загрязнениями использовать не следует: при нагреве они могут разрушаться или выделять нежелательные вещества.</p>\n<h2 id=\"section-3\">Почему важен размер камней</h2>\n<p>Производитель печи указывает допустимый размер и массу загрузки. Слишком крупные камни могут не поместиться в камере и нарушить предусмотренную укладку. Слишком мелкие фрагменты могут перекрыть воздушные промежутки или затруднить движение воздуха, если конструкция печи рассчитана на свободную циркуляцию.</p>\n<p>Для разных каменок требования отличаются. В открытой корзине и закрытой камере может использоваться разная фракция и схема укладки. Поэтому не стоит ориентироваться на универсальный совет «чем крупнее, тем лучше». Следуйте паспорту печи и не превышайте допустимую массу загрузки.</p>\n<h2 id=\"section-5\">Как подготовить и уложить камни</h2>\n<p>Перед первой укладкой выполните подготовку, указанную изготовителем камней и печи. Если инструкция рекомендует промыть камни, сделайте это и дайте им высохнуть. Удалите экземпляры с трещинами, расслоениями и заметными повреждениями. Не используйте камни с неизвестным составом или следами загрязнений.</p>\n<p>Укладывайте их так, как предусмотрено конструкцией каменки. Не забивайте пространство слишком плотно, если производитель требует свободного движения воздуха. Не оставляйте крупные пустоты там, где они нарушают опору камней. В электрических каменках особенно важно соблюдать схему, чтобы не перекрывать нагревательные элементы и не создавать локальный перегрев.</p>\n<h2 id=\"section-7\">Когда камни нужно осматривать и менять</h2>\n<p>Срок службы зависит от породы, качества партии, температуры, частоты топок и количества подаваемой воды. Периодически, после полного остывания печи, осматривайте загрузку. Удаляйте расколовшиеся и раскрошившиеся фрагменты, очищайте камеру от пыли и проверяйте состояние элементов печи.</p>\n<p>Если камни быстро разрушаются, проверьте, подходят ли они по размеру и назначению, не перегружена ли каменка и соблюдается ли режим нагрева. Не пытайтесь компенсировать неправильную работу печи покупкой более дорогой породы.</p>\n<h2 id=\"section-9\">Влияют ли камни на качество пара</h2>\n<p>Камни участвуют в накоплении тепла и испарении воды, но качество парения зависит от всей системы: печи, конструкции каменки, температуры, количества воды, вентиляции и объёма помещения. Дорогой камень не исправит неправильно подобранную печь или плохой воздухообмен.</p>\n<p>Также не следует приписывать конкретной породе доказанные лечебные свойства без надёжных медицинских оснований. Выбирать камни нужно по совместимости и эксплуатационным характеристикам, а не по обещаниям «оздоровления».</p>\n<h2 id=\"section-11\">Что уточнить перед покупкой</h2>\n<p>Узнайте модель печи, допустимый размер камней, массу загрузки, требования к укладке и возможность использования выбранной породы. Покупайте камни у поставщика, который указывает происхождение и назначение товара. Сохраняйте упаковку или маркировку, чтобы при замене подобрать совместимый материал.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Какие камни лучше — жадеит или габбро-диабаз?</h3><p>Универсального победителя нет. Сравнивайте качество конкретной партии и требования печи.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли использовать камни из природы?</h3><p>Не рекомендуется, если их состав, устойчивость к нагреву и безопасность неизвестны.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Как часто менять камни?</h3><p>По фактическому состоянию и рекомендациям изготовителя печи. Осматривайте загрузку после полного остывания.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Можно ли смешивать разные породы?</h3><p>Только если это допускает производитель каменки и камни подходят по размеру и режиму эксплуатации.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Какие породы используют",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Почему важен размер камней",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Как подготовить и уложить камни",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Когда камни нужно осматривать и менять",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Влияют ли камни на качество пара",
        "level": 2
      },
      {
        "id": "section-11",
        "title": "Что уточнить перед покупкой",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "otkrytaya-ili-zakrytaya-kamenka",
      "parovaya-pushka-v-bane"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "reference"
  },
  {
    "id": "editorial-20261116-07",
    "slug": "parovaya-pushka-v-bane",
    "title": "Паровая пушка в бане: как работает устройство и когда оно действительно нужно",
    "seoTitle": "Паровая пушка для банной печи: принцип работы и безопасное использование | BANGER",
    "metaDescription": "Что такое паровая пушка, чем она отличается от парогенератора, как подаётся вода к нагретым камням и что проверить при выборе совместимой модели.",
    "excerpt": "Паровая пушка — дополнительное устройство, которое помогает направлять воду в предусмотренную нагретую зону каменки. В зависимости от конструкции вода поступает через воронку, канал или распределительный узел и попадает к камням либо в специальную парообразующую камеру. Цель — сделать подачу воды более управляемой, но само наличие устройства не гарантирует определённый характер пара.",
    "category": "Печи и пар",
    "date": "2026-11-16",
    "readTime": 3,
    "coverImage": "/images/articles/2026-11-26/parovaya-pushka-v-bane.webp",
    "coverAlt": "Иллюстрация принципа подачи воды к нагретым камням; не устройство конкретной паровой пушки.",
    "image": "/images/articles/2026-11-26/parovaya-pushka-v-bane.webp",
    "imageAlt": "Иллюстрация принципа подачи воды к нагретым камням; не устройство конкретной паровой пушки.",
    "imageCaption": "3D-визуализация. Иллюстрация принципа подачи воды к нагретым камням; не устройство конкретной паровой пушки.",
    "imageWidth": 1600,
    "imageHeight": 900,
    "content": "<p>Паровая пушка — дополнительное устройство, которое помогает направлять воду в предусмотренную нагретую зону каменки. В зависимости от конструкции вода поступает через воронку, канал или распределительный узел и попадает к камням либо в специальную парообразующую камеру. Цель — сделать подачу воды более управляемой, но само наличие устройства не гарантирует определённый характер пара.</p>\n<h2 id=\"section-1\">Как работает паровая пушка</h2>\n<p>В обычной каменке воду подают непосредственно на доступные горячие камни. В паровой пушке путь подачи устроен иначе: вода направляется к участку, который предусмотрен изготовителем печи. В некоторых моделях это позволяет подавать воду глубже в каменную загрузку или в отдельную камеру.</p>\n<p>Конструкции различаются. Паровая пушка не обязательно представляет собой отдельную металлическую трубку: встречаются встроенные заводские решения. Это также не то же самое, что внешний электрический парогенератор, который самостоятельно нагревает воду и подаёт пар в помещение.</p>\n<h2 id=\"section-3\">Когда устройство может быть полезно</h2>\n<p>Паровая пушка может быть интересна тем, кто хочет управлять подачей воды и использовать предусмотренную конструкцией горячую зону каменки. Но итог зависит от температуры и массы камней, мощности печи, объёма парной, вентиляции и количества воды. Если печь недостаточно прогрета, дополнительное устройство не создаст ожидаемый эффект.</p>\n<p>Слишком большая порция воды способна охладить камни или привести к резкому выбросу горячего пара. Поэтому нельзя считать, что чем больше воды подано, тем лучше. Подачу выполняют постепенно и только в пределах, указанных производителем.</p>\n<h2 id=\"section-5\">Совместимость с печью</h2>\n<p>Паровая пушка должна быть совместима с конкретной моделью печи и каменки. Нельзя устанавливать случайное самодельное устройство, менять путь выхода пара или герметизировать элементы, которые не предназначены для работы под давлением. Пар и горячая вода могут вызвать ожоги, поэтому конструкция должна соответствовать инструкции изготовителя.</p>\n<p>Перед покупкой уточните, предусмотрена ли установка пушки на выбранную печь, входит ли она в комплект или приобретается отдельно, где располагается точка подачи воды и как устройство обслуживается. Если печь уже установлена, не сверлите корпус и не изменяйте каменку без письменного подтверждения производителя.</p>\n<h2 id=\"section-7\">Как пользоваться безопасно</h2>\n<p>Подавайте воду только в разрешённую зону и в объёме, указанном в инструкции. Не наклоняйтесь над воронкой и выходным отверстием, не держите лицо и руки над местом выхода пара. Не добавляйте ароматизаторы, масла и другие жидкости, если производитель прямо не допускает их использование.</p>\n<p>Осмотр и очистку выполняют только после полного остывания печи. Если устройство засорилось, не пытайтесь прочистить его во время работы. Не используйте самодельные герметичные ёмкости и не перекрывайте выход пара.</p>\n<h2 id=\"section-9\">Паровая пушка в комплектации BANGER</h2>\n<p>В BANGER паровая пушка доступна как дополнительная опция. Совместимость и возможность установки уточняются при выборе печи. Это важно сделать до изготовления, чтобы не пришлось переделывать отделку, каменку или расположение оборудования.</p>\n<p>При заказе согласуйте модель печи, тип каменки, устройство подачи воды и стоимость опции. Не считайте паровую пушку частью базовой комплектации, если она отдельно не указана в предложении.</p>\n<h3 id=\"subsection-1\">Частые вопросы</h3>\n<section class=\"article-faq-item\"><h3 id=\"faq-1\">Паровая пушка — это парогенератор?</h3><p>Нет. Обычно она направляет воду к предусмотренной горячей зоне печи; внешний электрический парогенератор работает по другому принципу.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-2\">Можно ли поставить её на любую печь?</h3><p>Нет. Необходима совместимость с конкретной моделью и разрешение производителя.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-3\">Делает ли пушка пар автоматически лучше?</h3><p>Нет. Результат зависит от прогрева камней, количества воды, печи и вентиляции.</p></section>\n<section class=\"article-faq-item\"><h3 id=\"faq-4\">Можно ли установить самодельную трубку?</h3><p>Не рекомендуется. Изменение конструкции печи может быть опасным и нарушить требования изготовителя.</p></section>",
    "toc": [
      {
        "id": "section-1",
        "title": "Как работает паровая пушка",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Когда устройство может быть полезно",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Совместимость с печью",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Как пользоваться безопасно",
        "level": 2
      },
      {
        "id": "section-9",
        "title": "Паровая пушка в комплектации BANGER",
        "level": 2
      },
      {
        "id": "subsection-1",
        "title": "Частые вопросы",
        "level": 3
      }
    ],
    "relatedSlugs": [
      "kak-vybrat-pech-dlya-mobilnoy-bani",
      "kakie-kamni-luchshe-dlya-bani"
    ],
    "resourceLinks": [
      {
        "href": "/katalog/bani",
        "label": "Подобрать баню и комплектацию"
      },
      {
        "href": "/kontakty#zayavka",
        "label": "Получить консультацию"
      },
      {
        "href": "/nashi-raboty",
        "label": "Посмотреть реализованные проекты"
      }
    ],
    "updatedAt": "2026-11-27",
    "presentation": "reference"
  },
  {
    "id": "skolko-stoit-mobilnaya-banya-6-7-metrov",
    "slug": "skolko-stoit-mobilnaya-banya-6-7-metrov",
    "title": "Сколько стоит мобильная баня 6–7 метров с доставкой: что входит в расчёт",
    "excerpt": "Когда человек выбирает мобильную баню, ему обычно хочется знать одну простую вещь: сколько денег понадобится, чтобы баня оказалась на его участке и в ней можно было париться. Ответить одной цифрой не всегда получается. Две бани с одинаковыми наружными размерами могут отличаться по планировке, оборудованию и отделке, а стоимость доставки зависит от того, куда и в каких условиях предстоит везти готовый модуль. Поэтому при сравнении предложений важна не только цена в каталоге, но и состав будущего заказа.",
    "category": "Выбор бани",
    "presentation": "comparison",
    "readTime": 5,
    "coverImage": "/images/articles/2026-12-editorial/skolko-stoit-mobilnaya-banya-6-7-metrov.jpg",
    "coverAlt": "Скандинавия 7 Д БГ-12 — визуализация модели и четыре составляющие стоимости",
    "imageAlt": "Скандинавия 7 Д БГ-12 — визуализация модели и четыре составляющие стоимости",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "Иллюстрация. 3D-визуализация.",
    "content": "<p>Когда человек выбирает мобильную баню, ему обычно хочется знать одну простую вещь: сколько денег понадобится, чтобы баня оказалась на его участке и в ней можно было париться. Ответить одной цифрой не всегда получается. Две бани с одинаковыми наружными размерами могут отличаться по планировке, оборудованию и отделке, а стоимость доставки зависит от того, куда и в каких условиях предстоит везти готовый модуль. Поэтому при сравнении предложений важна не только цена в каталоге, но и состав будущего заказа.</p>\n<p>В качестве ориентира разберём реальные модели серии «Скандинавия» от «Бань Герасимов»: 6, 6,5 и 7 метров, шириной 2,4 м. Это цены базовой комплектации «Комфорт» (Раменское). Доставка уже учтена по условиям расчёта для Раменского; другой адрес, разгрузка и дополнительные опции согласуются отдельно. Окончательная смета составляется под ваш участок.</p>\n<h2 id=\"section-1\">Сколько стоит сама баня</h2>\n<div class=\"article-table-scroll\" tabindex=\"0\" role=\"region\" aria-labelledby=\"section-1\"><table>\n<thead>\n<tr>\n<th scope=\"col\">Модель</th>\n<th scope=\"col\">Размер и площадь застройки</th>\n<th scope=\"col\">Планировка</th>\n<th scope=\"col\">Базовая цена</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><a href=\"/banya/skandinaviya-start-6\">Скандинавия 6 В, БГ-10</a></td>\n<td>6 × 2,4 м; 14,4 м²</td>\n<td>Крыльцо, комната отдыха и парная</td>\n<td>612 540 ₽</td>\n</tr>\n<tr>\n<td><a href=\"/banya/skandinaviya-start-65\">Скандинавия 6,5 Д-В, БГ-11</a></td>\n<td>6,5 × 2,4 м; 15,6 м²</td>\n<td>Три помещения, входная площадка по плану</td>\n<td>640 040 ₽</td>\n</tr>\n<tr>\n<td><a href=\"/banya/skandinaviya-standart-7\">Скандинавия 7 Д, БГ-12</a></td>\n<td>7 × 2,4 м; 16,8 м²</td>\n<td>Комната отдыха, моечная и парная</td>\n<td>673 040 ₽</td>\n</tr>\n<tr>\n<td><a href=\"/banya/skandinaviya-komfort-plus-7\">Скандинавия 7 С-Д, БГ-17</a></td>\n<td>7 × 2,4 м; 16,8 м²</td>\n<td>Отдельная моечная, санузел по плану</td>\n<td>678 540 ₽</td>\n</tr>\n</tbody>\n</table>\n</div>\n<p>Площадь застройки рассчитывается по наружным габаритам; это не площадь внутренних помещений. Обратите внимание: у двух семиметровых моделей разные планировки и цены. Разница между БГ-12 и БГ-17 составляет 5 500 ₽. Она показывает, почему покупателю полезно сначала выбрать нужную конфигурацию, а не ориентироваться только на длину.</p>\n<h2 id=\"section-2\">Что уже входит в базовую комплектацию</h2>\n<p>Цена готовой каркасной бани включает гораздо больше, чем деревянный каркас. В перечисленных моделях предусмотрены каркас 100 мм, утеплитель ISOVER или URSA толщиной 100 мм согласно конструкции стен, пола и потолка, ветровлагозащита и пароизоляция. В парной применяется фольгированная пароизоляция, отделка выполнена осиновой вагонкой класса А; исполнение полков уточняется по спецификации. В комнате отдыха и моечной, если она предусмотрена, используется хвойная вагонка.</p>\n<p>В базовой комплектации Раменского предусмотрены проливной пол в парной, скрытая электропроводка и контробрешётка внутри и снаружи. Стандартные белые окна и двери — по планировке. Точное печное решение, высоту потолка, полки и освещение уточняйте в спецификации выбранной модели. Стол, две лавки и входные ступени заявлены в общей комплектации «Скандинавии» как подарки.</p>\n<p>Прежде чем сравнивать предложения разных производителей, полезно открыть <a href=\"/komplektaciya\">полную базовую комплектацию</a> и уточнить, за какие позиции уже уплачено. Не нужно заказывать второй раз то, что уже есть в выбранной модели. Важное правило: окончательный набор материалов и оборудования должен быть указан в спецификации к договору, а не только на красивой фотографии.</p>\n<h2 id=\"section-3\">Из чего складывается стоимость доставки и установки</h2>\n<p>Готовая баня приезжает модулем, поэтому логистика зависит не только от километража. Для расчёта важно знать населённый пункт, маршрут до участка, возможность подъезда грузового транспорта и место разгрузки. Иногда машина может подъехать прямо к будущему основанию. В других случаях мешают узкие ворота, деревья, столбы, провода или резкий поворот на дороге. Тогда может потребоваться другая техника или организация работ на участке.</p>\n<p>На <a href=\"/dostavka-i-ustanovka\">странице доставки и установки</a> описаны этапы: подготовка основания, транспортировка, разгрузка манипулятором или краном, размещение модуля и передача заказчику. Если стандартный способ недоступен и требуется сборка на месте, сайт отдельно указывает ориентир стоимости работ 300 000 ₽. Это именно ориентир для особого сценария сборки, а не обычная цена доставки и не обязательная доплата к каждой бане. Состав и условия таких работ рассчитываются индивидуально.</p>\n<h2 id=\"section-4\">Что может потребовать отдельного бюджета</h2>\n<ul>\n<li><strong>Основание.</strong> Подготовленное основание участка не следует путать с обвязочным брусом и полом самой бани. Его тип, подготовку и монтаж согласуют отдельно по грунту, нагрузкам и местоположению.</li>\n<li><strong>Дополнительное оборудование.</strong> Например, выбранный бойлер, дополнительная сантехника, иное окно или специальная комплектация печи. Сначала проверьте, чего нет в базовом исполнении и подходит ли опция выбранной модели.</li>\n<li><strong>Коммуникации.</strong> Подвод электричества, источник воды и отвод стоков на участке должны быть согласованы заранее. Не следует считать, что подключение всех внешних сетей автоматически включено в стоимость модуля.</li>\n<li><strong>Особые условия разгрузки.</strong> Если кран уже входит в согласованный состав работ, его стоимость не начисляется повторно. Попросите заранее выделить соответствующие операции в смете.</li>\n</ul>\n<h2 id=\"section-5\">Как получить понятную итоговую сумму</h2>\n<p>Простой способ — начать с цены конкретного артикула, отдельно выбрать необходимые дополнения, затем согласовать условия доставки и подготовку участка. Например, база БГ-11 составляет 640 040 ₽ с учтённой доставкой по условиям расчёта для Раменского. Другой адрес или отдельная разгрузка требуют уточнения; уже учтённую доставку второй раз не прибавляйте. Получится персональная смета без скрытых предположений.</p>\n<p>Для первого расчёта достаточно выбрать модель или нужные помещения, назвать адрес или ближайший населённый пункт, прислать фотографии подъезда, ворот и места установки. Если основание уже готово, полезно приложить его план с размерами. А если ещё нет, его можно обсудить одновременно с выбором бани.</p>\n<h2 id=\"section-6\">Частые вопросы</h2>\n<p><strong>Цена в каталоге включает доставку?</strong> Да, в приведённых карточках цена «Комфорта» включает доставку по условиям расчёта для Раменского. Другой адрес, разгрузку и дополнительные опции согласуйте отдельно.</p>\n<p><strong>Можно ли обойтись без свайного фундамента?</strong> Иногда возможно другое рассчитанное основание. Это зависит от грунта и опорных точек рамы, поэтому не следует заранее покупать опоры только по длине бани.</p>\n<p><strong>Обязательно ли покупать душ, бойлер и дополнительную отделку?</strong> Нет. Выбирайте опции по реальному сценарию использования и сверяйте их совместимость.</p>\n<p><strong>Как узнать стоимость без обязательства заказать?</strong> Выберите вариант в <a href=\"/katalog/bani\">каталоге</a>, составьте предварительный расчёт в карточке и обратитесь за уточнением комплектации и доставки. Мы поможем сравнить подходящие модели и ответить на вопросы по вашему участку.</p>\n<p>Главное — выбирать не самую дорогую баню и не самую дешёвую строку в прайс-листе, а понятное решение, которое вы сможете использовать так, как планировали. Хороший расчёт показывает, что покупатель получит, что потребуется подготовить самостоятельно и какие расходы действительно относятся к заказу.</p>",
    "seoTitle": "Сколько стоит мобильная баня 6–7 м с доставкой | BANGER",
    "metaDescription": "Сравните цены мобильных бань 6, 6,5 и 7 м: базовая комплектация, опции, доставка, установка и подготовка участка. Пример расчёта BANGER.",
    "toc": [
      {
        "id": "section-1",
        "title": "Сколько стоит сама баня",
        "level": 2
      },
      {
        "id": "section-2",
        "title": "Что уже входит в базовую комплектацию",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Из чего складывается стоимость доставки и установки",
        "level": 2
      },
      {
        "id": "section-4",
        "title": "Что может потребовать отдельного бюджета",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "Как получить понятную итоговую сумму",
        "level": 2
      },
      {
        "id": "section-6",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "dostavka-i-ustanovka-mobilnoy-bani",
      "pochemu-karkasnaya-banya"
    ]
  },
  {
    "id": "mobilnaya-banya-6-65-7-metrov-vybor-planirovki",
    "slug": "mobilnaya-banya-6-65-7-metrov-vybor-planirovki",
    "title": "6, 6,5 или 7 метров: какую планировку мобильной бани выбрать семье",
    "excerpt": "Представьте обычный выходной на даче. Кто-то уже парится, кто-то сидит за столом, ребёнку нужно переодеться, а после парной хочется спокойно ополоснуться и выйти на воздух. На плане бани эти привычные действия выглядят как несколько маленьких прямоугольников, но именно от их расположения зависит удобство. Не всегда нужно брать самую большую модель: иногда компактная баня с подходящей планировкой окажется разумнее длинной, в которой лишнее пространство не решает ни одной задачи.",
    "category": "Выбор бани",
    "presentation": "comparison",
    "readTime": 5,
    "coverImage": "/images/articles/2026-12-editorial/mobilnaya-banya-6-65-7-metrov-vybor-planirovki.jpg",
    "coverAlt": "Три визуализации мобильных бань Скандинавия: БГ-10 6 м, БГ-11 6,5 м, БГ-12 7 м",
    "imageAlt": "Три визуализации мобильных бань Скандинавия: БГ-10 6 м, БГ-11 6,5 м, БГ-12 7 м",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "Иллюстрация. 3D-визуализация.",
    "content": "<p>Представьте обычный выходной на даче. Кто-то уже парится, кто-то сидит за столом, ребёнку нужно переодеться, а после парной хочется спокойно ополоснуться и выйти на воздух. На плане бани эти привычные действия выглядят как несколько маленьких прямоугольников, но именно от их расположения зависит удобство. Не всегда нужно брать самую большую модель: иногда компактная баня с подходящей планировкой окажется разумнее длинной, в которой лишнее пространство не решает ни одной задачи.</p>\n<p>Разберём три размера из каталога «Бань Герасимов» — 6, 6,5 и 7 метров при ширине 2,4 м. У всех похожие наружные пропорции, однако расположение помещений отличается. Чтобы не ошибиться, начните не с цифры в метрах, а с того, как ваша семья собирается пользоваться баней.</p>\n<h2 id=\"section-1\">Когда подойдёт баня 6 метров</h2>\n<p>Шесть метров — хороший размер, если хочется иметь полноценную парную и место для отдыха на ограниченном участке, не превращая покупку в строительство отдельного комплекса. Например, <a href=\"/banya/skandinaviya-start-6\">«Скандинавия 6 В» (БГ-10)</a> рассчитана на две основные внутренние зоны: комнату отдыха и парную. Есть крытое крыльцо, где можно остановиться перед входом и оставить часть вещей, которые не нужно заносить внутрь.</p>\n<p>Планировка подходит тем, кому отдельная моечная не обязательна. Если же вы хотите принимать душ независимо от других членов семьи, выбирайте шестиметровый вариант с отдельной моечной зоной, а не пытайтесь втиснуть её в любую понравившуюся модель. Например, <a href=\"/banya/skandinaviya-komfort-6\">«Скандинавия 6 Д» (БГ-14)</a> предусматривает моечную и боковой вход. Наружные габариты одинаковы, но повседневное использование отличается.</p>\n<h2 id=\"section-2\">Стоит ли брать 6,5 метра</h2>\n<p>Дополнительные полметра при ширине 2,4 м дают 1,2 м² дополнительной площади застройки. Это не означает, что вся прибавка достанется парной или комнате отдыха: её распределяет планировка. У <a href=\"/banya/skandinaviya-start-65\">«Скандинавии 6,5 Д-В» (БГ-11)</a> три помещения — парная, моечная и комната отдыха — и небольшая входная площадка по плану. Формат интересен покупателям, которые хотят отделить влажную зону, но при этом сохранить крытый вход.</p>\n<p>Это особенно удобно, когда люди пользуются баней по очереди: кто-то парится, другой отдыхает, а третий переодевается или пользуется моечной. Чтобы оценить, достаточно ли пространства, откройте планировку и представьте стулья, стол, открывающиеся двери, полки и обычный проход. Сравнивать только площадь застройки в данном случае бессмысленно: реальная площадь комнат меньше из-за конструкции стен, перегородок и крыльца.</p>\n<h2 id=\"section-3\">Семиметровая баня: больше вариантов</h2>\n<p>В <a href=\"/banya/skandinaviya-standart-7\">«Скандинавии 7 Д» (БГ-12)</a> предусмотрены комната отдыха, моечная и парная в одном модуле. Такой формат имеет смысл рассмотреть, когда в приоритете три помещения, а не наружная площадка. Семь метров не означают, что парная автоматически станет больше: нужно сравнить именно планы двух моделей и посмотреть, куда отдано дополнительное пространство.</p>\n<p>Есть и более специализированный вариант — <a href=\"/banya/skandinaviya-komfort-plus-7\">«Скандинавия 7 С-Д» (БГ-17)</a> с отдельной моечной и санузлом по проекту. Это решение стоит изучить, если баней будут пользоваться часто или на участке пока нет удобного санузла. При выборе такого формата заранее обсуждайте с производителем оборудование, вентиляцию, воду, слив и защиту коммуникаций в холодное время года. Само наличие санузла на плане не подтверждает, что все внешние подключения уже подготовлены.</p>\n<h2 id=\"section-4\">Сравнение моделей на практике</h2>\n<div class=\"article-table-scroll\" tabindex=\"0\" role=\"region\" aria-labelledby=\"section-4\"><table>\n<thead>\n<tr>\n<th scope=\"col\">Критерий</th>\n<th scope=\"col\">БГ-10</th>\n<th scope=\"col\">БГ-11</th>\n<th scope=\"col\">БГ-12</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Наружный размер</td>\n<td>6 × 2,4 м</td>\n<td>6,5 × 2,4 м</td>\n<td>7 × 2,4 м</td>\n</tr>\n<tr>\n<td>Площадь застройки</td>\n<td>14,4 м²</td>\n<td>15,6 м²</td>\n<td>16,8 м²</td>\n</tr>\n<tr>\n<td>Зоны</td>\n<td>Крыльцо, отдых, парная</td>\n<td>Отдых, моечная, парная, входная площадка</td>\n<td>Отдых, моечная, парная</td>\n</tr>\n<tr>\n<td>База «Комфорт» (Раменское)</td>\n<td>612 540 ₽</td>\n<td>640 040 ₽</td>\n<td>673 040 ₽</td>\n</tr>\n<tr>\n<td>Основной сценарий</td>\n<td>Отдельная моечная не нужна</td>\n<td>Нужна моечная и входная площадка</td>\n<td>Три внутренние зоны</td>\n</tr>\n</tbody>\n</table>\n</div>\n<p>Цены — базовые для комплектации «Комфорт» (Раменское), доставка учтена по условиям расчёта. Другой адрес, разгрузка и дополнительные опции согласуются отдельно. Габариты и площадь являются наружными, а не чистой площадью комнат. Размеры каждого помещения, фактическое размещение мебели и оборудование сверяйте по конкретному плану и спецификации. У моделей могут быть разные размеры крыльца, положение входа и дверей, поэтому не следует считать приведённые варианты одной и той же планировкой, просто растянутой по длине.</p>\n<h2 id=\"section-5\">На что обратить внимание всей семье</h2>\n<p>Перед заказом стоит вместе обсудить пять вопросов.</p>\n<ul>\n<li><strong>Сколько человек пользуется парной одновременно?</strong> Не путайте количество людей, которые могут отдыхать в бане в течение дня, с количеством тех, кто одновременно помещается на полках. Проверьте длину полков, ширину прохода и расположение печи по выбранному проекту.</li>\n<li><strong>Будете ли мыться в отдельной комнате?</strong> Некоторым семьям достаточно комнаты отдыха и парной, другим удобнее изолированная мокрая зона.</li>\n<li><strong>Как будет использоваться комната отдыха?</strong> Нужно ли свободное место между столом и лавками, где хранить полотенца, переодеваться и оставлять вещи.</li>\n<li><strong>Что важнее: крытая входная площадка или больше метров внутри?</strong> Крыльцо удобно при выходе на воздух и в непогоду, но занимает часть наружной длины.</li>\n<li><strong>Поместится ли баня на участке и сможет ли подъехать техника?</strong> Проверьте не только место под модуль, но и маршрут подъезда, пространство для манипулятора либо крана и необходимые отступы. Условия согласуются по месту.</li>\n</ul>\n<h2 id=\"section-6\">Частые вопросы</h2>\n<p><strong>Можно ли в шестиметровой бане устроить моечную?</strong> Да, например, БГ-14 включает отдельную моечную зону. Но у БГ-10 другая планировка, поэтому выбирайте не только длину, а конкретный артикул.</p>\n<p><strong>На сколько больше внешняя площадь бани 7 м по сравнению с 6 м?</strong> При одинаковой ширине 2,4 м разница составляет 2,4 м² площади застройки. Полезная внутренняя площадь зависит от планировки.</p>\n<p><strong>Нужен ли санузел в самой бане?</strong> Если рядом есть оборудованный дом, отдельный санузел может быть избыточным. Если баня используется независимо от дома, рассмотрите модели с такой зоной и заранее обсудите наружные коммуникации.</p>\n<p><strong>Можно ли посмотреть разные цвета и планировки?</strong> Да, в <a href=\"/katalog/bani\">каталоге BANGER</a> у каждой модели можно изучить галерею и план. Раздел <a href=\"/planirovki\">«Планировки»</a> помогает сопоставить варианты, а точный состав выбранного исполнения фиксируется в договоре.</p>\n<p>Мы советуем выбирать баню, которая действительно подходит вашей семье: с нужным количеством помещений и привычным способом отдыха. Посмотрите две-три модели, отметьте нужные зоны и сравните их планы. Если остаются вопросы, можно обсудить с нами участок, способ доставки и комплектацию. Не обязательно принимать все решения сразу.</p>",
    "seoTitle": "Мобильная баня 6, 6,5 или 7 м: какую выбрать | BANGER",
    "metaDescription": "Сравните планировки бань 6, 6,5 и 7 м: крыльцо, комната отдыха, моечная и парная. Практические советы по выбору семейной бани.",
    "toc": [
      {
        "id": "section-1",
        "title": "Когда подойдёт баня 6 метров",
        "level": 2
      },
      {
        "id": "section-2",
        "title": "Стоит ли брать 6,5 метра",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "Семиметровая баня: больше вариантов",
        "level": 2
      },
      {
        "id": "section-4",
        "title": "Сравнение моделей на практике",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "На что обратить внимание всей семье",
        "level": 2
      },
      {
        "id": "section-6",
        "title": "Частые вопросы",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "skolko-stoit-mobilnaya-banya-6-7-metrov",
      "podgotovka-ploshchadki-pod-mobilnuyu-banyu"
    ]
  },
  {
    "id": "zimniy-prostoy-mobilnoy-bani",
    "slug": "zimniy-prostoy-mobilnoy-bani",
    "title": "Зимний простой мобильной бани: план перед отъездом и возвращением",
    "excerpt": "Если вы приезжаете на дачу по выходным, подготовку бани к морозу удобно разделить на два этапа. Перед отъездом нужно безопасно завершить работу оборудования и убрать воду по предусмотренной схеме. Перед новым запуском важно убедиться, что система снова готова к работе.",
    "category": "Эксплуатация",
    "presentation": "checklist",
    "readTime": 5,
    "coverImage": "/images/articles/2026-11-26/voda-i-boyler-v-mobilnoy-bane.webp",
    "coverAlt": "Визуализация душевой мобильной бани с бойлером",
    "imageAlt": "Визуализация душевой мобильной бани с бойлером",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageCaption": "Иллюстрация. 3D-визуализация.",
    "content": "<p>Если вы приезжаете на дачу по выходным, подготовку бани к морозу удобно разделить на два этапа. Перед отъездом нужно безопасно завершить работу оборудования и убрать воду по предусмотренной схеме. Перед новым запуском важно убедиться, что система снова готова к работе.</p>\n<h2 id=\"section-1\">Что проверить при следующем приезде</h2>\n<p>До подачи воды осмотрите доступные соединения и оборудование. Если заметны следы протечки или есть подозрение на повреждение после мороза, не запускайте систему до осмотра специалистом. Восстанавливайте подачу воды и питание в порядке, указанном в инструкциях. Накопительный водонагреватель включают только после заполнения и предусмотренной проверки.</p>\n<p>Полезно оставить рядом с оборудованием собственную памятку. Запишите, где находятся краны, сливные точки и инструкции, кто отвечает за отключение и как связаться с обслуживающим специалистом. Если схемы нет, попросите монтажника объяснить её до первого длительного простоя.</p>\n<h2 id=\"section-2\">Почему утепление не спасает от замерзания</h2>\n<p>Утеплитель помогает удерживать тепло, когда баня прогревается. Он замедляет охлаждение, но не является самостоятельным источником тепла. Если мороз держится долго, температура в неотапливаемом помещении приближается к наружной.</p>\n<p>Вода при замерзании расширяется. Под угрозой не только сам бойлер: может пострадать арматура, фильтры, смеситель, трубы или элементы сливной системы. Иногда повреждение становится заметно только при следующем подключении воды.</p>\n<p>Поэтому при планировании зимней бани важно ответить на простой вопрос: будет ли постоянно поддерживаться необходимая температура или баня после каждого посещения остаётся холодной? От этого зависит оборудование и порядок эксплуатации.</p>\n<h2 id=\"section-3\">1. Подготовьте бойлер по его инструкции</h2>\n<p>Накопительный водонагреватель удобен для душа, но и он требует внимания при зимнем простое.</p>\n<p>У разных моделей схема слива отличается. Может понадобиться перекрыть подачу, отключить электропитание, дождаться охлаждения и выполнить опорожнение в порядке, предусмотренном производителем. Не разбирайте соединения под давлением и не открывайте горячую систему наугад: работа с водой и электрооборудованием требует соблюдения инструкции.</p>\n<p>Уточните, может ли вода штатно сливаться из вашей модели, где находится сливная точка и не остаётся ли в системе вода по причине её конфигурации.</p>\n<p>Запомните важное правило на следующее посещение: накопительный бойлер сначала должен быть заполнен водой согласно инструкции, и лишь затем его можно включать.</p>\n<h2 id=\"section-4\">2. Проверьте трубы и всё, что между ними</h2>\n<p>Если вы опорожнили бак, это ещё не означает, что во всей системе не осталось воды.</p>\n<p>Проверьте участки трубопровода, которые могут удерживать воду, фильтры, смеситель, доступные сервисные точки и душевой шланг. Особенности конкретной схемы лучше узнать у специалиста, который организовал водоснабжение. Сливные точки должны быть предусмотрены изначально, а не появляться после первого морозного сезона.</p>\n<p>Утеплённая труба тоже может замёрзнуть во время длительного простоя. Греющий кабель, если он предусмотрен проектом, — отдельное техническое решение с требованиями к подключению и режиму работы. Он не означает, что можно оставлять без контроля любую систему.</p>\n<h2 id=\"section-5\">3. Не забудьте про душевую и трап</h2>\n<p>В помывочной важно проверить не только подвод воды, но и её отвод. После посещения полезно удалить лишнюю воду с поверхностей, проверить слив и действовать по инструкции к установленному сифону или трапу. В отдельных конструкциях остаётся водяной затвор, который должен быть подготовлен к морозам предусмотренным производителем способом.</p>\n<p>Если в бане проливной пол с подъёмными деревянными щитами, порядок ухода зависит от устройства именно этого пола. При возможности поднимите съёмные элементы согласно инструкции, чтобы поверхности просохли. Не оставляйте воду в местах, где она может попасть к утеплителю или деревянным элементам конструкции.</p>\n<p>Нельзя бесконтрольно выводить воду под основание бани: излишнее увлажнение грунта создаёт лишние проблемы. Отвод стоков должен соответствовать способу установки и условиям участка.</p>\n<h2 id=\"section-6\">4. Просушите парную и комнату отдыха</h2>\n<p>После парения поверхности остаются тёплыми и влажными. Уберите из парной мокрые полотенца и принадлежности. Проверьте пол, пространство под полками и душевую.</p>\n<p>Организуйте просушку и проветривание в соответствии с устройством вентиляции и инструкцией оборудования. Не перекрывайте приток воздуха, необходимый для работы дровяной печи, и не оставляйте работающую печь без присмотра. Дождитесь её безопасного окончания работы и выполните действия, предусмотренные инструкцией.</p>\n<p>Регулярная просушка важна не только зимой. Это одна из самых полезных привычек владельца деревянной бани: меньше длительной влажности, легче поддерживать чистоту и комфорт при следующих посещениях.</p>\n<h2 id=\"section-7\">Что согласовать заранее, если баню ещё только выбираете</h2>\n<p>Мы советуем продумать инженерные системы одновременно с планировкой. Решите, будет ли душ, какой источник воды доступен на участке, где удобно установить водонагреватель и как будет устроен слив. Уточните сезонность водопровода и доступную электрическую мощность.</p>\n<p>Бойлер, бак над печью и проточный нагреватель — разные варианты с разными требованиями. Если баня будет использоваться по выходным зимой, скажите об этом при выборе комплектации: проще заранее предусмотреть доступ к обслуживаемым узлам, чем переделывать отделку после установки.</p>\n<p>Размер помещения тоже важен. В небольшой бане каждый дополнительный прибор занимает место. Важно, чтобы к нему было удобно подойти для обслуживания, а не только красиво разместить его на картинке.</p>\n<h2 id=\"section-8\">Чек-лист на телефон перед отъездом</h2>\n<ul>\n<li>Убедиться, что оборудование завершило работу безопасно.</li>\n<li>Отключить и опорожнить водонагреватель по инструкции изготовителя.</li>\n<li>Проверить остальные элементы водоснабжения и сливные точки.</li>\n<li>Подготовить душ, сифон и трап к морозу согласно их конструкции.</li>\n<li>Удалить лишнюю влагу и просушить помещения.</li>\n<li>Проверить, что при следующем визите оборудование будет запускаться в правильной последовательности.</li>\n</ul>\n<p>Хочется, чтобы зимнее посещение бани ассоциировалось с отдыхом, а не с ремонтом промёрзших труб. Несколько правильных привычек помогают именно этому.</p>\n<p>Подробнее об оборудовании и схемах подключения — <a href=\"/poleznoe/voda-i-boyler-v-mobilnoy-bane\">в статье о воде, душе и бойлере</a>.</p>",
    "seoTitle": "Зимний простой мобильной бани: что проверить | BANGER",
    "metaDescription": "Чек-лист перед отъездом и возвращением: бойлер, трубы, трап и просушка. Как подготовить мобильную баню к простою зимой.",
    "toc": [
      {
        "id": "section-1",
        "title": "Что проверить при следующем приезде",
        "level": 2
      },
      {
        "id": "section-2",
        "title": "Почему утепление не спасает от замерзания",
        "level": 2
      },
      {
        "id": "section-3",
        "title": "1. Подготовьте бойлер по его инструкции",
        "level": 2
      },
      {
        "id": "section-4",
        "title": "2. Проверьте трубы и всё, что между ними",
        "level": 2
      },
      {
        "id": "section-5",
        "title": "3. Не забудьте про душевую и трап",
        "level": 2
      },
      {
        "id": "section-6",
        "title": "4. Просушите парную и комнату отдыха",
        "level": 2
      },
      {
        "id": "section-7",
        "title": "Что согласовать заранее, если баню ещё только выбираете",
        "level": 2
      },
      {
        "id": "section-8",
        "title": "Чек-лист на телефон перед отъездом",
        "level": 2
      }
    ],
    "relatedSlugs": [
      "voda-i-boyler-v-mobilnoy-bane",
      "uhod-za-mobilnoy-baney"
    ]
  }
]



export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price)
}
export function getSaunasByPopularity(): Sauna[] { return saunas.filter(s => s.isPublished !== false && s.isPopular) }
export function getHomesByPopularity(): Home[] { return homes.filter(h => h.isPublished !== false && h.isPopular) }
export function getSaunaCount(): number { return saunas.filter(s => s.isPublished !== false).length }
export function getHomeCount(): number { return homes.filter(h => h.isPublished !== false).length }

// BEGIN OWNER APPROVED PUBLICATION 2026-11-18
// Public selections are derived centrally; archived model routes/data remain available.
export const publishedSaunas = saunas.filter(model => model.isPublished !== false)
export const publishedHomes = homes.filter(model => model.isPublished !== false)
// END OWNER APPROVED PUBLICATION 2026-11-18
