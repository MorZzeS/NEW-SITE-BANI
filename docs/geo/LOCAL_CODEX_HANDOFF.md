# Задание локальному Codex для BANGER.SU

Этот файл описывает будущую передачу. Публикация на SpaceWeb в текущей облачной сессии не выполнялась и не разрешена до отдельного согласования.

## 1. Получить актуальный код

- Получить `MorZzeS/NEW-SITE-BANI`, fetch всех веток и открыть текущую ветку `codex/geo-ai-current`/новый draft PR.
- Сверить базу PR: `work/github-pages-test-20261030` на `07eb46c` или более свежем owner-approved test commit. Не брать `main d24d05f` и не cherry-pick-ить старый PR #2 целиком.
- Проверить `git status`, commit list, `TASK_PROGRESS.md`, `docs/geo/STATUS.md`, `docs/geo/NEXT_ACTIONS.md` и решения владельца.
- Не merge-ить в `main`; не изменять GH Pages/SpaceWeb settings и DNS без отдельного поручения.

## 2. Сверить изменения и функции

- `git diff <test-base>...HEAD`; подтвердить, что source catalog, approved model prices, options, 84 color renders, calculator, PDF, forms/MAX/backend, release policy и brand design не изменены.
- Выполнить `npm ci`, `npm test`, `npx tsc --noEmit`, approved catalog/price/option/PDF/export gates из `PROJECT_CONTEXT.md`.
- Test: `BANGER_GITHUB_PAGES=true npm run build`, затем `npm run check:static` и `node scripts/check-geo-output.mjs test`.
- Production: unset `BANGER_GITHUB_PAGES`, собрать обычный `npm run build`, `npm run check:static`, `node scripts/check-geo-output.mjs production`. При production-релизе сохранить существующий online-leads профиль/контракт; не использовать визуальный test artifact.
- Облачная structural production-сборка для этого PR была выполнена без утверждённого lead-documents archive/env и поэтому получилась в профиле `visual-contacts` с формами/аналитикой выключенными. Она годится только для проверки каноникал/robots/schema и не является deploy artifact. Локальный Codex должен повторить сборку в подтверждённом `online-leads` профиле и сверить `dist/release.json` до подготовки SpaceWeb overlay.
- Полностью повторить мобильную проверку и критические сценарии: 14 моделей, цены, шесть цветов на карточку, калькулятор, опции, PDF, gallery/lightbox, контакты, статьи, ссылки и внутренний noindex/canonical. Не отправлять test заявки.

## 3. Backup на переносной диск

Перед будущим production transfer владелец/локальный Codex подключает переносной диск, подтверждает mount/drive letter и свободное место. Сохранить production backup **только на этом диске**, затем проверить архив распаковкой и SHA-256 manifest по `BACKUP_INSTRUCTIONS.md`. Облачный Codex копию не создавал. Не сохранять backup на SpaceWeb, GitHub, Desktop или облачную папку.

## 4. Подготовить production сборку

- Выполнять только после отдельного решения владельца о переносе и после синхронизации production с test PR.
- Убедиться, что `BANGER_GITHUB_PAGES` unset; production basePath пустой и canonical/sitemap ведут на `https://banger.su`.
- Использовать одобренные production env flags с сохранением `online-leads`, Метрики opt-in и backend контракта; не раскрывать значения секретов.
- Собрать чистую статику, сверить release SHA, `release.json`, noindex/canonical/robots/sitemap, Product schema и exact approved price maps.
- Сформировать ограниченный overlay по существующей SpaceWeb схеме; не включать backend credentials, `leads.php`, MySQL, `.htaccess` или серверные конфиги без отдельной инструкции.

## 5. Перенос после согласования

- Перенос выполняет владелец/локальный Codex через существующий авторизованный workflow SpaceWeb, только если он отдельно разрешил публикацию.
- Не хранить резервные копии на хостинге; не менять DNS, PHP/MySQL, Cron или приватные настройки.
- После загрузки сверить имя/размер/SHA, проверить HTTPS, release SHA, robots, sitemap, canonicals, 14 моделей, формы в production, изображения, калькулятор и PDF.
- Запустить умеренный production crawl 1 req/sec и сохранить отчёт. При ошибке — остановить шаги, откатить от переносного диска и проверить серверные логи.

## 6. Кабинеты поиска

Настроить Яндекс Вебмастер/Метрику/Бизнес, Google Search Console и Bing Webmaster по `analytics-setup.md`. Проверку владения выполнить owner account/DNS/HTML; credentials/tokens не передавать в репозиторий. Алису мониторить вручную через фактические ответы и сохранять только наблюдённые результаты.
