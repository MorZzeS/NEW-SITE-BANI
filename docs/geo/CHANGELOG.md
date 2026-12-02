# История изменений GEO-направления

## 2026-12-02 — browser QA и подготовка draft PR

- Headless Chromium прошёл по 14 карточкам; проверены canonical и Product/Breadcrumb JSON-LD, 84 цветовых переключения, 42 проверки responsive ширин и выбор/сброс калькулятора на 13 применимых карточках. Ошибок JavaScript не было.
- Установлено, что legacy calculator visual QA проверяет устаревшие 31 модель/19 строк и прежний mobile order; его срабатывания не подменяют актуальный браузерный прогон.
- После открытия PR CI на чистом runner выявил, что `verify-base-specification.mjs` нуждается в `dist-pages`; workflow переставлен так, чтобы build выполнялся раньше, все проверки сохранены.
- Следующий CI запуск дошёл до PDF QA и обнаружил отсутствующие системные `pdfinfo`/`pdftoppm`; workflow устанавливает `poppler-utils` перед этим тестом.
- Actions run `46832519897` на SHA `c32cccf988ff14a77af164a13e72b6ce1d69a060` прошёл весь workflow: build, npm/TypeScript, catalog, PDF QA и SEO/static/export guards.
- Next dev сервер остановлен; автоматически изменённые `next-env.d.ts` и `tsconfig.json` восстановлены. Generated `output/pdf/`, `tmp/`, `tsconfig.tsbuildinfo` не предназначены для коммита.
- Следующий шаг: commit/push `codex/geo-ai-current`, draft PR к `work/github-pages-test-20261030`; не merge/deploy.

## 2026-12-01 — перенос на актуальный каталожный checkout

- Основа: `work/github-pages-test-20261030` (`07eb46c`), а не устаревший `main` (`d24d05f`) и не PR #2. Ветка продолжения — `codex/geo-ai-current`.
- Добавлены Organization/WebSite, Product/Offer для 14 опубликованных моделей, BreadcrumbList моделей; существующая Article-разметка не удалялась.
- Добавлены раздельные crawler controls для поиска, AI search/user requests и обучения, а также статический guard для test/prod outputs.
- Добавлены PR-only test workflow и read-only монитор production. Публикация страниц из workflow не выполняется.
- Подготовлены 10 owner-review статей, карточки внешних площадок, описание analytics кабинетных настроек, 126 запросов и 15 конкурентов.
- Сохранены все коммерческие источники истины, 84 цветовых варианта, калькулятор, формы, PDF и визуальная система.
- Исправлены устаревшие assertions проверочного скрипта логистики для актуального набора из 49 опций и default exterior finish.
- Оба export режима собраны и прошли SEO/static gates. Production-root build в облачной сессии проверен только с `visual-contacts` профилем.
- Live монитор `2026-12-01T18:20:57Z` вернул 69/69 HTTP 200 и 40/40 checked image 200; зафиксировал 12 ожидаемых GEO/robots предупреждений и 0 ошибок.
- Production SHA сведения из доступных источников расходятся (`476c604` / `deb3b2f` / `07eb46c`); текущий SHA подлежит независимой локальной проверке.
- Никакие кабинеты/площадки не подключались, материалы не публиковались, SpaceWeb/main не менялись.

## 2026-11-30 — базовое GEO направление

- Создан русский комплект исследований и документации, 50 запросов проверки ИИ и системная семантическая разметка.
- Старый PR #2 основан на устаревшем `main`, его код не переносится целиком на текущую ветку.
