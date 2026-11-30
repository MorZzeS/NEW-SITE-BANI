# Технический SEO-аудит

Дата: 2026-11-30. Периметр: локальный `main` + публичные корневые endpoints + CI build checks. Не выполнялся агрессивный полный crawl production; внутренние ссылки проверяются по экспортированному HTML.

| Приоритет | Находка | Доказательство/охват | Статус / способ исправления |
|---|---|---|---|
| P0 | Тест/production build separation не выражена в исходниках | GitHub Pages live HTML — noindex и `/NEW-SITE-BANI/`; текущий source был root path и indexable | Исправляется `SITE_MODE=test`, basePath, метаданные и CI-сборочная проверка; production build root mode |
| P0 | Production каталог и локальный repository catalog — разные коммерческие версии | `banger.su/katalog/bani` показывает 14 моделей «Скандинавия»/«Барн»; checkout содержит 25 бань + 6 домов, другие серии/цены | Требует решения владельца и mapping на утверждённые первичные данные; никаких коммерческих merge/удалений до этого |
| P1 | Нет JSON-LD в homepage baseline | Live HTML и локальный build: JSON-LD отсутствует | Добавлен безопасный `Organization` + `WebSite` без спорных контактов/ratings/offers |
| P1 | `GPTBot` и `Google-Extended` не отделены от поисковых роботов | Root robots: `* Allow: /` | После изменений GPTBot и Google-Extended disallow; поисковые роботы под wildcard остаются разрешены |
| P1 | Термины/описание в root metadata шире доказанных фактов | «дома», «по регионам», «гарантия качества» встречаются в общем title/description | Отдельная проверка владельцем; не переписывать без согласования копирайта и коммерческих данных |
| P1 | Дубли канонических адресов/SEO страниц | `/politika` canonical указывает `/privacy`; `/katalog` noindex и canonical `/katalog/bani`; часть URL aliases для статей | Текущая проверка scripts; вручную подтвердить логичность redirect/404 и sitemap. Не менять пока нет доказательства неправильной каноникализации |
| P2 | Карточки каталога не используют Product JSON-LD | Проверен source и HTML baseline; есть цены/варианты | Требует синхронизации с видимыми вариантами и подтверждения брус/комплектаций. Отложено, фиктивные offer/availability не добавлять |
| P2 | Нет подтверждённых image maps в sitemap / специализированных видео schema | В source их нет | Опционально после проверки реальных медиа/прав/видимости; не фактор гарантированной индексации |
| P2 | Много тяжелых растровых изображений | `next/image unoptimized:true`, PNG renders 3+ MB зафиксированы в handoff | WebP generation технически возможна, но требует отдельного безопасного аудита исходников и визуальной QA. Не входит в текущие SEO-only edits |
| P2 | Контакты/юридические email расходятся | `siteSettings.email` и старый handoff отличаются | Сверить с владельцем, согласовать одну запись NAP и legal до каталогов |
| P2 | В baseline не было регулярного внешнего production endpoint monitor | Live HTTP проверялся единично | Добавлен weekly workflow с 1s задержкой, проверкой sitemap URLs и sample изображений; коммерческие цены не сверяются до source-of-truth решения |

## Установлено проверками

- `https://banger.su/`, `/robots.txt`, `/sitemap.xml`: HTTP 200, HTTPS работает.
- Live sitemap: 69 `<loc>`, 69 уникальных URL, origin banger.su.
- Ручной live crawl: одна страница кратковременно ответила `503`; повторные проверки той же страницы трижды вернули `200`. Monitor выполняет до двух повторов на 429/5xx; устойчивой ошибки на этой странице не подтверждено.
- Live homepage: title и H1 присутствуют, canonical banger.su, robots index/follow.
- Local build: 139 HTML files; internal static checker находит 467 ссылок/ресурсов, 0 локальных 404, 31 model, 28 plans.
- Product/article pages prerendered static HTML. Полезный контент не зависит только от клиентского рендеринга для основных маршрутов.
- `robots.txt` не блокирует CSS/JS и позволяет crawl; sitemap включён.
- Root page metadata не задаёт Open Graph/type image inconsistencies; `og:image` абсолютный. Полный alt completeness и семантическая H hierarchy проверяются `check:static` частично, но не покрываются текущим smoke test.

## Не установлено

Нет Search Console/CWV field report, реальных server headers для X-Robots-Tag на всех маршрутах, access logs, redirect chain/canonical для всех 69 страниц и фактического обхода реальными bot IDs. Не измерены LCP/INP/CLS на пользовательских устройствах; не подтверждены сиротские страницы за пределами sitemap. Для следующего crawl использовать 1 запрос/сек и ограничение concurrency 1.
