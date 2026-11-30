# Продвижение BANGER.SU: SEO, GEO и AEO

Состояние направления на 2026-11-30. Единственный сайт для продвижения — `https://banger.su`. Проверочная копия собирается отдельно и публикуется GitHub Pages по адресу `https://morzzes.github.io/NEW-SITE-BANI/`; после проверки владелец вручную переносит production-сборку на SpaceWeb. Автопубликация на SpaceWeb отсутствует.

## Навигация

- [STATUS](STATUS.md), [TASKS](TASKS.md), [CHANGELOG](CHANGELOG.md), [FINAL_REPORT](FINAL_REPORT.md)
- [База знаний](BRAND_KNOWLEDGE.md), [исходный baseline](BASELINE.md), [технический аудит](SEO_AUDIT.md), [GEO-аудит](GEO_AUDIT.md)
- [Стратегия](SEO_GEO_STRATEGY.md), [конкуренты](COMPETITORS.md), [семантика](SEMANTIC_CORE.csv), [контрольные вопросы](AI_SEARCH_QUERIES.md)
- [Мониторинг ИИ](AI_VISIBILITY_MONITORING.md), [контент](CONTENT_PLAN.md), [локальное SEO](LOCAL_SEO.md), [внешнее продвижение](EXTERNAL_PROMOTION.md)
- [Аналитика](ANALYTICS.md), [источники](SOURCES.md), [действия владельца](OWNER_ACTIONS.md)
- [Публикация на SpaceWeb](DEPLOYMENT_GUIDE.md), [резервная копия на переносной диск](BACKUP_INSTRUCTIONS.md)

## Принципы

Подтверждённые сведения берутся из действующего каталога, юридических страниц и официальных материалов владельца. Текущие числа каталога, адреса и цены не считаются гарантией неизменности. Не добавлять отзывы, рейтинги, характеристики, гарантию, географию и цены без первичного подтверждения. Не считать попадание в ответы ИИ гарантируемым результатом. Любые новые технические или коммерческие статьи остаются на согласование владельцу.

## Среда

`SITE_MODE=test` — GitHub Pages, путь `/NEW-SITE-BANI`, страницы получают `noindex`; проверка выполняется без отправки изменений в production. Обычная production-сборка для SpaceWeb: без `SITE_MODE=test` (по умолчанию production), корень домена, canonical/sitemap на `banger.su`. Перед публикацией проверить этот режим по `DEPLOYMENT_GUIDE.md`.
