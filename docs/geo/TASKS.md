# Реестр задач

## Выполнено в текущем продолжении

- Сверены `64005dc`, актуальный commit `07eb46c`, тестовая ветка, устаревший `main` и старый PR #2. Текущая рабочая ветка основана на актуальной тестовой каталожной версии.
- Подтверждены 14 опубликованных моделей, 84 утверждённых цвета, цены от 27.11 и сохранность source catalog/options.
- Реализованы Organization/WebSite, Product/Offer и Product BreadcrumbList. Existing Article schema и canonical сохранены.
- Реализована crawler policy с отдельным доступом поиску/ответам и закрытыми GPTBot/Google-Extended до решения владельца.
- Добавлены статические output guards для production и GitHub Pages; добавлены PR-only QA workflow и read-only technical monitor.
- Подготовлены документы `docs/geo`, 126 строк семантического ядра, 15 конкурентов, 50 запросов мониторинга, 10 редакционных черновиков, платформенные материалы и owner actions.
- Исправлены устаревшие assertions в `check-logistics-integration.mjs`: 49 действующих опций, default exterior finish и три owner-approved finish additions теперь отражены в проверке; коммерческие данные не изменялись.
- Проверен production snapshot: 69 sitemap URL, 69/69 HTTP 200 и canonical OK, 40/40 sampled images HTTP 200; 12 предупреждений, 0 ошибок. Полный текст в локальном monitor result во время задачи; summary записан в `BASELINE.md`.
- Headless browser QA: 14/14 актуальных карточек HTTP 200 с canonical/Product/Breadcrumb данными; 84/84 смены цвета, 42 проверки responsive ширин без overflow, калькулятор выбора/сброса — 13/13 применимых карточек; 0 JS runtime/console ошибок.
- GitHub Actions выявил и помог исправить зависимость от локального `dist-pages`: build перенесён перед проверками, которые читают HTML export; следующий run прошёл эту часть.
- Чистому Ubuntu runner также не хватало `pdfinfo` и `pdftoppm`; добавлена установка `poppler-utils` перед PDF-тестом без его пропуска или ослабления. Следующий CI должен подтвердить полный проход.

## Пройдены

- `npm test` и `npx tsc --noEmit`.
- Test build: `BANGER_GITHUB_PAGES=true ... npm run build`; `BANGER_GITHUB_PAGES=true npm run check:static`; `node scripts/check-geo-output.mjs test`.
- Production-root structural build: `env -u BANGER_GITHUB_PAGES npm run build`; `npm run check:static`; `node scripts/check-geo-output.mjs production`.
- `verify-price-update.mjs`, `verify-production-catalog-unchanged.mjs`, `check-approved-option-calculations.mjs`, `verify-base-specification.mjs`, `verify-editorial-import.mjs`, `verify-article-covers.py`, `check-model-option-calculator.mjs`, `check-catalog-budget-filters.mjs`, `verify-equipment-configurator.mjs`, `check-model-seo-descriptions.mjs`, `verify-option-visual-assets.mjs`, `check-logistics-integration.mjs`, `model-pdf-redesign-qa.mjs`, `check-visual-release.mjs`, `check-export-assets.mjs`.
- `git diff --check` повторить после этой финальной документационной правки и перед commit.

## PR открыт; остаётся завершить

- Зафиксировать итоговый scope QA: headless проверки пройдены; ручной просмотр всей screenshot matrix не выполнялся.
- Обновить `STATUS.md`/`FINAL_REPORT.md` итогом browser QA и последнего production monitor.
- Оставить generated `output/pdf/`, `tmp/` и `tsconfig.tsbuildinfo` вне Git; восстановить автоматически отредактированные `next-env.d.ts` и `tsconfig.json` (выполнено).
- Проверить `git diff --check`, список изменённых файлов и отсутствие изменений каталога/цен/options/images/backend.
- Draft PR #3 открыт к `work/github-pages-test-20261030`; дождаться завершения Actions и обновить ссылки/SHA в итоговом отчёте. Старый PR #2 и `main` не затронуты.

## Требует владельца / внешнего доступа

- Сверить текущий production artifact SHA: старые документы и монитор содержат разные SHA; прямой повторный запрос из облака был недоступен.
- Сверить адрес, email, режим визита и условия доставки; решить Google-Extended/GPTBot policy.
- Доступы/права к Яндекс Вебмастеру, Метрике, Яндекс Бизнесу, GSC и Bing; подтвердить данные кабинетов.
- Подтвердить коммерческие статьи, визуалы, внешние карточки, адреса и юридические claims до публикации.
- Для будущего SpaceWeb переноса локальный Codex должен создать backup на переносном диске и получить отдельное согласование владельца.

## Заблокировано / не выполнялось

- Не выполнены production publish, merge, изменение `main`, регистрация профилей или внешние публикации.
- AI response checks не проводились; `AI_VISIBILITY_LOG.csv` не содержит фиктивных результатов.
- Нет доступа к WAF/host logs, CRM, live Core Web Vitals или переносному диску.
- Read-only scheduled workflow не активируется из feature branch, пока workflow не присутствует в default branch; `main` не менялся.
