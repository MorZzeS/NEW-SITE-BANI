# История изменений

## 2026-11-30 — начальный аудит и изоляция

- Создан docs/geo с baseline, аудитами, стратегией, семантикой, контрольными запросами, контентным планом, мониторингом, источниками и operational guides.
- В `SITE_MODE=test` готовится GitHub Pages project path и noindex; production остаётся root mode.
- Добавлена проверка test/production output и CI test validation.
- Добавлен Organization + WebSite JSON-LD без коммерческих claims.
- robots.txt разрешает поисковых роботов по wildcard, запрещает GPTBot и Google-Extended до отдельного решения владельца.
- Не менялись catalogue data, цены, комплектации, изображения, калькулятор, PDF, формы или SpaceWeb.
- Создана ветка `codex/geo-ai-search`, отправлена в GitHub и оформлена как draft PR #2; merge и production deploy не выполнялись.
