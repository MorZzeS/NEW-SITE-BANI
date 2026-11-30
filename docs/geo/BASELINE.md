# Исходное состояние

Дата проверки: 2026-11-30 UTC. Осмотрен `MorZzeS/NEW-SITE-BANI`, `main` на commit `d24d05f` (shallow checkout; история до grafted HEAD локально не представлена). Рабочая ветка этого изменения: `codex/geo-ai-search`.

GitHub API перечисляет семь исходных веток: `main`, `fix/emergency-static-assets-20261124`, `fix/hero-subtitle-remove-20261111`, `prep/banger-unified-20261008`, `work/banger-leads-office-deploy`, `work/github-pages-test-20261030`, `work/pages-root-recovery-20261030`. Не найденной remote ветки `codex/geo-ai-search` на момент проверки не было. Handoff-документ содержит Next.js 14/basePath `NEW-SITE-BANI` и старое состояние deployment, тогда как `package.json` текущего `main` указывает Next.js 15.5.28, а `next.config.js` до правки не имел basePath; считать handoff историческим и перепроверять по checkout.

## Среды и опубликованные копии

- `https://banger.su/`: HTTP 200; текущий ответ имеет title «Мобильные бани под ключ | Бани Герасимов», H1 «Мобильные бани под ключ», `index, follow`, canonical на `https://banger.su/`; sitemap.xml доступен, 69 уникальных URL. robots.txt разрешает общий обход и ссылается на sitemap.
- Production `/katalog/bani` на той же дате описывает 14 моделей серий «Скандинавия» и «Барн»; title подтверждает 14 моделей, цены на странице начинаются с 575 000 ₽; например, модель 4 м показана за 619 200 ₽. Это отличается от локального source: 25 бань + 6 домов, другие серии и цены (в source «Исток 4» — 397 500 ₽). Эти значения — зафиксированный разрыв версий, не предложение заменить production данными репозитория.
- `https://morzzes.github.io/NEW-SITE-BANI/`: HTTP 200; текущий HTML содержит `noindex, nofollow`, canonical на banger.su и ассеты с `/NEW-SITE-BANI/`. robots.txt разрешает обход. Это соответствует тестовому noindex при доступном чтении meta.
- На момент проверки не установлено, какой именно Git commit обслуживают обе внешние копии. Production отвечает через `envoy`, что само по себе не доказывает конкретный origin/CDN/SpaceWeb. Изменять DNS/публикацию нельзя.
- В одном контролируемом sitemap обходе (1 запрос/сек) получен единичный HTTP 503 для статьи `/poleznoe/kak-prinyat-mobilnuyu-banyu`; три отдельные повторы сразу после — HTTP 200. Отмечено как transient; непрерывный серверный сбой не подтверждён.
- Production и checkout — разные коммерческие версии по каталогу/ценам, статьям/legal copy и функциям. До решения владельца нельзя переносить каталог, контакты, комплектации, цены, аналитику или гарантии из одной версии в другую.
- Локальный checkout имеет root static export, GitHub Pages workflow и SpaceWeb PHP backend; в текущей конфигурации `next.config.js` отсутствует `basePath`, хотя развёрнутый тестовый HTML использует `/NEW-SITE-BANI/`. Это source/deployed mismatch.

## Репозиторий

- Next.js 15.5.28, React 18, TypeScript 5.5, статический экспорт в `dist`; route handlers для sitemap и robots.
- `src/data/index.ts`: 25 бань и 6 домов, каталог 31 модель; 31 статья? точное число после локального build: см. `SEO_AUDIT.md`. `scripts/check-static.mjs` тестирует маршруты, 31 модель, 28 планировок, цены и source hashes.
- Корневой metadata задаёт production canonical `https://banger.su`, index/follow, title/description. Sitemap URLs тоже на banger.su.
- В HTML нет JSON-LD на production baseline (проверена главная). Проверка всех маршрутов ожидается в build-audit.
- GitHub Actions публикует только `main` и `workflow_dispatch`, без ручного approval на SpaceWeb. Никаких изменений publication architecture не делается.
- Существующие технические проверки: `npm test` и `npm run check:static`; build проходит. Статический checker baseline: 139 HTML pages, 467 локальных URL, 31 модель, 28 планировок, 0 ошибок; production path audit PASS.

## Непроверено

Нет Google Search Console, Яндекс Вебмастера, Bing Webmaster, Метрики, GitHub Pages deployment SHA/Actions run в этом отчёте. Не проверены реальные логи CDN/WAF и бот-верификация поисковиков; HTTP User-Agent подмена не является доказательством обращения реального робота. Полный crawl динамических интерактивных состояний и Core Web Vitals требуют браузера и полевых данных.
