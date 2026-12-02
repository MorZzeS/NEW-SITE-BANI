# Инструкция для будущего переноса на SpaceWeb

Никакой публикации на SpaceWeb в этой сессии не было. Передача возможна только локальным Codex/владельцем после отдельного согласования.

1. Получить актуальный approved test branch/PR, проверить текущий HEAD и чистый `git status`. Не собирать `main d24d05f`; не переносить старый PR #2.
2. Сверить catalog/price/options guards. Сделать и проверить production backup на переносном диске по `BACKUP_INSTRUCTIONS.md`; копию хранить только на диске пользователя.
3. Test build: `BANGER_GITHUB_PAGES=true npm run build` → `npm run check:static` → `node scripts/check-geo-output.mjs test`. Этот `dist-pages` не переносить.
4. Production build: unset `BANGER_GITHUB_PAGES`, использовать утверждённые production env flags и `npm run build` → `npm run check:static` → `node scripts/check-geo-output.mjs production`. Сохранить online-leads профиль/endpoint, если владелец не дал отдельного решения. Не раскрывать env values.
5. Проверить `dist/release.json` (пустой basePath, свежий SHA, актуальный lead/analytics profile), production root canonical, отсутствие noindex на sitemap URLs, robots, sitemap и 14 Product/Offer страниц.
6. Сверить конкретный overlay с текущей ручной схемой. Не заменять `.htaccess`, PHP/MySQL/MAX handler, private credentials, DNS или server settings; не менять схему публикации без отдельного согласования.
7. Перенос выполняется только владельцем/локальным Codex через существующий SpaceWeb workflow. После загрузки проверить hostname/size/SHA, HTTPS, 14 моделей, цены, формы, калькулятор, цвета, рендеры и PDF.
8. Выполнить один умеренный crawl (`node scripts/monitor-production.mjs`, 1 req/sec) и сохранить отчёт. При ошибке прекратить дальнейший перенос, выполнить согласованный откат от переносного диска и проверить logs.

Backup на SpaceWeb запрещён. Cloud Codex не подтверждает наличие portable backup или публикацию.
