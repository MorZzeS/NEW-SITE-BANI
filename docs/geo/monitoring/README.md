# История технических и AI-проверок

- `scripts/check-geo-output.mjs` валидирует build output локально и в PR CI.
- `scripts/monitor-production.mjs` — read-only crawler `https://banger.su`: root/status, robots/sitemap, URLs sitemap, canonical/noindex/JSON-LD, product data when release marker exists, bounded image sample. Запросы последовательные, пауза по умолчанию 1 секунду, 429/5xx повторяются не больше двух раз.
- `.github/workflows/geo-pr-check.yml` проверяет тестовую сборку в PR без Pages write/deploy.
- `.github/workflows/monitor-production.yml` создаёт структурированный JSON и GitHub Actions artifact с retention 90 дней; summary попадает в workflow run.

## Ограничение запуска по расписанию

GitHub запускает `schedule` workflow только из default branch. Поскольку `main` запрещено менять, расписание пока не активно, даже если YAML находится в test branch. PR validation работает по событию `pull_request`; расписание будет работать только после отдельного решения владельца разместить workflow в default branch или поменять default branch settings. До этого можно запускать локально `node scripts/monitor-production.mjs`; результат записать вручную после фактического запуска.

Artifacts хранятся ограниченное число дней. После подключения расписания владелец должен решить, нужен ли отдельный отчётный branch/долгосрочное хранение; автоматический bot commit в репозиторий намеренно не добавлен.

AI visibility — отдельный ручной процесс и журнал `../AI_VISIBILITY_LOG.csv`; технический crawl не является AI-answer test.
