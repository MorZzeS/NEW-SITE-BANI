# Статус GEO-проекта

Обновлено: 2026-12-02. Рабочая ветка `codex/geo-ai-current`, исходная точка `work/github-pages-test-20261030` (`07eb46c`). `main` и старый PR #2 не изменялись. SpaceWeb публикаций не было.

## Выполнено

- Перенесены имеющиеся исследования и GEO-документы на актуальный каталожный checkout. Каталог остаётся 14 опубликованных бань, 84 утверждённых цвета, 28 статей; коммерческие данные не изменялись.
- Добавлены `Organization`, `WebSite`, `Product`/`Offer` и BreadcrumbList моделей; существующие Article/BreadcrumbList материалов сохранены.
- Добавлены раздельные robots rules для поисковых роботов, OpenAI user/search, обучения и Google-Extended; test/production output guard проверяет индексацию и canonical.
- Добавлены CI-проверка PR и read-only монитор production с ограничением частоты запросов.
- Подготовлены: 10 черновиков статей, бриф недостающих визуалов, публикационные пакеты площадок, кабинетные инструкции, набор 126 целевых запросов, 15 конкурентов, 50 запросов проверки ИИ и формат отчётности.
- Добавлена проверка, что Product Offer совпадает с видимой базовой ценой; фиктивные отзывы/ratings/availability не добавляются.

## Проверки

- `npm test` — PASS; все входящие в него наборы и backend tests завершились успешно.
- `npx tsc --noEmit` — PASS; production и test Next.js builds также выполнили lint/type checks.
- GitHub Pages build — PASS: 163 HTML, 69 sitemap URL, 14 Product/Offer, 162 Organization и WebSite экземпляра, 56 Article и 70 BreadcrumbList; test `noindex`/production canonical проверены.
- Production-root structural build — PASS: 163 HTML, 69 sitemap URL, 14 Product/Offer; в `dist` нет noindex на sitemap URLs.
- `check:static`: Pages — 163 страницы / 491 локальный URL / 0 ошибок; production — 163 / 490 / 0 ошибок. Export assets: оба режима 124 проверенных ссылки, 0 отсутствующих файлов.
- Price/catalog/options: 14 утверждённых цен без расхождений; 84/84 цветовых варианта; тесты калькулятора, комплектаций, PDF и контроль 31 модели пройдены.
- Article covers: 28/28. PDF QA: PASS; отдельный PDF/layout sweep обработал 31 модель.
- Production монитор `2026-12-01T18:20:57Z`: 69/69 страниц HTTP 200 и canonical OK; 40/40 проверенных изображений HTTP 200; 0 ошибок, 12 предупреждений (на текущей production версии нет добавляемых robots rules и JSON-LD).
- Headless browser QA актуальных карточек: все 14 опубликованных маршрутов ответили HTTP 200; Product/Breadcrumb JSON-LD и canonical присутствуют. Проверены 84/84 смены цвета с загрузкой изображения, 42 viewport-проверки (1440/768/390 px) без горизонтального overflow, и выбор/сброс цены на 13/13 карточках с калькулятором. Для `barn-premium` отсутствие калькулятора предусмотрено конфигурацией. Ошибок browser runtime и console не было.
- Первый GitHub Actions run выявил, что `verify-base-specification.mjs` запускался до генерации `dist-pages`; build перенесён перед экспорт-зависимыми проверками без отключения тестов.
- Второй run обнаружил отсутствующие на Ubuntu `pdfinfo`/`pdftoppm`; workflow устанавливает `poppler-utils` перед PDF QA.
- Исправленный run `46832519897` на SHA `c32cccf988ff14a77af164a13e72b6ce1d69a060` завершился **success**: прошли build, `npm test`, TypeScript, модельные/ценовые проверки, PDF QA, static audit, GEO output и export assets.
- Legacy `scripts/calculator-visual-qa/qa.mjs` не является текущим oracle: он проверяет 31 модель, старые 19 строк опций и прежний mobile order. Его 411 срабатываний не трактуются как дефекты новой версии; актуальные маршруты и сценарии проверены отдельно.

## Обязательные ограничения текущей проверки

- Production build сделан без production env flags: `release.json` имеет безопасный `visual-contacts` профиль, формы онлайн-заявки и аналитика выключены. Это структурная проверка `dist`, не артефакт для SpaceWeb.
- Browser QA выполнен автоматически в headless Chromium; полный ручной просмотр скриншотов всей матрицы не выполнялся.
- Production SHA в старых материалах расходится (`476c604`, `deb3b2f`); более поздний монитор прочитал `07eb46c`, но повторный внешний запрос позднее получил ECONNREFUSED. Требуется локальная перепроверка состава опубликованного артефакта.
- Реальные кабинеты поиска, WAF/SpaceWeb logs, CWV, ответы ИИ, CRM и продажи в облачной сессии недоступны.

## Требуется от владельца

- Подтвердить точные публичные email, адреса `143Е` / `143Е/1`, часы приёма, географию и условия доставки.
- Решить доступ для `Google-Extended` (он влияет и на Gemini grounding, и на использование Google для обучения) и `GPTBot`.
- Просмотреть черновики коммерческих/технических текстов и фото-брифы.
- Дать отдельное согласование на будущий перенос после успешного тестирования и локального backup на переносной диск.
- Подключить/назначить роли в поисковых кабинетах; ни один кабинет не подключался из этой сессии.

## Следующий шаг

Draft PR #3 открыт: https://github.com/MorZzeS/NEW-SITE-BANI/pull/3, base `work/github-pages-test-20261030`, head `codex/geo-ai-current`. Последний проверенный implementation/workflow commit `c32cccf988ff14a77af164a13e72b6ce1d69a060` прошёл Actions run `46832519897`. Ожидается только владелец-ревью; не выполнять merge, Pages deploy или SpaceWeb publication.
