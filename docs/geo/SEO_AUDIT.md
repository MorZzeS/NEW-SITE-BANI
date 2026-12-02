# Технический SEO-аудит

Дата обновления: 2026-12-01. База кода — `07eb46c`; публичные endpoints проверены отдельно. Порядок приоритета: пользователь/коммерческие данные, индексирование, обнаружение, schema, мониторинг.

| Приоритет | Находка | Доказательство | Решение/статус |
|---|---|---|---|
| P0 | `main` устарел относительно тестового каталога | `main` `d24d05f`; тестовая ветка `07eb46c` с `64005dc`, 14 опубликованных моделей и 84 утверждёнными цветами | Новая ветка основана на тестовой ветке. Коммерческие data файлы не трогать; есть catalog/price gates. |
| P1 | Нет Product/Offer у 14 опубликованных бань | В коде страниц до правки не найдено Product JSON-LD | Добавлен Product и Offer из того же источника `priceFrom`, что показывает карточка. Проверка сравнивает Offer.price с видимой базовой ценой; нет availability/reviews/ratings. |
| P1 | Не было Organization/WebSite JSON-LD | Root layout до правки не содержал структурированных данных | Добавлены с проверенными обозначениями, логотипом сайта и ссылками на действующие публичные профили. |
| P1 | У карточек модели видимые хлебные крошки не имели schema | В `banya/[slug]` была div-разметка; Article уже имел BreadcrumbList | Модельная крошка теперь `<nav>` и BreadcrumbList. Article schema сохранена. |
| P1 | Robots не разделял поиск, пользовательский запрос и обучение/grounding | Live robots разрешает `*`; код имел только wildcard allow | Поисковые агенты явно разрешены. GPTBot и Google-Extended оставлены disallow. Google-Extended управляет как Gemini grounding, так и Google model training; решение об открытии требует владельца. |
| P1 | Test/production разделение уже реализовано на актуальной ветке, но нужны регрессионные guards | `BANGER_GITHUB_PAGES`, `dist-pages`/`dist`, noindex test | Сохранено. Добавлен output audit на каждую sitemap страницу, robots, canonical, noindex, schema и release marker. |
| P2 | Нет одношагового PR QA только для изменений SEO | Существуют профильные tests/Pages workflow; Pages workflow deploy-ит только на push test branch | Добавлен PR-check с `contents:read`; workflow не публикует Pages и не меняет SpaceWeb. |
| P2 | Нет read-only технического отчёта production | Веткой добавлен crawler | Добавлен 1 req/sec монитор, повторяет 429/5xx ограниченно; артефакт отчёта 90 дней. Плановый запуск расписания зависит от нахождения workflow в default branch; `main` не менялся. |
| P2 | LocalBusiness не был/не добавлен | Две локации есть в `company-locations.json`; адрес production в `siteSettings` — 143Е, проверенная карта указывает 143Е/1, режим визита не одинаково раскрыт | Не публикуем LocalBusiness до согласования адреса и условий посещения каждой точки. Organization не содержит неподтверждённого адреса. |
| P2 | Охват тестов метаданными, изображениями и CWV | Статический build включает все sitemap routes и export-asset checks | Полный suite запущен после изменений; field CWV и все медиа требуют отдельной живой проверочной среды. |

## Сохранено из исходника

- Корневой metadata, per-model/article canonical и OG, действующие robots/sitemap route handlers.
- Числа каталога, prices, option price tables, forms/MAX, configurator, PDF, 84 color renders, release policy, page visuals.
- Existing Article/BlogPosting data is represented by Article schema; new owner-review texts kept only under `docs/geo/article-drafts/`.

## Критерии проверки нового output audit

`scripts/check-geo-output.mjs test|production` проверяет весь exported HTML: sitemap coverage, canonical origin/path, test `noindex`, отсутствие noindex у URL из production sitemap, JSON-LD parse, 14 Product/Offer совпадений с видимой базовой ценой, Organization/WebSite/Article/BreadcrumbList, crawler directives и release markers. Дополнительно остаются `npm test`, `npx tsc --noEmit`, `npm run check:static`, price/option/model/PDF/export checks.
