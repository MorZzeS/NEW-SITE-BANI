# BANGER.SU — SEO/GEO проект

Срез проекта: 2026-12-01. Продвигаемый адрес — только `https://banger.su`. Проверочная копия — GitHub Pages `/NEW-SITE-BANI/`; после ревью её владелец вручную переносит на SpaceWeb. Этот проект не выполняет публикацию на SpaceWeb и не меняет `main`.

## Ветка и версии

- Текущая рабочая основа каталога: `work/github-pages-test-20261030` на `07eb46ccf468f48230947fd457fa613e6641f159`.
- `07eb46c` включает владельческие изменения на `64005dc` и является более свежей версией тестового каталога.
- `main` на `d24d05f` содержит старую версию; не переносить оттуда каталог/цены.
- Публичная GitHub Pages на момент проверки сообщает SHA `07eb46c`, тестовый профиль `visual-contacts` и `/NEW-SITE-BANI`.
- Live checks дали разный SHA: старые записи показывают `deb3b2f`, корневой `PROJECT_CONTEXT.md` — `476c604`, более поздний monitor `2026-12-01T18:20:57Z` прочитал `07eb46c`. Состав production deployment нужно независимо подтвердить локально; прошлое утверждение об однозначной версии удалено.
- Текущая рабочая ветка этого продолжения: `codex/geo-ai-current`; новый draft PR направляется в тестовую ветку, не в `main`.
- Последний monitor в этой сессии проверил 69/69 sitemap pages и 40/40 sampled images: HTTP 200; текущий live output до внедрения новых schema/rules дал 12 warnings, 0 errors. Подробности и ограничение доступа — в [baseline](BASELINE.md).
- Production-root build в облачной сессии выполнен только как structural QA с `visual-contacts` profile. Он не включает production заявки/аналитику и не является артефактом для SpaceWeb.

## Навигация

- [MASTER_PLAN](MASTER_PLAN.md), [NEXT_ACTIONS](NEXT_ACTIONS.md), [STATUS](STATUS.md), [TASKS](TASKS.md), [CHANGELOG](CHANGELOG.md), [FINAL_REPORT](FINAL_REPORT.md)
- [База знаний](BRAND_KNOWLEDGE.md), [baseline](BASELINE.md), [SEO-аудит](SEO_AUDIT.md), [GEO-аудит](GEO_AUDIT.md), [источники](SOURCES.md)
- [Стратегия](SEO_GEO_STRATEGY.md), [конкуренты](COMPETITORS.md), [семантика](SEMANTIC_CORE.csv), [50 AI-запросов](AI_SEARCH_QUERIES.md)
- [Мониторинг ИИ](AI_VISIBILITY_MONITORING.md), [журнал проверок](AI_VISIBILITY_LOG.csv), [контент-план](CONTENT_PLAN.md), [черновики статей](article-drafts/)
- [Внешнее продвижение](EXTERNAL_PROMOTION.md), [готовые черновики площадок](external-drafts/), [локальное SEO](LOCAL_SEO.md)
- [Аналитика/KPI](ANALYTICS.md), [пошаговая настройка кабинетов](analytics-setup.md), [действия владельца](OWNER_ACTIONS.md)
- [Материалы для фото](PHOTO_BRIEFS.md), [тесты и мониторинг](monitoring/README.md)
- [Инструкция SpaceWeb](DEPLOYMENT_GUIDE.md), [backup на переносной диск](BACKUP_INSTRUCTIONS.md), [задание локальному Codex](LOCAL_CODEX_HANDOFF.md)

## Обязательные правила

- Источник действующего каталога — только опубликованные модели в `src/data/index.ts` и защищающие их проверки. Сейчас это 14 бань, опубликованных домов нет.
- Не менять утверждённые цены, комплектации, рендеры, цвета, калькулятор, PDF, формы/MAX и дизайн без отдельного основания и проверки.
- Все новые статьи и внешние тексты — drafts до утверждения владельцем. Не придумывать отзывы, сертификаты, наличие, технические сведения, адреса и логистические цены.
- Рендер обозначать рендером. Реальные фото использовать только при известной привязке и согласованных правах.
- Не приравнивать доступ робота, schema или файл к гарантии ранжирования/цитирования ИИ.
- Не запускать GH Pages deployment, слияние или SpaceWeb публикацию в рамках draft PR.
