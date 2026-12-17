## 17.12.2026. Сохранение рекламных меток при переходе через /katalog

В проверке на версии 615f15b прямой вход на /katalog/bani сохранял метки, а /katalog перенаправлял на адрес без параметров. В этой ветке переход и запасная ссылка передают только yclid и пять разрешённых UTM. Счётчик пропускает промежуточную страницу. Добавлена проверка в scripts/analytics-consent.test.mjs. После сборки проверить первый просмотр с сохранённым и отложенным согласием, а также отказ. Публикация в рамках этой задачи не выполнялась.

## 17.12.2026. Метки первого просмотра в Яндекс Метрике

В первый просмотр после согласия добавлены yclid и пять UTM-меток из входящей ссылки. Сохранены маскировка карточек и чистые адреса следующих переходов. Уточнено описание на /privacy. В Chrome проверены запросы /watch/111684946, отложенное согласие, отказ, переходы при задержке счётчика и lead_success с имитацией ответа сервера. TypeScript, тесты, сборка и статическая проверка прошли. До публикации сверить с владельцем отдельную архивную редакцию /politika, в которой аналитика указана как отключённая.

## 14.12.2026 — Доступность главной и страницы «О компании»

Локально исправлены заголовки подвала, подписи Telegram, маршрутов и кнопки cookie. В светлой теме текст кнопки стал белым. Lighthouse показал 100 из 100 за доступность обеих страниц на телефоне и компьютере. Сборка, проверка статических страниц и тесты прошли. После публикации стоит повторить замер с включённой аналитикой.

## 08.12.2026 — LiteHost staging статическая часть опубликована

- Развёрнута сборка commit 4b76a445fe1639e1d407a9b3b7aa54d426c27774 на публичном https://ramzolotnik.ru/, без Basic Auth; SpaceWeb, основные домены и DNS не менялись.
- Исходный staging ZIP на D: D:\Максим\Memory\Projects\BANGER.SU\Work\2026-12-08-LiteHost-Migration\static-stage-4b76a44\BANGER_LITEHOST_STAGING_4b76a44.zip; 367,724,350 bytes; SHA256 425F4B59D46C8BF8C26CD7092CDAB6264EFDFE3566639DE44B527CA0E5BDD74D; 1,112 entries.
- В ISPmanager подтверждены успешная загрузка 350.69 MB и распаковка в /www/ramzolotnik.ru; файл-лист содержит сайт и .htaccess. Local archive remains on D:. Host ZIP отвечает 403 по HEAD; не публичен.
- Проверка статического этапа: / отвечает 200; X-Robots-Tag: noindex, nofollow, noarchive, X-Content-Type-Options: nosniff; /leads.php отвечает 403 (все PHP намеренно закрыты); robots.txt разрешает обход для чтения noindex. Главная, каталог, популярные модели, статьи и контакты присутствуют. /sitemap.xml HEAD запрос истёк, статус не подтверждён.
- Публичные формы, PHP endpoint, счётчики, CRON и MAX пока не включены. В панели расписаний ранее было 0 задач. База hiadpojw_bangerstage импортирована; перед worker нужно проверить только агрегаты environment/state, чтобы не отправить исторические записи. Содержимое клиентских строк не читать.
- PHP-конфигурация config.php отсутствует; текущий .htaccess блокирует любой PHP. DB пароль и закрытые параметры MAX должны попасть только в private config, не в чат. document_archive_contract_verified=false по текущему коду: legal snapshots/pinned hashes и обязательные readiness-аттестации пока не подтверждены. Web PHP/extensions/TLS egress/CLI cron runtime требуют фактической проверки.
- Следующие блокеры владельца: установить TEST пароль текущему LiteHost DB пользователю и без передачи в чат внести его только в закрытый config.php; внести существующий MAX bot token/recipient в тот же private config для одной маркированной тестовой отправки; подтвердить точную approved document bundle/hash и необходимые readiness-attestations.
- Продолжение: настроить private sibling directory вне document root; проверить и применить backend только после Security/Legal review; разрешить в .htaccess исключительно необходимые leads.php, model-views.php и metrika-stats.php после отдельного теста. Настроить тестовую очередь/CRON для environment TEST и не обрабатывать PRODUCTION; один контрольный лид только после закрытия блокеров.

## 08.12.2026 — восстановленный штатный upload flow ISPmanager

- Причина прошлых неудач была в неверном предположении: file chooser создаёт отдельный нативный Windows-диалог, поэтому он отсутствует в AX-дереве вкладки браузера и waitForEvent('filechooser') может не отдать событие.
- Проверенный безопасный способ: получить открытое окно Chrome через Computer Use; вызвать getAXState() у app/window; в нативном диалоге найти поле Имя файла; setValue(index, абсолютный путь к ZIP); повторно прочитать состояние и сверить полный путь; pressKey("ENTER"); в панели ISPmanager сверить имя и размер; нажать Ok; дождаться 100% и Загрузка завершена, затем подтвердить файл в целевом webroot; штатно распаковать и проверить файлы/публичную страницу.
- В ходе этого прохода архив 4b76a44 загружен и распакован без изменения разрешений Chrome, CDP или обхода защиты. Скрипт CMD только запускает Chrome; он не является механизмом выбора файла.
- Не путать системный диалог Открытие с Сохранение; при неоднозначной форме не нажимать подтверждение, обновить AX-состояние и проверить название кнопок/поля.

## Результат тестовой публикации — 27.11.2026

- Тестовый GitHub Pages обновлён до `64005dcaa2f70ab8645f55ebfc72cccb1f977661`.
- GitHub Actions run 76 завершился успешно: https://github.com/MorZzeS/NEW-SITE-BANI/actions/runs/46052877313
- Live `release.json`, главная, `/katalog/bani.html`, `/banya/skandinaviya-start-6.html`, `/poleznoe.html` и цветовой файл BG-09 отвечают HTTP 200. Опубликованный SHA совпадает.
- Предпросмотр: https://morzzes.github.io/NEW-SITE-BANI/
- В Pages отключены заявки, счётчики просмотров, Метрика, Вебвизор и аналитические карты. SpaceWeb/production/DNS не менялись.
- Следующий шаг владельца: визуальная проверка через ChatGPT Browser. Проверить главную и каталог, внутренний выбор цветов в модели, BG-20 (825 000 ₽ как база, допы отдельно), калькулятор/отделки/RAL, PDF, статьи, мобильную ширину 390 px и DAY/NIGHT. Форму не отправлять: тестовая Pages не принимает заявки.
- Карта не менялась: рекламная карточка внутри iframe Яндекса остаётся; её нельзя скрыть CSS сайта.
# Текущая точка продолжения — 27.11.2026

Последнее поручение: цветовые варианты должны показываться только после входа на страницу модели; владелец прислал окончательные цены для карточек.

## Готово локально
- Переключатель цветов перенесён с каталожных карточек в галерею страницы модели; сохранены галерея фото/планировок и увеличенный просмотр.
- 14 опубликованных моделей показывают по шесть вариантов цвета (84 утверждённых WebP). В каталоге цветовых контролов нет.
- Все 14 новых цен установлены в `priceFrom`; таблица и пояснение: `docs/catalog-card-prices-20261127.md`. Из-за общего источника цены совпадают в каталоге, на странице модели, в калькуляторе, заявке и PDF.
- БГ-18: базовая 619 000 ₽; пол +20 600 ₽ и два шпроса +17 800 ₽; пример всего 657 400 ₽. Новое уточнение владельца: БГ-20 (Скандинавия 7 С-Д) — 825 000 ₽ за базовую комплектацию; прежние улучшения выбираются отдельно и прибавляются к этой цене. Увеличение на 20 см — +44 000 ₽, парящий полок — +12 000 ₽; опции без подтверждённой цены/совместимости остаются с пометкой согласования.
- Яндекс-рекламу в iframe нельзя удалить стилями сайта. Бесплатный вариант на OpenStreetMap возможен без рекламных карточек, но перед заменой требуется проверить и обновить юридическое описание передачи технических данных и принять отсутствие SLA публичного tile-сервиса; в этой сессии карту пока не менял.
- PASS: `npm test`, TypeScript, GH Pages build, `check:static` в Pages-профиле (163 HTML / 474 URL), export assets (124/124), release-safety, полный калькуляторный gate (31/31 страниц; 31×48 комбинаций), base-spec (31 модели / PDF-листа), 28/28 обложек статей, PDF (14 сценариев + 31 модель), цены 14/14 карточек+страниц+калькуляторов, цвета 84/84 в Chromium.
- PDF для БГ-18 визуально проверен: в коммерческом предложении видны пол 20 600 ₽, два шпроса 17 800 ₽, база 619 000 ₽ и ИТОГО 657 400 ₽ без обрезаний.
- Скриншоты цветового выбора DAY/NIGHT на Desktop/Mobile и BG-28 lightbox: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-27\Implementation-articles-catalog\qa-final-audit\color-picker-inside-model-2026-11-27`.

## Следующий шаг
Проверить `git diff`, убедиться, что секретов нет, создать отдельный commit и отправить fast-forward push только в `origin/work/github-pages-test-20261030`. Дождаться GitHub Actions, проверить SHA в `release.json`, 163 HTML + 84 изображения по HTTP и фактическое переключение цвета на GH Pages. После публикации обновить этот файл и Memory фактическим SHA и результатом. SpaceWeb, production, main/master, DNS, PHP/MySQL и настоящие заявки не трогать.

## Ограничение
WebKit не доступен в установленной среде; Chromium проверен. Pages-preview пока содержит предыдущий commit `2acdc90`; локальный кандидат ещё не опубликован.

---

# Историческая точка продолжения — 27.11.2026

## Текущий статус
На локальной тестовой ветке codex/2026-11-27-articles-catalog-implementation (HEAD deb3b2f) получен архив «Рендеры наших бань.zip». Добавлены недостающие 24 варианта цвета BG-09—BG-12; каталог теперь содержит 84 варианта для 14 опубликованных моделей, по шесть на модель. Предыдущие 60 исходников не заменялись.

24 новых PNG преобразованы в WebP quality 88, effort 6; разрешение каждого исходника 2752×1536 сохранено, без кадрирования, изменения пропорций или цветокоррекции. Входной объём — 177 554 151 байт, WebP — 22 045 162 байта (сжатие 87,6%). Исходники, их SHA-256, список файлов и контакт-листы хранятся в D:/Максим/Memory/Projects/BANGER.SU/Work/2026-11-27/Implementation-articles-catalog/qa-final-audit/incoming-renders-2026-11-27.

Визуальная сверка контакт-листов подтвердила, что внутри каждой шестёрки совпадают общий силуэт, крыша, проёмы и расположение дверей/окон; варианты различаются отделкой/цветом. Это не инженерная проверка по чертежам. Независимая read-only проверка PASS: проверены hashes/размеры 24 PNG и 24 WebP, корректность 84 записей и переключения; в Chromium все 84 swatch сопоставлены точным URL модели и цвета. Замечаний, блокирующих эти рендеры, нет.

## Проверки текущего этапа
- npm test — PASS; включая 28 статей и каталог: 84 варианта, все 14 опубликованных бань имеют 6 swatches.
- npx tsc --noEmit — PASS.
- npm run build — PASS: статический экспорт 163 HTML, 125 ссылок на ресурсы, пропусков нет.
- npm run check:static — PASS: 163 страниц, 474 локальных URL, 31 модель, 28 планировок, 549 файлов production path audit.
- Изолированный Chromium — PASS: 84/84 переключения на 14 карточках; DAY/NIGHT при 1440 px и 390 px; JS exceptions 0, мобильный overflow 0. Свидетельства: qa-final-audit/incoming-renders-2026-11-27/chromium-smoke-renders-exact-results.json и screenshots-renders-exact-20261127/.
- Общие ограничения остаются: PHP/MySQL hosting runtime и миграция не тестировались, WebKit недоступен, достоверные картинки наружных отделок ещё ожидаются, настройка access logs SpaceWeb аккаунта неизвестна.

Изменения не закоммичены и не опубликованы. GitHub, SpaceWeb, production, база, DNS и MAX не менялись. Новые 24 изображения взяты из комплекта владельца; остальные JPEG/PNG архива в публичную сборку не импортировались. Точка продолжения: получить достоверные изображения трёх вариантов фасадной отделки; завершить PHP/MySQL staging и проверку access logs для счётчика; повторить WebKit, когда он доступен. До закрытия оставшихся release gates не публиковать.

## Рабочий стол
Удаление C:/Users/maxto/Desktop/НОВЫЙ САЙТ ранее было отклонено политикой среды; обход не выполнялся. 74 обычных файла каталожной презентации и QA-рендеров сохранены с SHA-256 проверкой в D:/Максим/Memory/Projects/BANGER.SU/Work/2026-11-27/Desktop-cleanup/BANGER_Catalog_Refresh_2026-11-16. Исходная desktop-папка ранее оставалась; пользователь запрещал размещать там новые рабочие материалы.


## Историческая задача — обновление комплекта «Полезное» и рабочий процесс SpaceWeb (26.11.2026)

- Рабочая база: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-24\Emergency-recovery\worktree`; ветка `fix/emergency-static-assets-20261124`, базовый HEAD `2a23ae0ba64f48904f05bb183cb02e1584be24e0`. Неиспользуемые `output/pdf/`, `tmp/`, `tsconfig.tsbuildinfo` не трогать и не коммитить.
- В коде оставлено ровно 28 уникальных статей, URL не изменялись. Удалён старый appended-блок с семью дубликатами. Сохранены шесть утверждённых обложек; 27 исходных визуалов пакета скопированы byte-for-byte. Для статьи о производстве создана отдельная нейтральная 3D-визуализация после прямого разрешения владельца; подпись не выдаёт её за фото заказа или техчертёж.
- «pochemu-karkasnaya-banya» теперь «Как устроена каркасная баня BANGER: от производства до готового изделия». Данные содержат 10 этапов без неподтверждённых размеров/узлов. Из двух предоставленных статей убраны явные упоминания ROCKWOOL по действующему правилу проекта; базовый ISOVER/URSA 100 мм оставлен. URL прежние.
- Статьи, список, metadata, адаптивные темы, контент-ограничитель HTML и увеличиваемые иллюстрации подготовлены. Индивидуальный отчёт по 28 материалам: `docs/editorial-assets/2026-11-26/editorial-audit.md`; исходные редакционные данные и SHA manifest находятся рядом.
- Проверки PASS: `npm test`; `npm run check:articles`; `npm run check:static` (163 pages/416 URLs); `npx tsc --noEmit`; `npm run build` для SpaceWeb и `BANGER_GITHUB_PAGES=true npm run build` для GitHub Pages (163 HTML/124 assets, missing=0). Локальная визуальная проверка: 1440 и 390px, DAY/NIGHT, нет overflow; диалог изображения работает клавиатурой.
- **Перед публикацией в работе обязательные ревью Legal RU, Security Auditor, QA Tester.** Тестовую GitHub Pages и SpaceWeb пока не обновляли; коммита ещё нет. После ответов устранить подтверждённые дефекты, сделать только целевые повторные проверки, зафиксировать отдельный коммит, обновить тестовую ветку GitHub и проверить Actions; затем упаковать релиз, загрузить через SpaceWeb File Manager, сверить имя/размер/SHA и опубликовать на SpaceWeb.
- Восстановление Chrome: `C:\Users\maxto\Desktop\BANGER_Chrome_Audit.cmd`, профиль `Chrome-SpaceWeb-Audit`, CDP 9222 на loopback. Через Chrome extension текущей сессии проверена авторизованная панель. В File Manager `iframe#file-manager-frame` штатный `input[type=file]` и chooser успешно обнаружены; реальный файл пока не выбран и передача ещё не доказана. Историческую блокировку отдельного системного picker нельзя приписать Google/Chrome: факт не подтверждён. Не менять защитные настройки; перед публикацией проверить поддерживаемый chooser API и контрольный SHA загруженного файла.

## Историческая точка — 13.11.2026

> Последний production-релиз — `476c604a96a69f6e344ea298bc0553788df08dd1`: точечные исправления гарантии, установки, SEO и sitemap опубликованы на SpaceWeb и проверены. Live 16 браузерных сценариев PASS; 31 модель / 93 SEO-тега и 74 URL sitemap PASS. Онлайн-формы включены, серверная обработка не менялась; погода выключена. Текущая задача завершена. Более ранние записи ниже — история.

## Выполнено локально

- Изучено ТЗ `BANGER_SU_TZ_Codex_SpaceWeb_12-11-2026.docx`; создана отдельная ветка `work/spaceweb-refresh-20261112` от `27948c7ff58157d6da36cbf1a04854dff051c337`.
- Обновлены главная, сведения о моделях, базовая спецификация, логистика, опции, бюджетные фильтры, страницы доставки/гарантии/оплаты, SEO и PDF-контракт. Состав моделей/цены домов не расширять предположениями.
- Добавлен контроль согласованных опций/цен; `verify-price-update` проверяет 31 модель и 39 платных опций; текущая опция монтажа — отдельный расчёт 300 000 ₽, без двойного учёта разгрузки краном.
- `npm run build` пройден после последних изменений: 142 статические страницы, включая 31 модель и 31 лист модели. Профиль — `visual-contacts`; погода выключена. This profile cannot replace active production online forms.
- Ранее на этой точке проходили `npm test`, `check:static`, TypeScript и адресные калькуляторные/логистические тесты; после исправления визуального QA их нужно повторить до финального результата.
- Созданы эти файлы постоянного контекста; существующие правила об утверждённых визуалах в `AGENTS.md` сохранены.
- Финальный browser QA завершён: 28 реальных скриншотов главной и моделей BG-01/BG-24/BG-31, 1440/390 px, DAY/NIGHT; `visual-qa.json` PASS, горизонтального переполнения, сломанных изображений и browser errors нет. Повторные снимки BG-24 подтверждают, что модельное фото отображается.
- PDF QA PASS: 5 сценариев (база — 2 стр.; 1 опция — 2; 5 опций — 2; 12 опций — 3; логистика и длинный адрес — 2), все страницы отрендерены в PNG и визуально просмотрены. Sweep 31 модели (25 бань/6 домов) подтвердил характеристики, опции и цены. 12-я опция добавляет третью страницу без обрезки; исходная версия уже помещалась в 2 страницы.

## Сейчас в работе

- Скриншоты: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\SpaceWeb-TZ\screenshots-final`; PDF/рендеры: `...\pdf-qa\pdf` и `...\pdf-rendered`.
- Legal RU и Security Auditor завершили review; найдены блокеры production, перечисленные ниже. QA reviewer независимо подтвердил, что текущая сборка отключит формы.

## Осталось

1. Исправить или убрать неподтверждённые публичные коммерческие claims для production: 12-месячную гарантию, монтаж 300 000 ₽/его объём, фактические способы оплаты/KKT.
2. Сохранить активные production-формы/MAX: текущий `dist/release.json` — `visual-contacts`, `onlineLeads:false`; публикация выключит подтверждённые формы. Интегрировать действующий production профиль/контракт и повторить release gate.
3. Повторно выполнить проверки из `PROJECT_CONTEXT.md` (build, `npm test`, `check:static`, TypeScript, цены и `git diff --check`) после исправлений.
4. Просмотреть `git status` и diff; убрать только собственный тестовый мусор, не затрагивая чужую работу. `tsconfig.tsbuildinfo` не коммитить.
5. После PASS gates сохранить commit, выполнить имеющийся deploy process, проверить live и обновить Memory.

## Замечания и границы

- Legal RU не подтвердил production-готовность 12-месячной гарантии, цены/объёма монтажа и KKT/способов оплаты; не считать их подтверждёнными фактами. Review указал файлы `WarrantySection.tsx:8`, `garantiya/page.tsx:42,56–57`, `homepage.ts:33`; `dostavka-i-ustanovka/page.tsx:45,47,64`; `oplata-i-cheki/page.tsx:35`.
- Владелец 12.11.2026 разрешил автоматический commit/deploy после успешной приёмки через уже настроенный процесс, но запрещено без отдельного согласования менять сервер, домен, платежи и инфраструктуру.
- Текущий `dist/release.json` подтверждает `visual-contacts` / `onlineLeads:false`; QA reviewer установил, что его публикация выключит формы, активные в production. Поэтому production-deploy разрешён только после интеграции/сохранения действующего онлайн-потока и повторного release gate.
- В дереве есть `tsconfig.tsbuildinfo` и изменённые QR SVG после сборки; проверить их происхождение и не включать в будущий коммит без необходимости.

## Следующий конкретный шаг

Повторно выполнить полный автоматический набор; затем выбрать безопасный release, сохранив активные production-формы/MAX и убрав непроверенные коммерческие утверждения. Deploy выполнять только после PASS gates.

## Обновление продолжения — 12.11.2026

- Проверены `AGENTS.md`, `PROJECT_CONTEXT.md` и `TASK_PROGRESS.md`; постоянный контекст и правило «проверки → commit → публикация → live-проверка» сохранены. Новое уточнение: production-формы/MAX уже работают и должны остаться включёнными.
- Ветка остаётся `work/spaceweb-refresh-20261112`, HEAD `27948c7ff58157d6da36cbf1a04854dff051c337`; текущий `dist/release.json` всё ещё `visual-contacts`, `onlineLeads:false` — публиковать его нельзя.
- Архив документов 11.11.2026 имеет совпадающие локальные SHA256 текстов и указывает 90-дневный срок хранения, но поле `approved` пока `false`; прежде чем строить online-leads профиль, нужно подтвердить условное одобрение по актуальным реквизитам/условиям и сверить с backend archive. Секреты не открывать.
- Релизные workflow в репозитории: production GitHub Pages запускается от `main`, тестовая Pages — от `work/github-pages-test-20261030`. Настроенного SpaceWeb deployment workflow в этих двух файлах нет; автоматический production upload нельзя считать подтверждённым, пока не найден конкретный существующий процесс.
- Обязательные перед публикацией ревью Legal RU, Security Auditor и QA Tester уже проводились; найдены риски по гарантийным, оплатным/KKT и монтажным утверждениям. Требуется устранить/обосновать их и повторить reviews.

### Следующий конкретный шаг

Сверить документный архив с текущими утверждёнными реквизитами/сроком хранения и backend pin, затем скорректировать неподтверждённые коммерческие формулировки. После этого пересобрать online-leads artifact, выполнить весь набор тестов и три обязательных release reviews. Не публиковать сборку с `onlineLeads:false` поверх активных форм.
## Этап — память, юридические формулировки и live state (12.11.2026)

- В `PROJECT_CONTEXT.md` убрано противоречивое указание «не активировать формы»: зафиксировано сохранять уже работающие production-формы/MAX. В `AGENTS.md` записано правило владельца: после успешных проверок commit/deploy автоматически; не трогать серверные настройки, домен, платежи и инфраструктуру без отдельного согласования.
- Найден owner-approved архив от 11.11.2026 (`approved:true`) с 90-дневным retention. Его три SHA256 текстов совпадают с рабочим архивом (`approved:false`); исходные тексты не изменялись. Проверку условия о текущих реквизитах и соответствие серверному pin запросили у Legal RU; флаг в исходнике пока не менялся.
- Убраны из публичного текста неподтверждённые 12-месячный срок гарантии и конкретные обещания способов оплаты/кассового чека. Сборка на участке 300 000 ₽ остаётся предварительным ориентиром, бизнес-цена не менялась; точный объём работ предлагается фиксировать в предложении. Сообщения калькулятора обновлены, арифметика не затронута.
- Прямая текущая проверка `https://banger.su/release.json` вернула HTTP 200, profile `online-leads`, SHA `a60c20e1bda6acce33f1ef8458fc3c3cd7549309`, `onlineLeads:true`; главная тоже HTTP 200 и помечена `online-leads`. В HTML обнаружена строка контактного fallback, поэтому реальное состояние формы нужно подтвердить прямым DOM/browser-проверением до релиза.
- `git diff --check` не показал ошибок whitespace (только предупреждения о переведении LF→CRLF в четырёх QR SVG, эти файлы не трогать без обоснования). Полный повтор тестов после редакторских изменений ещё не выполнен.

### Следующий шаг

Получить вывод Legal RU; подтвердить текущий текст формы на реальном DOM и возможный устаревший fallback; настроить production-сборку с owner-approved archive без секретов, затем повторить тесты, PDF/browser QA и required security/legal/QA reviews. Публикационный маршрут SpaceWeb пока не подтверждён: проверенные GitHub Actions workflow обслуживают `main` Pages и отдельный Pages preview, не SpaceWeb.

## Повторная приёмка перед публикацией — 12.11.2026

- Срок хранения заявок 90 дней подтверждён владельцем; повторное утверждение не требуется. Legal RU оценил статическое обновление как допустимое при сохранении точного утверждённого архива 11.11 и нейтральных текстов гарантии, оплаты и монтажа. Backend этого релиза не меняется.
- Production Chrome CDP доступен на localhost:9222; вкладки BANGER.SU и файлового менеджера SpaceWeb присутствуют. Секреты и приватные файлы не читались.
- npm test PASS: release gate 39, online activation 18, document build 10, Yandex 12, frontend/backend unit tests all PASS.
- TypeScript, check:static (142 pages, 434 local URLs, 31 models, 28 plans), verify-price-update (31 models, 39 paid options), calculator (31 models × 45 options), logistics (372 cases), approved calculations, equipment, base specification, budget filters and git diff --check PASS.
- PDF QA PASS: five requested scenarios plus 31-model sweep; representative pages visually inspected. Results/PDFs/PNG renders: D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\SpaceWeb-TZ\pdf-qa-final-release.
- Browser QA PASS: 28 captures of home and BG-01/BG-24/BG-31 at 1440/390 px, DAY/NIGHT; zero overflow, broken images or browser errors. Legal pages captured at desktop/mobile themes; first-visit cookie panel is visible with a continue button, not a release blocker. Screenshots: ...\screenshots-final-release.
- Security Auditor found no secrets/config leakage; artifact endpoint is same-origin https://banger.su/leads.php. Required SHA integrity sequence: commit, production rebuild, verify dist/release.json SHA equals committed SHA.
- QA Tester: PASS for current online-leads artifact. Do not publish stale dist until rebuild after commit. Owner confirmed publication is approved.
- Legal RU: conditional pass for static copy update; consent archive text and backend remain unchanged. Owner confirmed the 90-day term.

### Next exact steps

Завершено; фактическая публикация и контрольная заявка записаны в заключительном разделе файла. Новую тестовую заявку повторно не отправлять.

## Завершение публикации и проверка онлайн-заявки — 12.11.2026

- Код релиза: 3d5c845819f876ea28b0bd9d0fd01269bcce1cff (feat: refine BANGER calculator and release content). Production release.json подтверждает тот же SHA, профиль online-leads, onlineLeads:true, погода disabled.
- Сборка и обязательные тесты, TypeScript, статические проверки, калькулятор/цены/логистика, PDF-сценарии и 31-модельный sweep пройдены; Legal RU, Security Auditor и QA Tester дали необходимые результаты для этой публикации.
- Реальная production-проверка из формы «Исток 4»: POST /leads.php → HTTP 202 за 698 мс; номер f2c9675a-9d4d-4cba-89de-3902332ec3d4; серверный интерфейс подтвердил durable admission со статусом «уведомление ожидает доставки». В заявке были базовая цена 412 500 ₽, перепланировка 10 000 ₽, итог 422 500 ₽.
- Владелец подтвердил получение этого сообщения в MAX. Отправка выполнялась один раз; повторов не было.
- Production: https://banger.su/ и /banya/istok-4 вернули HTTP 200; калькулятор, выбранная опция и форма видны, fallback отсутствует. Скриншоты: D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\SpaceWeb-TZ\screenshots-final-release.
- До замены файлов сделана локальная копия web-root: D:\Максим\Memory\Projects\BANGER.SU\Backups\SpaceWeb\2026-11-12-before-static-release\site-public_html-before-3d5c845.zip (270 127 907 байт; архив развёрнут во временный каталог и проверен, временная распаковка удалена).
- Подготовленный ZIP релиза сохранён локально: D:\Максим\Memory\Projects\BANGER.SU\Backups\SpaceWeb\2026-11-12-before-static-release\BANGER_SPACEWEB_READY_3d5c845.zip (269 749 909 байт; SHA256 8061d21cdd854e14c399ffae50044f5262a14a1839c03310afa20605309523fd). Временный экземпляр ZIP удалён из public_html; .htaccess, leads.php и health.php не заменялись.
- Секреты не читались и не попадали в артефакт. Отдельную настройку сервера, домена, БД, Cron и DNS в ходе статического релиза не меняли.
- Изменения кода опубликованы на SpaceWeb; test form → MySQL durable admission → MAX human receipt подтверждены. Известное операционное замечание по ручной обработке отзыва/раннего удаления и неизвестных записей очереди описано выше в этой памяти и остаётся отдельной задачей.

### Следующая точка продолжения

Пользователь может открыть production-сайт сейчас. Для будущей работы сначала прочитать этот файл и PROJECT_CONTEXT.md; повторная отправка контрольной заявки не нужна.

## 2026-11-12 — Urgent post-publication fixes deployed

- Production release: `ad8473a5384ca36d488a26bebc8c2850dde96aca` (`fix: refine BANGER homepage and model galleries`), опубликован на SpaceWeb. Live `release.json` подтверждает SHA; профиль `online-leads`, `onlineLeads=true`, погода disabled.
- Главная: CTA контактов размещены непосредственно над trust strip; панель соцсетей/QR компактна и адаптивна, без наложения на hero.
- Все 31 карточка модели: обзор и галерея выровнены; цена, действия и калькулятор интегрированы в обзор; подтверждённые размеры оставлены в спецификациях; базовая комплектация идёт до галереи интерьера. Площади помещений отображаются только при явной подписи на исходном плане.
- Галерея интерьера: автопрокрутка с паузой при взаимодействии, lightbox, мобильный свайп и reduced-motion; неприоритетные изображения лениво загружаются.
- Проверки: build, TypeScript, static checks, tests и необходимые отзывы Legal RU/Security/QA пройдены. Live Chrome QA проверил 31 маршрут модели, 1440/390 px, DAY/NIGHT, галерею; переполнения, наложений и ошибок изображений нет. Генератор PDF и двухстраничный пример проверены по содержимому и рендеру. Автоматическое сохранение PDF в папку через CDP download manager не завершилось; это ограничение браузерной автоматизации, загрузка сайта клиентом подтверждена генерацией PDF blob.
- Релизный ZIP: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\SpaceWeb-TZ\urgent-fixes-2026-11-12\release-artifact\BANGER_SPACEWEB_READY_ad8473a.zip`; SHA256 `B7FF7BED0183E4AF3D0214FCAE9BB16BBD985330F753BEDEE3640E57A72BA214`. 825 статических файлов; PHP, `.htaccess`, credentials и закрытые файлы отсутствуют.
- Откатная статика: `D:\Максим\Memory\Projects\BANGER.SU\Backups\SpaceWeb\2026-11-12-before-static-release\BANGER_SPACEWEB_READY_3d5c845.zip`; SHA256 `8061D21CDD854E14C399FFAE50044F5262A14A1839C03310AFA20605309523FD`. Серверные `.htaccess`, PHP-backend, DB, Cron и credentials не менялись.
- Live routes `/`, `/banya/istok-4`, `/dom/usadba-praktik`, `/release.json`, `/robots.txt`, `/sitemap.xml` — HTTP 200. Safe handler: GET `/leads.php` 405, OPTIONS 204; private credentials URL 403.
- Контрольная форма после релиза: синтетическая заявка `8c8b5795-1765-4208-acb4-a140a30a174f`, модель «Исток 4». Реальный сайт вернул HTTP 202 accepted; контракт обработчика подтверждает, что заявка, журнал согласия и outbox сохранены до ответа. Владелец подтвердил «Да, пришло» для этого номера: получение уведомления в MAX подтверждено. Полная цепочка production-форма → сохранение в MySQL → MAX проверена после релиза `ad8473a`. Повторная отправка не выполнялась.
- Скриншоты и live протокол: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\SpaceWeb-TZ\urgent-fixes-2026-11-12\release-artifact\live-after`; PDF-пример и PNG-рендеры — в подкаталоге `pdf-download`.

### Следующий шаг

Текущая задача завершена: публикация и получение контрольной заявки в MAX подтверждены. Повторная отправка не требуется. Перед следующей задачей читать `AGENTS.md`, этот файл и `PROJECT_CONTEXT.md`; не повторять уже пройденные проверки без нового изменения. Ранее записанные операционные ограничения по ручному удалению/отзыву и очереди остаются отдельной задачей.

## Hero refinement — 12.11.2026, проверенный кандидат

- Задача: заголовок ровно в две строки, более крупная desktop-типографика, выше расположенный текст; вторичные подписи про город Раменское/2024; аккуратная кнопка контактов и QR-панель в границах композиции.
- Изменены только HeroSection.tsx, HeroContactDisclosure.tsx и связанные hero-стили globals.css. Desktop QR раскрывается вверх, right:0 относительно кнопки; 464×141 px. На mobile панель идёт в потоке перед trust strip, 4 QR/ссылки сохранены. Chevron вращается на 180°, Escape возвращает фокус.
- Проверки: production build с online-leads/PHP endpoint и закреплённым одобренным архивом документов PASS; build typecheck PASS; npm test PASS; check:static 142 pages/435 URLs/31 models, productionPathAudit PASS; diff-check PASS.
- Chrome/CDP QA: 28 состояний (320,390,768,1024,1440,1920 px; DAY/NIGHT; closed/open), 0 ошибок. QR не выходит за trust grid, не пересекает текст; Escape 14/14. Скриншоты/qa-results.json: D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\hero-refinement\local.
- Legal RU, Security Auditor, QA Tester и independent_reviewer: PASS в изменённом объёме. Независимо отмечен существующий дефект header на 320px (обрезанная кнопка меню), отсутствующий в текущем diff; не исправлялся в задаче hero, required mobile390 PASS.
- Production пока ad8473a; далее commit → пересборка с точным SHA → проверенный статический overlay без PHP/.htaccess/секретов → SpaceWeb → live QA. Rollback: сохранённый BANGER_SPACEWEB_READY_ad8473a.zip в Memory. Формы/бэкенд/БД/MAX, погода и цены не меняются.

### Hero refinement — опубликовано и проверено

- На SpaceWeb опубликован `7751fda433ae309ffd8ca36a081060483ee35758` (`fix: align homepage hero and contact panel`). Live release.json: тот же SHA, online-leads / onlineLeads:true / weather:disabled.
- Overlay: 268 изменённых статических файлов из 825, 3 444 961 байт, SHA256 `9357A84407456F1C06FCBB8B5CFB0CD22D2D73FE5D8AC14C90CC54660A016CBC`. Путь: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\hero-refinement\BANGER_HERO_7751fda.zip`. ZIP проверен по каждому entry; assets шли перед HTML, release.json последним. Временный ZIP после извлечения удалён из public_html.
- Live Chrome QA: 8 состояний 1440×800/390×844, DAY/NIGHT, closed/open — PASS. Реальные скриншоты и `qa-results.json`: `...\hero-refinement\live`. Desktop panel 464×141, right 751 < trust right1325.5, bottom602 < trust top690. Mobile panel358×265.125, right374 = trust right374, bottom743.375 < trust top759.375. Заголовок76.32px desktop (прежний64), responsive31.97px на390; обе заданные строки сохранены.
- Главная, «Исток 4» и контакты HTTP200, формы присутствуют; GET /leads.php405. SHA256 `.htaccess`, leads.php, health.php до/после одинаковы (`server-files-before.json` / `server-files-after.json` в папке evidence). Новые тестовые сообщения MAX не отправлялись: backend/контракт/поток не менялись; предыдущая полная production-проверка с подтверждением владельца остаётся в записи выше.
- Откат: точная предыдущая статика `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\SpaceWeb-TZ\urgent-fixes-2026-11-12\release-artifact\BANGER_SPACEWEB_READY_ad8473a.zip`; её целостность и baseline SHA проверены перед выкладкой. Сервер, DNS, main, цены и документы не менялись.
- Задача завершена. Следующее действие — новая задача владельца; текущий hero повторно не перерабатывать и контрольные заявки не дублировать. Существующий дефект header на320px записан отдельно выше; исправление не входило в согласованный объём hero.

## QR вправо — уточнение владельца, 12.11.2026

- Предыдущее раскрытие вверх заменено горизонтальным продолжением кнопки на desktop >=1280px. Панель в flex-потоке справа с зазором12px, нижняя граница совпадает с кнопкой, правый край совпадает с trust strip. Все4QR128×128px в ряд, изображения/ссылки/подписи сохранены. Tablet1024–1279 отдельной строкой, mobile2×2 без горизонтального скролла. Анимация x/clipPath вместо height, reduced-motion duration0.
- Изменены только globals.css и HeroContactDisclosure.tsx. Заголовок/фон/другие кнопки/четыре преимущества не редактировались; baseline comparison1440×800 подтвердил одинаковые rects H1/trust/двухCTA closed/open.
- Build/typecheck/online-leads artifact gate и check:static PASS. Chrome/CDP36 состояний на320/390/768/1024/1280/1366/1440/1920px, обе темы: QR128, right placement, границы/перекрытия,4ссылки,Escape — PASS. Evidence `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\qr-right\local`.
- Legal RU, Security Auditor, QA Tester и independent_reviewer PASS в новом diff. Новые сообщения MAX не отправлялись; формы/endpoint/backend не затрагивались.
- Далее: commit/rebuild с точным SHA, проверенный overlay на SpaceWeb и live-приёмка. Baseline7751fda; для отката сохранены прежний overlay BANGER_HERO_7751fda.zip и полная база статики ad8473a; контрольные хеши серверных файлов сохранены в qr-right/server-files-before.json. Серверные настройки не менять.

### QR вправо — production PASS

- Опубликован код `5b799b53976b784781701465d05aa02834ebcb6e` (`fix: slide hero QR panel to the right`); live release.json подтверждает online-leads:true и weather:disabled. Главная/Исток4/контакты HTTP200 с формами; GET leads.php405.
- Live Chrome16 состояний:1440/1280 desktop,1024 tablet,390 mobile, DAY/NIGHT и closed/open — PASS. Панель1440:562.453×173px, зазор12px справа от кнопки, низ совпадает, right1325.5 = trust.right1325.5. На1280:557.453×173px, right1243 = trust.right1243. Все4QR128×128; mobile2×2 без обрезки/горизонтального скролла. Скриншоты/JSON: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\qr-right\live`.
- Заголовок, trust и первые две CTA не изменились по координатам1440closed/open относительно7751fda (`baseline-comparison.json`). Изображения/URLs/названия соцсетей сохранены; новые реальные заявки не отправлялись.
- Package: `qr-right\BANGER_HERO_5b799b5.zip`,268/825 статических файлов,3 444 951 байт, SHA256 `4A131FB56FD5D6CB898EE820EE3CF92A0D9AED7307F685A2A43A8E4F6AAED902`; все entries проверены, assets доHTML,release.json последним. Временный ZIP из public_html удалён; одноимённого файла в bangersu нет.
- SHA256 .htaccess/leads.php/health.php до/после совпадают. Сервер/БД/Cron/секреты/DNS/main не менялись. Rollback7751fda: прежний проверенный overlay в hero-refinement и сохранённая полная статика ad8473a в urgent-fixes/release-artifact (точные пути в release-manifest.json).
- При upload устаревший выбор файлового менеджера вызвал TypeError mime; после очищения выбора и обычного exec('upload') загрузка подтверждена событием upload+серверным listing. Не считать DOM.setFileInputFiles подтверждением upload; проверять event/listing перед extract.
- Текущая задача завершена. Для дальнейших правок использовать именно раскрытие ВПРАВО, не возвращать верхнюю панель. Новое изменение формы/MAX не требуется.

## Индикатор и motion — проверенный кандидат, 12.11.2026

- По новому поручению ChevronDown полностью удалён. Золотистая полоска с круглым краем в прежнем16px слоте:8px default,14px hover/keyboard focus,20px expanded; transform-origin:left, transition280ms. Габариты кнопки и всей композиции сохранены.
- Панель по-прежнему вправо: opacity/x(-10→0)/clipPath260ms, без Y. Четыре QR входят с CSSstagger0/35/70/105ms, duration240ms. Reduced-motion: initial=false/duration0, без card animations, без воспринимаемого перехода полоски (global CSS safety0.01ms).
- Найден/устранён начальный прозрачный кадр reduced-motion: initial={false} исключает его. Enter/Space/Escape проверены реальными CDP keyboard events, hover реальным mouseMoved; RAF traces normal/reduced сохранены. Local motion8/8 PASS и layout16/16 PASS, DAY/NIGHT1440/1280/1024/390. Геометрия H1/trust/CTA/panel соответствует предыдущей версии, QR128×128.
- Build/typecheck/online-leads artifact gate/check:static/diff-check PASS; Legal RU/Security Auditor/QA Tester PASS в изменённом объёме. Evidence `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\qr-indicator`; итоговые motion-results.json и local/qa-results.json. Секреты, backend, формы, цены, картинки и URLs не менялись.
- Следующий шаг: commit → rebuild точного SHA → проверенный overlay на SpaceWeb → live motion/keyboard/reduced QA. Baseline5b799b5, rollback qr-right/BANGER_HERO_5b799b5.zip + прежняя полная статикаad8473a в Memory; серверные хеши до замены сохранены.

### Индикатор — production PASS

- Код3c7e53f6f8b7fdb6cdc5eac2d0cf16282c6d3dac опубликован на SpaceWeb. Release.json подтверждает точный SHA, online-leads:true, weather:disabled; главная/Исток4/контакты200 с формами,GETleads.php405.
- В проверенном overlay270/825 статических файлов,3 492 886байт, SHA256 `5202C3B7D036C7653E5E5BE66A8B58344BB9A8659E992480CCD0BD829F0DC97D`; файл `qr-indicator/BANGER_HERO_3c7e53f.zip` в Memory. Assets доHTML, manifestпоследним. Серверный временныйZIP удалён.
- Контрольные хеши .htaccess/leads.php/health.php до/после совпадают; сервер/БД/Cron/секреты/DNS не менялись. Новые заявки не отправлялись.
- Оконный CDP9222 перестал отрисовывать вкладку: visibility hidden, а после focus emulation visible, но opacity панели0/не загружены lazyQR/кадр белый. Поэтому не считать незавершённый motion-live доказательством. Для публичного сайта запущен установленный Chrome157 headless в отдельном временном профиле без копирования авторизации и без отключения sandbox/TLS. В нём финальная проверка8/8 PASS:1440/390, DAY/NIGHT, normal/reduced, Enter/Space/Escape, hover8→14→20/reset8, границы/128pxQR/nooverflow. Все вкладки visible, normal RAF показывает плавность, reduced RAF x0/opacity1 и cards animation none.
- Доказательства финального live: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-12\qr-indicator\motion-live-headless\motion-results.json` и скриншоты в том же каталоге. Превью без клавиатурного outline: `qr-indicator\desktop-open.png` / `mobile-open.png`. Local normal stagger дополнительно доказан попарной разницей opacity в actual RAF (`stagger-proof.json`).
- Временный headlessChrome закрыт, порт9223 освобождён. Оригинальное окно9222 и авторизация сохранены. Рекурсивное удаление своего Temp-профиля отклонено автоматической политикой («blocked by policy»); профиль оставлен, повторно не обходить блокировку. Метаданные без секретов: headless-process.json.
- Задача полностью завершена: опубликованный SHA проверен; Desktop/mobile DAY/NIGHT, keyboard/reduced и направление ВПРАВО подтверждены. Больше не отправлять контрольные заявки ради этого косметического изменения. Следующий шаг — новое поручение владельца.

## 13.11.2026 — точечные исправления по готовому аудиту, кандидат PASS

- ТЗ: attachment77ac27ad (точечные исправления); новый аудит запрещён. Новые картинки допов/материалы фасада — отдельная подготовка, в этот релиз не входят. Формы/валидация/consent/backend/MySQL/MAX/цены/опции/QR/анимированная полоска защищены от изменений.
- Выполнено: единый warrantyContent с явно утверждёнными12месяцами, заголовком/абзацем; teaserглавной; nativeDetails на /garantiya. Нейтральные тексты установки на home/about, повтор истории убран, выставочный служебный текст заменён.
- Общий model-seo генератор на25бань/6домов:31уникальное описание в meta/OG/Twitter,93actualHTMLтега, без двойных точек/повторений. Названия/размеры/характеристики/фото/цены не изменены; для домов не перенесены ошибочные скопированные банные особенности.
- Sitemap71→74: исключён /politika, включены /privacy /garantiya /cookie /oplata-i-cheki; canonicalprivacy уже былправильным. Только narrow301блок дляpolitika[.html][/] наbanger/www подготовлен в docs/deployment/politika-privacy-redirect.htaccess; candidateв Audit-fixes/.htaccess.candidate, удаление вставки побайтно восстанавливает серверный c0f488b6… исходник. Пока не применён.
- BaselineBrowser: sellerparagraph1наusloviya-zakaza; no-adparagraph1+informationlink1наsoglasie-reklama. Указанные повторы уже отсутствуют, юридические страницы не редактировались. Галерея /komplektaciya уже4×260.3125×146.421875,16:9; компонент/порядок/картинки оставлены без изменений согласно условиюТЗ.
- Проверки: build/typecheck/online-leads gate PASS; check:static142pages/435URLs/488resourcefiles PASS; priceguardPASS; modelchecker --artifact31pages/93tags PASS; scopedcheck-targetsPASS. Browser16cases1440/390 DAY/NIGHT, warrantyDetails Enter, nooverflow PASS;20screenshots в Work/2026-11-13/Audit-fixes/local. LegalRU/SecurityAuditor/QATester/independent_reviewer PASS в изменённом объёме; liveApacheещёнепроверен.
- Перед обновлением сохранена восстановимая публичная версия3c7e53f из проверенных релизных архивов + актуальные .htaccess/leads.php/health.php/release.json. Backup: D:\Максим\Memory\Projects\BANGER.SU\Backups\SpaceWeb\2026-11-13-audit-fixes\BANGER_PUBLIC_3c7e53f_BEFORE_AUDIT.zip;287710287байт,834entries, полный поток восстановления и SHAкаждой записи PASS. Private/DB/секреты не копировались и не изменялись.
- Chrome9222 подключён владельцем вручную после автоматического отказа запуска («blocked by policy»), владелец самостоятельно вошёл SpaceWeb. Файловый менеджер открыт через «Открыть в отдельном окне»; в свежем FM сначала открыть bangersu, затем public_html (глубокий hash пока не вcache). Секреты не читались.
- Следующий шаг: commit/rebuildточногоSHA → повтор artifact gates → staticoverlay + узкая вставка .htaccess с guardedbaseline → live301/privacy200,74sitemap,93SEOtags и scopedbrowser → Memory/отчёт. Main/DNS не менять; реальные заявки не отправлять.

### 13.11.2026 — production опубликован, точечная задача завершена

- Код 476c604a96a69f6e344ea298bc0553788df08dd1 опубликован на https://banger.su/ через существующий файловый менеджер SpaceWeb. Live release.json подтверждает точный SHA, online-leads:true, weather:disabled.
- Проверенный overlay BANGER_AUDIT_476c604.zip: 270/825 файлов, 3489302 байта, SHA256 ADFDE32A42F2A5FE0F36E1AEE7F2BFB338A0CF3E8156F28E653666471E81D947. Временный ZIP удалён с хостинга после проверки.
- Узкий редирект /politika[.html][/] → https://banger.su/privacy применён, все 3 варианта HTTP301; /privacy200. Точный .htaccess a6da52bc77f5aaae2b0d207594a15ed7f5692969f5c925e5abd65d0343f44e62; удаление вставки возвращает исходный c0f488b6… . PHP-файлы совпадают с backup побайтно.
- Первая проверка OPTIONS без Origin вернула ожидаемый защитный403; автоматический guarded rollback восстановил исходный файл. Диагностический запрос исправлен: Origin https://banger.su и Access-Control-Request-Method POST. После повторного применения GET405 / OPTIONS204; никакие защиты формы не ослаблены и ни одна заявка не отправлена.
- Live PASS: 31 модель, 93 SEO description-тега совпадают с артефактом, 74 URL sitemap, canonical4 страниц. Формы на главной/контактах/Исток4 присутствуют. Browser16 случаев 1440/390 DAY/NIGHT, disclosureEnter/nooverflow PASS;20 реальных скриншотов, выбранные просмотрены. Evidence: Work/2026-11-13/Audit-fixes/live и live-content-results.json, redirect-live.json, server-files-after.json.
- Backup: Backups/SpaceWeb/2026-11-13-audit-fixes/BANGER_PUBLIC_3c7e53f_BEFORE_AUDIT.zip (287710287 байт/834 entries, восстановление каждого файла проверено); секреты/БД не затронуты.
- Новых общих проверок, тестовых лидов, GitHub push/main/DNS изменений нет. Отдельная подготовка изображений допов/фасадов остаётся в Options-visuals, не входит в релиз. Следующий шаг: новое поручение владельца; эту задачу не повторять.

## 2026-11-25 — Яндекс Метрика: релиз подготовлен, выкладка в работе

- Владелец подтвердил, что аналитика включена в уведомление РКН, выбор с версией/временем в localStorage принят как доказательство согласия, а обработка счётчиком 111684946 идёт только в РФ; за пределами РФ обработки нет. Это аттестации владельца, не независимая проверка Яндекса.
- В кабинете проверены счётчик 111684946 для `banger.su`, ограничения доменом, цели и выключенная запись нажатий клавиш; карта скроллинга и отчёты аналитики форм на SPA не используются. Вебвизор и карты кликов/ссылок требуют отдельного согласия посетителя.
- Исправлена обработка отказа: sessionStorage-only больше не считается долговременным отказом; UI не скрывает предупреждение; BroadcastChannel и повторная проверка останавливают уже открытые вкладки; после отказа устаревшее разрешение не может автоматически возобновить счётчик без нового сохранённого opt-in.
- Legal RU, Security Auditor и QA Tester дали PASS по проверенным изменениям/сценариям; остаточное ограничение: если браузер блокирует все каналы хранения, отказ действует в текущей вкладке и пользователь получает предупреждение очистить старое разрешение перед перезагрузкой.
- `npm test`, `npx tsc --noEmit`, `npm run check:static` (163 HTML, 436 локальных URL, 31 модель), consent regression и `git diff --check` PASS. Production build надо повторить после коммита последней правки latch; окончательная production-публикация и live-проверка ещё не выполнены.
- Текущий live `release.json`: `a6e0ce40618e3620fd5b15567d4bd278aeb25010`, `onlineLeads:true`, `analytics:false`. Точный rollback-архив сохранён в Memory: `Work/2026-11-24/Emergency-recovery/release-a6e0ce40618e/BANGER_STATIC_RECOVERY_a6e0ce4.zip`, SHA256 `225d154f0c07a398e56630603e88ff9d2879edacda71939fa9a247f03b3b233d`, 426 entries; manifest/live SHA совпадают, PHP/.htaccess/private/bin не входят.
- Следующий шаг: коммит текущего проверенного source diff без `tmp/`, `output/pdf/`, `tsconfig.tsbuildinfo`; production и GitHub Pages builds для точного SHA; ZIP integrity check; upload ZIP в SpaceWeb file manager; проверка live SHA, главной, privacy consent и формы. Не менять PHP, база, DNS, `main`.

### 25.11.2026 — UI-доработки каталога, cookie и idle-контакта (кандидат; review/deploy ещё не завершены)
- Для карточек добавлен компонент фото-карусели с размерным бейджем и счётчиком, если у модели есть несколько подтверждённых фото; карточка модели получила переходы к соседним моделям, заметку про изменение исполнения и отдельные ссылки «Получить расчёт», MAX и Telegram. Фиктивные просмотры и искусственная зачёркнутая цена не добавлялись. У 13 из 14 опубликованных банных моделей в данных одно фото; у «Барн Премиум» — два. Для остальных нельзя добавить смену кадра без новых достоверных фотографий.
- Cookie-уведомление стало узкой нижней плашкой с политикой, настройками и единственной кнопкой согласия. Отказ остался в настройках; opt-in Webvisor по-прежнему отдельный.
- Добавлено глобальное окно связи после 60 секунд бездействия: MAX QR, MAX/VK/Telegram/Instagram и оба номера; без формы и передачи данных. Карусель фото объекта получила исправление захвата указателя на кнопке.
- Локально прошли `npm test` (включая backend), `npx tsc --noEmit`, `npm run check:static` (163 страниц, 416 URL, 31 модель; production path audit 543 файла). Chrome показал страницу модели в 390×844 DAY/NIGHT, каталожные карточки, узкую плашку, закрытие окна галереи и idle-попап после паузы. Это ещё не live-проверка.
- Security Auditor: PASS; Legal RU и QA Tester ещё в работе. Текущая ветка `fix/emergency-static-assets-20261124`, HEAD перед финальным коммитом `6e3ec93`. Дальше: получить два обязательных ревью, исправить конкретные findings, сохранить отдельный коммит, пересобрать с production-профилем (onlineLeads + counter 111684946), затем только статический overlay и live-check SpaceWeb. Не изменять PHP/.htaccess/секреты/DB/DNS/main.

- Финальный gate: Legal RU PASS после замены обещания «30 минут» на опубликованные часы работы; Security Auditor PASS после исправления чтения сохранённого отказа. Повторный браузерный QA ждёт свежую production-сборку. Отказ сохраняется как `analytics:false`, баннер должен скрыться, Метрика остаётся выключенной; при конфликте со старым opt-in denial marker продолжает запрещать загрузку счётчика.

### 26.11.2026 — обновление 28 статей «Полезное»
- Удалён повторный блок публикаций: осталось 28 уникальных статей/URL; материал по URL `pochemu-karkasnaya-banya` заменён на процесс производства BANGER, существующие URL сохранены.
- Сохранены утверждённые рендеры; подготовлена отдельная условная 3D-визуализация производства, не заявленная как реальный заказ или инженерный чертёж. В статьях оставлены только подтверждённые характеристики; убраны упоминания ROCKWOOL.
- QA Tester, Security Auditor, Legal RU — PASS по объёму проверок; Legal закрыл медутверждение первичной ссылкой с ограничением вывода ассоциацией. Профильная рекомендация: отдельно проверить общие формулировки о печах/дымоходах, электрике и основаниях перед переработкой этих инструкций.
- Проверки после изменений: `npm test`, `npx tsc --noEmit`, `npm run check:static` (163 страниц, 389 локальных URL, 544 файла в path audit), `npm run check:articles`, SpaceWeb-profile build и GitHub Pages-profile build PASS. GH artifact имеет `onlineLeads:false`, `analytics:false`; production build сохраняет текущие live flags `onlineLeads:true`, `analytics:true` и счётчик 111684946.
- Локальный Chrome QA: desktop/390px mobile, DAY/NIGHT, без горизонтального overflow; статья отображает 10 этапов, созданный рендер грузится. Производственный билд собран, но его `release.json` сейчас содержит базовый HEAD `2a23ae0`; после коммита нужно пересобрать.
- Следующий шаг: создать отдельный commit, fast-forward push в `work/github-pages-test-20261030` (не main), дождаться GitHub Actions и проверить тестовый Pages; затем повторно собрать release с новым SHA, подготовить статический overlay и опубликовать через авторизованный SpaceWeb File Manager.

- CI follow-up: GitHub Pages run #69 identified a stale verifier that compared the current 28-article package to the superseded November 16 article body and assumed those seven records remained the final array entries. Updated the verifier to preserve/require the legacy seven routes while treating the 2026-11-26 package gate as authoritative. Local verifier PASS; production content/build is unchanged.
- CI follow-up: run #70 then failed at the historic price-update verifier, whose frozen baseline (`0e18849`) predates current production (`2a23ae0`) and whose rules reject approved live catalog differences, including content-only article edits in the shared data module. Replaced only the Pages workflow gate with `verify-production-catalog-unchanged.mjs`: it requires the current production SHA to be an ancestor and compares every sauna/home record and all option data to that exact release. Local gate and editorial-import verifier PASS. The failing historical audit script remains available unchanged for its original snapshot use.
- CI run #71 (`45777044072`) passed the replacement catalog guard, npm test, TypeScript, article import, Pages build and base-specification check, then exposed that `verify-article-covers.py` still expected superseded `/images/articles/<slug>-cover.webp` paths and the old source manifest. Updated it to validate the current package's 28 image paths, exact output hashes, listing alt text, and OG/Twitter metadata against the current asset manifest. A local Node parity check passed all 28 covers and metadata; rerun the Python gate in CI after push.
- CI run #72 (`45777615002`) reached the same cover gate but exposed a base-path-only mismatch: GitHub Pages listing images correctly use `/NEW-SITE-BANI/images/...`, while production uses `/images/...`. The cover verifier now applies the Pages base path only to rendered listing images and continues checking absolute production OG/Twitter URLs. Local Pages build/export PASS (163 HTML, 124 asset references, 0 missing); Node parity validation passed all 28 listing paths/alts, image hashes, and social metadata. CI must rerun the Python gate after this fix.
- Current continuation: commit/push the narrow CI fix to `work/github-pages-test-20261030`; wait for the Pages workflow and inspect the deployed test site. Then rebuild production for the final source SHA (retain online leads, Metрика 111684946, consent-gated analytics), prepare a static-only overlay and rollback package in Memory, publish through the existing authorized SpaceWeb Chrome session, and verify live release SHA plus article pages. Do not touch main, backend, DNS, PHP or secrets.

## 27.11.2026 — Articles and catalog implementation (owner-authorized, no production)

- Base: deb3b2fd54f0f4a99c386eec52e4809840f440af; isolated branch codex/2026-11-27-articles-catalog-implementation in Memory. Recovery ref backup/2026-11-27-catalog-base. Prior worktree and its changes remain untouched.
- Live release.json probe timed out; latest recorded production SHA in Memory is deb3b2f. No deploy, DB change, DNS, or GitHub publication.
- Preparation audit: prepared 28-article JSON, 60 color images for 10 model sets; missing BG-09—BG-12 (24). All candidate color render geometry is still marked for visual verification. No production assets have been replaced.
- In progress: import clean article text/meta while retaining URLs and illustrations; implement server-persisted counter, color picker only for supplied assets, and exterior-finish pricing/images/placeholder states. Preserve current form contract and consent; do not send test leads.
- Next checkpoint: inspect the article verifier, option compatibility flow, current PHP bootstrap/validation, and local test tooling before edits. Never access or write the user Desktop.

## 27.11.2026 — реализация статей и каталога (тестовая ветка, не опубликовано)
- На изолированной ветке codex/2026-11-27-articles-catalog-implementation внедрены 28 статей (641 блок) с сохранением URL, SEO и существующих иллюстраций; Chromium и WebKit прошли 28/28 страниц.
- Добавлены отделки: имитация бруса 0 ₽, блок-хаус +35 000 ₽, профлист +60 000 ₽. Проверен расчёт, сводка заявки и PDF; Барн Премиум и дома исключены.
- 60 предоставленных цветовых рендеров оптимизированы в WebP без resize и доступны только в dev preview с маркировкой сверки. BG-09—BG-12: отсутствуют 24 варианта. WebKit выявил обрезание zoom-окна, исправлено portal-компонентом, повторная проверка PASS.
- Подготовлены, но выключены, MySQL/PHP миграция и endpoint счётчика просмотров. PHP CLI и MySQL runtime отсутствовали; серверная интеграция не запускалась.
- PASS: npm test, npx tsc --noEmit, npm run build, npm run check:static, PDF (12 сценариев + 31 модель), Chromium/WebKit (28 статей и мобильный калькулятор), git diff --check. Production/GitHub/SpaceWeb/DNS не тронуты; коммита и push нет.
- До публикации: подтвердить производство статьи, сверить 60 цветов, получить 24 отсутствующих рендера, три точных изображения отделки, пройти Legal RU/Security Auditor/QA, выполнить PHP/MySQL integration и утвердить включение счётчика.
- Отчёт: Work/2026-11-27/Implementation-articles-catalog/IMPLEMENTATION_REPORT.md. Скриншоты/PDF рядом в qa-screenshots/. Cleanup временных QA-файлов отклонён automatic review («blocked by policy»); они остались в Memory/worktree, Desktop не использовался.
- Точка продолжения: ждать проверки владельца и решений по blocker-списку. После этого повторять только затронутые проверки; production не публиковать без отдельного разрешения.

## 27.11.2026 — финальная проверка после уточнений владельца

- Исправлена статья по slug pochemu-karkasnaya-banya: фактическая последовательность заказа изложена в шести утверждённых шагах; URL и обложка сохранены.
- 60 существующих цветовых рендеров помечены как одобренные владельцем; исходные изображения не менялись. Цветовой выбор доступен на 10 карточках с готовыми изображениями; 24 рендера BG-09—BG-12 остаются ожидаемым материалом владельца.
- Отделки: имитация бруса 0 ₽, блок-хаус +35 000 ₽, профлист +60 000 ₽; RAL +25 000 ₽ допускается с имитацией/блок-хаусом и взаимоисключается с профлистом. Проверены клиентский расчёт, серверная валидация и PDF-сценарии.
- Счётчик переделан в агрегатную таблицу только model_id + views; каждое открытие увеличивает значение атомарным UPDATE. Нет cookie/localStorage/UUID/HMAC/IP/UA/referer/истории в приложении. Endpoint остаётся выключенным флагами, в том числе до проверки HTTPS proxy.
- PASS: npm test, npx tsc --noEmit, npm run check:static (163 HTML, 391 URL, 550 файлов production path audit), статья (28/28), PDF (14 сценариев + 31 модель), production build (163 HTML, 125 ссылок на ресурсы, 0 отсутствующих), isolated Chromium (1440/390 DAY/NIGHT, 60/60 swatches, 0 JS exceptions, mobile overflow 0).
- PHP lint/integration, MySQL atomicity и WebKit не проверены: локально отсутствует PHP runtime и изолированная тестовая БД; WebKit недоступен. Production counter и deployment не включались.
- SpaceWeb документирует access logs с IP/временем/путём/User-Agent (формат может включать Referer); срок — до 30 дней. Настройка логов данного аккаунта не подтверждена. Само приложение не хранит эти поля, но хостинг может их журналировать; см. backend/spaceweb/README.md и https://help.sweb.ru/kak-posmotret6-logi_42.html.
- Ожидаются: ZIP с 24 цветами BG-09—BG-12, проверенные изображения трёх наружных отделок, подтверждение фактического режима access logs, тестовая среда PHP/MySQL и проверка поведения HTTPS reverse proxy.
- Chromium screenshots/result: Work/2026-11-27/Implementation-articles-catalog/qa-final-audit/screenshots и chromium-smoke-results.json. Код не коммичен и не опубликован; SpaceWeb, GitHub, DNS, MAX и production не менялись. Текущая точка продолжения — получить недостающие материалы и предоставить эту сводку владельцу.

### Браузерная проверка RAL — 27.11.2026

В изолированном Chromium проверена модель «Скандинавия 6 В» в собранном сайте: RAL +25 000 ₽; блок-хаус +35 000 ₽ вместе с RAL даёт +60 000 ₽; профлист заменяет блок-хаус и снимает RAL, сохраняя только +60 000 ₽; выбор RAL при профлисте возвращает базовую имитацию бруса и +25 000 ₽. Выбранные опции отражены в сводке модели. Изменений рабочего сайта нет.

Независимый read-only reviewer проверил изменённые каталожные, PDF, статейные и counter-файлы; подтверждённых дефектов не выявил. Его ограничение совпадает с нашим: PHP/MySQL runtime и SpaceWeb staging не проверены.

## Источники цветовых рендеров — 27.11.2026

- Исправленный набор из C:\Users\maxto\Downloads\BANGER_CATALOG_COLOR_RENDERS скопирован в docs/source-assets/catalog-color-renders/BANGER_CATALOG_COLOR_RENDERS внутри активной локальной рабочей копии проекта.
- Копия включает 10 папок моделей, 60 PNG и README (около 420,6 МБ). SHA-256 каждого файла сверены с источником. Исходная папка и ZIP не изменялись.
- Оригиналы находятся вне public/, не входят в статическую сборку и исключены из локального Git status через .git/info/exclude, чтобы не добавить случайно 420 МБ исходников в релиз. Для сайта используются уже подготовленные оптимизированные WebP в public/images/catalog/color-variants/ (84 файла для 14 моделей).
- BG-09—BG-12 в этой копии отсутствуют; набор для сайта ранее поступал отдельным архивом.
- Commit, push и публикация не выполнялись. Следующий шаг по запросу владельца: использовать копию как исходники при подготовке новых цветовых рендеров/обновлении моделей, затем оптимизировать нужные изображения в WebP.
### Updated color-render source set — 27.11.2026

- The owner added BG-09—BG-12 to Downloads. Repaired their extraction names by decoding CP866 and normalizing Unicode NFC; each of four folders contains six PNGs. All 24 source SHA-256 values match the already-approved sourceSha256 entries in catalog-color-variants.ts.
- Merged the four model folders into docs/source-assets/catalog-color-renders/BANGER_CATALOG_COLOR_RENDERS. The local source copy now has 14 model folders/84 PNGs (plus the retained original README and a source-set index); all copied image SHA-256 values match their Downloads source.
- The __MACOSX AppleDouble metadata files in Downloads are not image renders and were left untouched there, but excluded from the project copy. The already connected public WebP variants remain the website assets; no duplicate PNGs were added to public.
- No application code, commit, push, GitHub, SpaceWeb or production update was made. Next: verify all 84 source hashes against the local render registry and confirm only the four previously integrated BG-09—BG-12 assets were added to the source archive.
### Source render set — final verification 27.11.2026

- Final durable folder: docs/source-assets/catalog-color-renders/BANGER_CATALOG_COLOR_RENDERS. It contains 14 correctly named model folders and 84 source PNGs, six variants per model. The four added folders BG-09—BG-12 were repaired from CP866 extraction and Unicode-normalized.
- Integrity: all 84 source SHA-256 hashes match the corresponding src/data/catalog-color-variants.ts entries; all 84 optimized public WebP hashes match the registry. Every PNG decodes. There are no missing models in the 14-model published set. Contact sheets were reviewed for all 14 model groups.
- Resolution: 82 images at 2752×1536; BG-28 variants 04 and 06 are 1376×768. The __MACOSX AppleDouble metadata was excluded from the project copy.
- Report/evidence: D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-27\Implementation-articles-catalog\qa-final-audit\extracted-color-renders-2026-11-27\quality-report.md and source-set-integrity.json. Source-set index is in the durable folder.
- The specified Downloads folder path was absent at final verification; this agent did not remove it. The complete verified D: copy remains intact and the original 60-image ZIP remains in Downloads. The current app already uses the matching 84 WebP variants, so no code changes were required. No commit, push or production publication was made.
- Resume point: use source originals from the durable D: folder for any future image conversion. Before production publication, satisfy the current release gates and get the separately required publication authorization.

## 28.11.2026 — визуальное обновление дополнительных опций (локально, не опубликовано)
- Интегрированы 41 уникальный визуальный путь для 49 опций; 39 новых WebP 832×624, перепроверены уникальность и метаданные.
- Добавлен компонент увеличенного просмотра на `<dialog>`; просмотр отдельно от переключателя опции. Тест подтвердил, что просмотр не меняет выбранность.
- Наружные отделки (3) и точные модели печей (5) оставлены без подмены изображениями; steam-gun остаётся выключенным и не включается в расчёт.
- PASS: TypeScript, target visual asset checker, model option calculator, static audit, production build (163 HTML/124 ресурсных ссылок/0 missing).
- Browser page screenshot/visual QA не выполнены: Chromium blocked by policy; Node REPL стартует с отсутствующего CWD на Desktop. Ограничения не обходились.
- Общий historical price/article guard падает из-за baseline/source drift вне этой задачи. Не исправлялся.
- Полный отчёт и evidence: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-28\Options-visual-update\OPTIONS_VISUAL_UPDATE.md` и папка `evidence`.
- Точка продолжения: получить 3 фото отделок и точные фото печей; затем supported browser QA. Commit/GitHub Pages/SpaceWeb/production/DNS не тронуты.

## 29.11.2026 — обновлены stale проверки и финальный pre-release QA

- `verify-catalog-polish` теперь сравнивает статьи с точным текущим owner source (28 записей), а не со старым 21+7 append-only baseline. Цена-проверка сверяет полное семантическое состояние каталога, не выбрасывая проверку; несвязанный текстовый scrub удалён как дублирующий и устаревший. Добавлен owner fixture 27.11 для трёх отделок/RAL.
- Сверены строгие ожидания: 4 retained price variants, 17 retired брусовых вариантов, 49 option records / 48 enabled / 41 active paid / 5 unpriced / 2 zero-price. Цены/комплектации в коде приложения не менялись.
- RAL/отделки и взаимоисключение прогнаны на 13 стандартных опубликованных моделях. Добавлены тесты exact карточной галереи и enlarge/close lightbox.
- PASS: `npm test`, `npx tsc --noEmit`, `npm run build`, `npm run check:static`, `npm run check:export-assets`, `verify-price-update`, `verify-catalog-polish`, `verify-option-visual-assets`, `verify-equipment-configurator`, `check-model-option-calculator` (31 страницы), `check-approved-option-calculations`, `verify-base-specification`, `verify-production-catalog-unchanged`, PDF (14 сценариев + 31-модельный sweep). Подробные значения и ограничения: `Work/2026-11-29/catalog-polish-test-update/WORKTREE_SCOPE_AND_QA.md`.
- Официальный ERMAK проверен: производитель подтверждает модели 16 Премиум (С)/(Ч); его условия запрещают копирование/публикацию содержимого без предварительного письменного согласия. Фото не копировал. 12-ПС и 16-ПС страницы «Классика» — лишь кандидаты, соответствие BANGER поставке всё ещё требует подтверждения.
- Нужны 3 фото фасадов, 5 точных фото печей или лицензированные фото, и подтверждение трёх точных модификаций/поставки; цены замены не вычислены.
- Browser visual QA не выполнялся: Playwright/Puppeteer и локальный Chromium отсутствуют. Не обходил ограничение. Component interaction tests pass.
- Build artifact остаётся тестовым `visual-contacts` profile: формы, model views, analytics/webvisor выключены. Никакого commit/push/production/SpaceWeb/DNS не было.

### Сохранность и продолжение

До внесения этих тестовых правок существующая рабочая копия целиком/путями сохранена в `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-11-29\catalog-polish-test-update\WORKTREE_BEFORE_TEST_UPDATE_2026-11-29.zip`. Новые правки принадлежат только указанным test scripts/fixture; существующие незакоммиченные изменения калькулятора, UI и опций не откатывать. Точка продолжения: дождаться независимой проверки владельца пакета, получить утверждённые изображения и точные модели, пройти visual browser QA; не публиковать до утверждения изображений.

### 29.11.2026 — передача независимой проверки
В Desktop создана `C:\Users\maxto\Desktop\BANGER_Проверка_ChatGPT`; скопированы 8 запрошенных файлов. SHA-256 всех копий совпадают с исходниками, ZIP содержит 44 записи (41 файловый визуал, контакт-лист, CSV и README), контакт-лист — 2500×3528 JPEG. Подробный реестр и hashes: `Work/2026-11-29/catalog-polish-test-update/CHATGPT_TRANSFER_2026-11-29.md`. Автоматическое открытие Explorer не подтверждено: запуск процесса заблокирован политикой; CUA helper завершился ошибкой ОС 267 (неверное имя папки). Файлы доступны по указанному пути.

## 30.11.2026 — после исправлений визуального аудита

- ZIP и контактный лист скопированы в `C:/Users/maxto/Desktop/BANGER_Проверка_ChatGPT/`; SHA-256 совпадает. Отчёт: `D:/Максим/Memory/Projects/BANGER.SU/Work/2026-11-30/option-visual-audit-fixes-003306427/VISUAL_AUDIT_FIXES_2026-11-30.md`.
- Исправлена проверка полей моделей в price gate: baseline + утверждённые overrides. `verify-price-update` и `verify-catalog-polish` повторно PASS.
- Дальше: получить ответы/материалы для pending-визуалов и выполнить browser QA. Не коммитить и не публиковать.

## 30.11.2026 — визуальное утверждение восьми изображений

Восемь исправленных изображений утверждены владельцем по результатам независимой визуальной проверки ChatGPT. Точный список и решение в `D:/Максим/Memory/Projects/BANGER.SU/Work/2026-11-30/option-visual-audit-fixes-003306427/VISUAL_AUDIT_FIXES_2026-11-30.md`.

Следующий шаг после получения материалов — принять фото трёх отделок и пяти точных моделей печей, уточнить `wc`, `external-light`, `guard`, `stove-fireproof-boards` и `furniture`. «Паровую пушку» оставить отключённой. Сохранить текущие локальные изменения, цены, комплектации и расчёт. Полный аудит пока не повторять. SpaceWeb и production не трогать.

## 02.12.2026 — P0: онлайн-заявки блокируются до PHP

Диагностика: live `GET /leads.php` отвечает стандартным Apache 403, хотя обработчик на GET должен вернуть 405, а видимый `.htaccess` содержит исключение для этого endpoint. Значит запрос блокируется до PHP. Точное эффективное правило (унаследованный Apache config или WAF/ModSecurity) пока неизвестно: Apache error logs не настроены/недоступны из панели. Статический релиз 07eb46c не менял форму/PHP; client contract 3, endpoint и production profile `online-leads` корректны.

Read-only DB: 9 заявок; последняя `2026-11-25 10:46:12.789022`; после `2026-12-01` — 0. Outbox: sent=1 (12.11.2026), pending/processing/retry/dead/unknown=0. Точные дата и причина начала сбоя из этих данных не выводятся. Отправки не выполнялись; токен/получатель MAX не проверялись; Cron настроен каждую минуту, но исполнение не подтверждено.

Проверенная копия webroot от 30.11 находится в `Backups/SpaceWeb/2026-11-30-before-07eb46c/`; она не включает MySQL и не подходит как свежий rollback перед изменением. Production не изменён. Перед исправлением обязательны свежий проверенный webroot + MySQL backup на D. Отчёт и готовый запрос SpaceWeb: `Work/2026-12-02/Online-leads-P0/ONLINE_LEADS_P0_2026-12-02.md`, `SPACESUPPORT_REQUEST.md`.

Следующий шаг: получить от SpaceWeb конкретное правило/ID из Apache/WAF error log и минимальную узкую правку для `/leads.php`; затем сделать свежие backups на D и исправить только доказанную блокировку. После восстановления согласовать с владельцем синтетические контакты и пройти один end-to-end тест вплоть до подтверждения сообщения в MAX и `lead_success` при согласии.

Дополнение: в `OnlineLeadForm.tsx` `lead_success` вызывается только после подтверждённого ответа `sendLead()`. `trackGoal` требует production host, включённый analytics profile/ID 111684946 и согласие. Фактическая передача цели сейчас не подтверждена без успешной заявки.

## 02.12.2026 — продолжение P0: POST и Cron проверены

- Overlay 07eb46c не содержит PHP, .htaccess, private settings или Cron; production handler/config файлы из него не могли быть перезаписаны.
- Live leads.php (две загрузки из File Manager) и .htaccess побайтно совпадают с pre-release D backup; права/владелец live файлов соответствуют 0644 и 0755 для webroot. Необъяснённая несовместимость: digest, показанный в свойствах File Manager для leads.php, не совпадает с digest скачанного файла/backup.
- POST с Origin: null доходит до PHP 8.4.28 и получает JSON 403 на проверке origin. Это не доказывает блокировку всех POST. Same-origin POST и реальная приёмка не тестировались. Не отправлялся дополнительный пустой same-origin body: он может записать rate bucket.
- SpaceWeb Cron outbox включён и настроен каждую минуту; retention также присутствует каждую минуту. История выполнения недоступна в панели.
- В БД: 9 строк; последняя 25.11.2026 10:46:12.789022; после 01.12.2026 — 0. Outbox: sent=1, остальные текущие статусы 0. Начало сбоя именно в день релиза не доказано.
- Production, PHP, .htaccess, Cron, MySQL и MAX не изменялись. Текущий webroot+DB backup не создавался, так как правок не выполнялось; до любой production-правки он обязателен на D.
- Следующий шаг: владелец подтверждает данные для одной явно синтетической заявки (имя/телефон и пометка TEST) либо задаёт безопасные тестовые значения. Затем проверить same-origin POST → MySQL → outbox/Cron → MAX вручную. При доказанном серверном отказе запросить у SpaceWeb конкретный Apache/WAF event и исправить узко после свежей резервной копии на D.

## 02.12.2026 — P0 заявки: SpaceWeb support ticket
- Через панель создан запрос SpaceWeb №2026120210042068, статус «В работе»; время 12:06 МСК. Вопрос передан специалистам без запроса на изменение конфигурации.
- Панель предупредила о сроке обработки до 2 дней; точный ответ Apache/WAF пока не дан.
- Текущий вывод: GET /leads.php возвращает Apache 403; пустой POST с Origin:null исполняется PHP и получает origin 403. Это не доказывает блокировку валидного same-origin POST. Не отправлять пустую same-origin пробу, так как обработчик может записать rate bucket.
- Production, PHP, .htaccess, БД, Cron и MAX не менялись. Свежий полный backup не делался.
- Следующее действие: получить у владельца конкретные синтетические имя/телефон для одной заявки. Передача направлена в banger.su и затем в MySQL/outbox/MAX. После ответа поддержки и до любого production fix сделать свежий проверенный backup webroot+MySQL на D.

## 02.12.2026 — MAX API compatibility
- Проверен полный поиск по репозиторию: bot_added/bot_removed/update_type отсутствуют; обработчика updates/user для этих событий нет. Изменение MAX с 10.12.2026 не требует правки.
- Исходящий адаптер сверён с официальными документами: platform-api2.max.ru, Authorization header, JSON, HTTP 200 + message.body.mid; TLS checks остаются включены.
- Подробная Obsidian-заметка/источники: D:\Максим\Memory\Projects\BANGER.SU\Work\2026-12-02\MAX_API_COMPATIBILITY_2026-12-02.md. PHP-тесты и production TLS не запускались; основной P0 и SpaceWeb ticket #2026120210042068 остаются открыты.

## 02.12.2026 — Gallery test publish + visitor-counter requirements
- Test Pages live at https://morzzes.github.io/NEW-SITE-BANI/ with SHA 4871d60ef2d4680c9ea5ca55208580d2a278b34c; Actions run 46886357219 success. Live release.json matches; lead, analytics and model counter features remain disabled on static Pages.
- Gallery QA: 14 model pages serialized; 13 have 6 ordered colors + plan, BG-28 has one pre-existing extra image + plan. All 84 color renders retained. TypeScript/test/build and CI passed; see D:\Максим\Memory\Projects\BANGER.SU\Work\2026-12-02\Model-gallery-test\MODEL_GALLERY_AND_COUNTERS_2026-12-02.md.
- Owner clarified global visitors display: footer bottom only, 10–11px muted eye + Сегодня: N · Всего: N, no panel. Per-model counts appear in catalog cards and beside article.
- Metrica Reports API can report ym:s:users, filter recognized robots with ym:s:isRobot=='No', and requires OAuth metrika:read. No real counter data queried. Static GitHub Pages cannot store the OAuth credential or call the same-origin PHP endpoint. No fake counts added.
- Existing model endpoint supports 14 IDs; client skips common crawlers/webdriver only best-effort; direct forged POST remains a server anti-abuse gap. Backend/SpaceWeb/forms untouched.
- Next: approve/configure a secure read-only statistics source and define the cumulative period. Keep counters hidden until real data is available; no production enablement yet.

## 02.12.2026 — завершение адресной проверки галереи и счётчиков

- Исправлена hydration-логика тестового профиля через `NEXT_PUBLIC_BASE_PATH`; все counter fetch используют `credentials: omit`, `mode: same-origin`, `no-store`, `no-referrer`. Независимый review подтвердил исправления и строгий lead-artifact gate (45 cases; counter gate 48 checks).
- Локальная QA: 14 моделей в Chromium; 13×7 кадров, Barn Premium 8 кадров из-за сохранённого дополнительного фото (план последний), стабильные размеры, первое изображение Orange, DAY/NIGHT, 390 px без горизонтального overflow, без JS errors/warnings. WebKit в среде не доступен.
- `npm test`, TypeScript, GitHub Pages build, `check:static`, `check:export-assets` прошли. Build содержит 163 HTML, 7 CSS и 138 referenced assets; ошибок отсутствующих файлов нет. `tsconfig.tsbuildinfo` удалён.
- Владелец сообщил, что форма снова видна. Реальная заявка не отправлялась; видимость формы не подтверждает сохранение в MySQL или доставку в MAX. SpaceWeb ticket #2026120210042068 и P0 проверки остаются открыты.
- Непреодолённое ограничение model counter: прямой поддельный POST не исключён без upstream rate-limit; UA читается только transiently для bot filtering. Site Metrika endpoint и PHP/MySQL не запускались в SpaceWeb.
- Нет production/SpaceWeb publish, commit или push. GH Pages остаётся на SHA 4871d60; рабочие локальные изменения сохранены.
- Отчёт и снимки: `D:\Максим\Memory\Projects\BANGER.SU\Work\2026-12-02\Model-gallery-test\MODEL_GALLERY_AND_COUNTERS_2026-12-02.md`.
- Следующий шаг: получить подтверждённую однократную synthetic lead с доставкой до MAX после ответа SpaceWeb; только затем разрешать релиз на SpaceWeb. Перед включением model counters требуется принять антинакрутку/серверный rate-limit подход.

## 02.12.2026 — публикация только в тестовую ветку

Коммит `a8cdede6ce7cb8ffedc65b05310658402708219d` отправлен в `work/github-pages-test-20261030` fast-forward от `4871d60`. GitHub API подтвердил ref на новый SHA, но нового Actions run не появилось; live `release.json` всё ещё сообщает `4871d60`. Локальные `npm test`, TypeScript, build и Chromium QA прошли. SpaceWeb/production не менялись. Следующий шаг: выяснить причину отсутствия Pages Actions и подтвердить тестовую публикацию; P0 доставки MAX остаётся блокером production.

## 03.12.2026 — GitHub a8cdede и очередь контрольной заявки
- По сообщению владельца: Actions run 46947028994 успешен, опубликованный release.json подтверждает a8cdede. Сборку не повторял, SpaceWeb/production не менял.
- Read-only проверка target lead: строка PRODUCTION id=9 от 2026-11-25 есть, согласие есть, строки outbox нет; Cron не мог обработать отсутствующую запись. Не отправлял новую заявку, не изменял БД, не запускал Cron и не отправлял MAX.
- Экспорт через phpMyAdmin не создал локальный файл; хостинговый dump запрещён регламентом. Следующий шаг: получить проверенный MySQL-дамп прямо на D, сверить MAX по ID и восстановить только отсутствующую очередь существующей записи.



## 04.12.2026 — production publication a8cdede; existing lead recovery resumes
- Published static overlay a8cdede6ce7cb8ffedc65b05310658402708219d to SpaceWeb after a verified full-site backup on D. Live release.json confirms the new SHA and online lead profile. Smoke-tested home, 14-model catalog and Barn Premium model page/gallery; form is present and was not submitted.
- Overlay excluded PHP, .htaccess, private settings, database/config files. Temporary overlay ZIP and accidental duplicate were deleted from public_html; prior unrelated Archive.zip was left untouched. Server application settings/database/CRON/DNS were not modified.
- Lead recovery now follows publication. Target c7edd2ae-927b-418e-8a32-5a9d47207c0f remains unrecovered; no new application or MAX message was sent. Previous read-only inspection found the production lead and consent, but no linked outbox row.
- Current blocker: required fresh MySQL backup is not available on D. The phpMyAdmin export button produced Chrome ERR_BLOCKED_BY_CLIENT; no server-side dump was created. Do not mutate DB until a current dump is verified on D. Next exact step: save phpMyAdmin SQL export directly to Work/2026-12-04/Online-leads-recovery/gv3310mail.sql, verify size/hash/SQL archive, then inspect current lead/outbox and restore only the missing queue record. Existing export tab is open.
- Release evidence: Work/2026-12-04/SpaceWeb-release-a8cdede/FINAL_RELEASE_AND_LEAD_RECOVERY_2026-12-04.md. Full backup and overlay hashes/sizes are recorded there. No secrets saved.

## 04.12.2026 — повторная сверка существующей заявки (read-only)
- В phpMyAdmin выполнен только SELECT по целевому request_id и сводка outbox. Результат: lead id=9, environment=PRODUCTION, consent_journal row present, linked outbox row absent. В outbox имеется только один старый state=sent; для целевой заявки состояния доставки нет.
- Непосредственная причина отсутствия уведомления в MAX подтверждена: обработчику очереди нечего отправлять для этой заявки, поскольку связанная запись outbox отсутствует. Это не доказывает сбой MAX API или Cron. По доступным журналам нельзя доказать, почему историческая запись outbox отсутствует.
- Владелец сообщил, что свежий SQL-экспорт сохранён в указанной папке, однако проверка D: показала, что gv3310mail.sql там отсутствует. Во всей папке проекта найден только прежний дамп от 2026-11-24, который не содержит текущую базу и не подходит как точка восстановления. В phpMyAdmin попытка экспорта ранее завершилась ERR_BLOCKED_BY_CLIENT.
- БД не изменялась; очередь не восстановлена, MAX-сообщение не отправлялось, новую заявку не создавали. До наличия и проверки свежего SQL-дампа на D: INSERT в outbox запрещён регламентом резервирования.
- Следующий шаг: поместить полный свежий SQL-экспорт по точному пути D:\Максим\Memory\Projects\BANGER.SU\Work\2026-12-04\Online-leads-recovery\gv3310mail.sql либо указать фактический путь. После проверки 5 таблиц, размеров и SHA256 восстановить только запись outbox для lead_id=9; затем дождаться штатного Cron, проверить MAX API/статус и запросить у владельца подтверждение получения. Новую заявку не создавать.

## 08.12.2026 — LiteHost staging checkpoint / export workflow correction
- Владелец отметил, что Codex раньше самостоятельно сохранял дампы. Ошибка была на моей стороне: экспорт открыл системное окно сохранения, а я не сверил ранее использованный путь и не нашёл уже сохранённый файл до обращения к владельцу.
- Найден фактически сохранённый дамп: Work/2026-12-02/Online-leads-P0/gv3310mail (1).sql, 49,881 bytes, SHA-256 82A7F24208FAA2C3C84681D75DBD58E5319FF5AA914EBFA346D4A29C23849427. Структура содержит 5 таблиц, INSERT для каждой, 2 триггера. Данные заявок не просматривались. Локальной СУБД для restore drill нет; восстановление не подтверждено.
- ISPmanager: ramzolotnik.ru указывает на www/ramzolotnik.ru, сертификат Let’s Encrypt получен, в корне только заглушка 5.03 KB, список БД пуст. Форма создания БД закрыта без отправки; default remote access не включён/не создано ничего.
- Блокер: текущий frontend release gate принимает только https://banger.su/leads.php; тестовый endpoint ramzolotnik будет отвергнут. Не отправлять формы в production. Нужен изолированный staging build с analytics=false, protected/noindex, TEST DB и отдельным тестовым MAX bot/recipient.
- Production, SpaceWeb, DNS и действующая база не менялись. Полная миграция и end-to-end MAX test не завершены.
- Подробная точка продолжения: Work/2026-12-08-LiteHost-Migration/MIGRATION_STATUS_2026-12-08.md.

## 08.12.2026 — live LiteHost check / DNS readiness
- Confirmed vhost entries for `banger.su` and `ramzolotnik.ru` both target `46.8.141.129`; current public DNS still sends primary domains to SpaceWeb `77.222.40.35`.
- File Manager currently shows only `index.html` in each configured docroot; open ramzolotnik browser tab renders full BANGER page. Treat the origin/docroot discrepancy as unresolved.
- Live `/leads.php` returns nginx 403; homepage has no online form and has robots noindex; no change sent to production.
- Read-only DB aggregates: 9 PRODUCTION + 1 TEST lead; one `sent` outbox row per environment; no orphan rows. Did not create a request or inspect PII. MAX receipt not independently verified.
- `npm run build` for isolated staging online-leads profile passed locally (163 HTML; analytics/counters disabled; exact test endpoint); artifact not uploaded.
- Next: resolve docroot/origin and PHP 403, configure least-privilege empty TEST store and private config, then a single synthetic TEST cycle with explicit MAX delivery check. Keep primary DNS on SpaceWeb until acceptance.
08.12.2026 LiteHost: одна согласованная контрольная заявка litehost-control-20261208-001 -> HTTPS202 -> MySQL+consent+outbox -> CRON --test -> MAX sent; владелец подтвердил «пришла». Production/DNS/SpaceWeb не менялись. Полная миграция ещё не объявляется: frontend live visual-contacts; требуется готовый forms overlay и безопасная UI-проверка. Подробность Memory Work/2026-12-08-LiteHost-Migration/MIGRATION_STATUS_2026-12-08.md.

## 09.12.2026 — актуализация статуса для Лого-Монстра
Основной сайт BANGER.SU уже размещён на LiteHost и открывается по HTTPS; повторный перенос/DNS не нужны. Публичный `release.json` пока сообщает `staging-online-leads`/`staging=true`/`onlineLeads=true` (SHA `4b76a445…`), форма в текущем клиентском артефакте направлена на `ramzolotnik.ru`, `robots.txt` разрешает обход, `sitemap.xml` пустой. LiteHost DB `hiadpojw_bangerstage` настроена как `TEST`; в таблицах 9 исторических PRODUCTION и 2 TEST записи, все 3 outbox — `sent`; не переводить её на реальный поток до проверки/решения.
Создан отчёт `Work/2026-12-09/Logo-Monster-handoff/HANDOFF_STATUS.md`. Свежий public_html backup на D проверен (367,731,110 bytes, SHA256 `ED16844EE42148E33D60F478A40E98493BA24C37F4A6CC5DDDF43A3118646051`, 1,278 entries); backend+fresh SQL для полного rollback в этой папке пока отсутствуют. Локально убраны stale SpaceWeb references из source/release gate, но privacy text требует повторной Legal RU проверки; актуальная роль LiteHost, место/сроки хранения базы/logs/backups и соответствие отдельного consent ещё не доказаны. Не commit/push/deploy; DB/Cron/DNS/SpaceWeb не менялись.
## 09.12.2026 — additive SQL migrations on current LiteHost DB

По прямому поручению владельца применены две штатные аддитивные миграции к единственной доступной базе LiteHost hiadpojw_bangerstage: model_view_counts (14 разрешённых model ID, начальное значение 0) и пустая site_visitor_stats_cache. Добавление схемы не меняло leads, consent_journal, outbox, Cron, credentials, MAX или документы согласия. Таблицы подготовлены, но сбор счётчиков не включался: backend по-прежнему настроен как TEST, live-сайт сообщает staging-online-leads, endpoint формы указывает на ramzolotnik.ru. Отдельная production-база в доступной панели не обнаружена; миграция поэтому зафиксирована как staging/preparation, не как production rollout.

Свежий SQL-export сохранён только на D: Backups/2026-12-09-before-production-refresh/litehost-db-hiadpojw_bangerstage-2026-12-09.sql; 52 524 байта, SHA-256 42DECAB8AE6B2221EA8CEA8C1D98E80A1448930A5026AB926926425C60ABA8BB. Структурная проверка: 5/5 исходных таблиц и 5 INSERT-блоков присутствуют; восстановление дампа не проверялось. Изменения в заявках и outbox не выполнялись.

Оставшийся blocker для рекламы с онлайн-заявками: нет подтверждённой production-конфигурации формы/БД и проверенной цепочки приёма на banger.su → MySQL → outbox → Cron → MAX; юридические документы, sitemap и production-сборка также не закрыты. Лого-Монстр может продолжать подготовку креативов и кампаний, но платный трафик на форму считать готовым нельзя до подтверждения цепочки.
## 09.12.2026 — срочная проверка production перед рекламой
Live `https://banger.su/release.json`: SHA `4b76a445fe1639e1d407a9b3b7aa54d426c27774`, `staging-online-leads`, `staging=true`, `onlineLeads=true`, `analytics=false`, counters disabled. `robots.txt` отдаёт HTTP 200 и разрешает обход; `sitemap.xml` на live не ответил в пределах 12 s. GET `https://banger.su/leads.php` -> 405 (обработчик PHP отвечает); безопасный OPTIONS preflight с Origin banger.su -> HTTP 503 `{"ok":false}`.
Через авторизованный LiteHost Shell выполнена только read-only проверка метаданных (без чтения/вывода токенов, паролей и PII): docroots banger.su и ramzolotnik.ru раздельные; private dir 0700, config.php и credentials.json 0600. Закрытая конфигурация сейчас `environment=TEST`, `origins=[https://ramzolotnik.ru]`, `public_root=/var/www/hiadpojw/data/www/ramzolotnik.ru`, `staging_only=true`, synthetic-only gate включён; БД `hiadpojw_bangerstage`. Этим объясняется 503 на banger.su: handler сверяет настроенный public_root с отдельным DocumentRoot основного домена. Даже после исправления пути текущий synthetic-only режим не примет обычную клиентскую заявку, а outbox worker имеет source gate только для PRODUCTION. Не переключать config на PRODUCTION до согласования юридических фактов и проверки безопасной конфигурации БД/очереди.
Локальные точечные изменения сохранены без commit/deploy: (1) форма online-leads дополнительно сверяет текущий origin с endpoint и не активируется, когда staging-сборка открыта на banger.su; (2) staging sitemap теперь содержит только canonical URL banger.su, без ramzolotnik/basePath, и gate проверяет это; (3) сообщение build gate обновлено с SpaceWeb на LiteHost. Ранее делегированный QA sitemap harness: 25 canonical URLs PASS. Полный suite/build и PHP lint в этом шаге не запускались.
Профильные проверки Legal RU, Security Auditor и QA Tester: NO-GO для online paid traffic. Legal block — не подтверждены актуальные условия LiteHost/обработка данных, регион и сроки серверных/провайдерских backup/logs, retention/deletion и соответствие записи уведомления РКН; published lead-document snapshot/hash с private backend не сопоставлен. Security/QA: production UI→PHP→MySQL→outbox→Cron→MAX не подтверждён; активная конфигурация остаётся TEST. Новые заявки, POST, cron, база/outbox, DNS, SpaceWeb и production deployment не менялись.
Следующий шаг: получить подтверждённые LiteHost processing/backup/retention факты и проверить RKN notification; затем подготовить PRODUCTION config для фактического banger.su DocumentRoot/origin, проверить что существующие sent заявки не попадут в очередь, сменить Cron только после этого, выполнить контрольную заявку с прежним явным разрешением и получить подтверждение владельца. До этого не направлять платный трафик на онлайн-форму. Существующий public_html backup/SHA и SQL backup от 09.12 сохранены по D, SQL restore drill не выполнен.

#### Уточнение по данным LiteHost (09.12.2026)
Официальная страница LiteHost относит PLUTON, IP `46.8.141.129`, к ЦОД «ДАТАЧИП» — https://lite.host/about. Официальное описание тарифа сообщает о ежедневном копировании в отдельный дата-центр, более 10 копий сроком до 30 дней — https://lite.host/hosting/promo. Страна/адрес площадки резервных копий и применение условий конкретно к аккаунту BANGER публично не указаны; получение этих фактов через аккаунт/поддержку остаётся открытым. Это уточняет, что основной сервер находится в российском ЦОД, но не закрывает правовую проверку резервных копий, логов и условий обработки.

## 09.12.2026 — локальные исправления и readiness для Лого-Монстра
- Добавлена отдельная секция Comfort/Premium на `/komplektaciya` на основании переданного владельцем документа. Цены и назначение комплектаций конкретным моделям не менялись; неопределённые допы обозначены как отдельные опции.
- В конфигурации и PDF моделей с названием «Скандинавия» указано, что стандартный потолок 210–230 см входит в базовую стоимость. Платная опция остаётся 22 000 ₽ за +10 см, максимум +20 см; теперь поясняет, что оплачивается увеличение сверх стандартной высоты. Цены не менялись.
- Успешное сообщение формы сокращено до утверждённого текста; из видимого подтверждения и ошибок удалены внутренний статус доставки и ID. Добавлена проверка соответствия origin сайта и endpoint: staging-обработчик ramzolotnik.ru не будет принимать формы, открытые на banger.su. Чекбокс согласия остаётся незаполненным по умолчанию.
- Sitemap-генератор staging теперь формирует только канонические URL banger.su; build gate проверяет их и исключает staging/GitHub Pages URL.
- Проверки PASS: `npx tsc --noEmit`; `npm test`; `npm run build` (профиль `visual-contacts`); `node scripts/verify-price-update.mjs`; `node scripts/check-model-option-calculator.mjs` (31 модель, страницы); `node scripts/catalog-implementation-20261127.test.mjs` (14 моделей/84 рендера); `node scripts/verify-equipment-configurator.mjs`; `node scripts/check-logistics-integration.mjs` (31 модель/372 случая); `node scripts/verify-base-specification.mjs`; `node scripts/check-approved-option-calculations.mjs`; `npm run test:pdf-layout` (14 PDF-сценариев, Noto Sans, все 31 модели, пустых/обрезанных страниц нет). `git diff --check` без ошибок.
- PDF-примеры и растрированные страницы сохранены на D: `Work/2026-12-09/Logo-Monster-handoff/pdf/` и `pdf-rendered/`; 14 PDF, суммарно 8 636 335 bytes. Визуально просмотрена страница PDF «Скандинавия 4» с включённым базовым диапазоном 210–230 см.
- Production не изменён. Последняя live-сверка: SHA `4b76a445…`, профиль `staging-online-leads`, backend config на LiteHost — `TEST`, origin только `https://ramzolotnik.ru`, синтетический режим, endpoint banger.su отвечает 503 на preflight. Локальная сборка намеренно `visual-contacts` (форма и live-счётчики отключены), поэтому её нельзя выкладывать как production.
- Legal RU / Security Auditor / QA Tester — NO-GO для платного трафика с онлайн-формой: не подтверждены актуальный снимок документов согласия и его hash в backend, условия обработки/серверных логов и география копий LiteHost, production DB/config на banger.su и полный цикл POST→MySQL→outbox→Cron→MAX. Контрольная заявка в этот проход не отправлялась.
- Не выполнялись commit/push/deploy, изменения БД/Cron/credentials/DNS/SpaceWeb или повторные заявки.
- Следующий шаг для допуска рекламы с онлайн-формой: утвердить production private config для DocumentRoot и origin banger.su с рабочей БД без повторной постановки уже `sent` заявок; подтвердить у LiteHost location/retention/access для backups и access logs и договорные условия; сверить consent/policy SHA с backend; получить Legal/Security/QA PASS, затем сделать D-backup, production-сборку и контрольный полный цикл с получением сообщения в MAX.

#### Уточнение по публичным условиям LiteHost (09.12.2026)
Официальная страница сервиса указывает, что PLUTON `46.8.141.129` находится в ЦОД «ДАТАЧИП»; это подтверждает площадку основного сервера, но не расположение резервных копий. Официальная страница тарифа сообщает о копировании в отдельный дата-центр и хранении более 10 копий до 30 дней, не называя страну/площадку конкретного аккаунта. Публичная политика LiteHost описывает обработку данных самого клиента хостинга и не заменяет согласование условий обработки данных посетителей BANGER.SU как заказного контента. Поэтому география, retention и доступ к backup/access logs для аккаунта остаются не подтверждены.

## 09.12.2026 — continuation: server evidence and delta QA
Current continuation: [[Work/2026-12-09/Production-completion/PRODUCTION_CONTINUATION]]. PHP8.4 lint34 and offline backend tests PASS on LiteHost; existing MAX /me200 with strict TLS; temporary MySQL aggregate rollover test PASS without live-data mutation. Exact503: wrong public_root plus TEST/synthetic config; Cron remains --test. 11leads/11consents/3sent outbox;8historical production leads missing outbox, no replay. Fresh config D-backup SHA verified. Source shared base/counters/legal layout ready locally; PDF overflow fixed38->30mm,14scenarios+31models PASS, independent delta review no confirmed defects. Public models remain14. Post-build gate rejects new counter POST; narrow exception with negative tests in progress. Production not changed; billing still login, exact supplier-account/backups facts and production consent pin unconfirmed. NOT READY for paid lead traffic; agency may prepare campaign. See report for precise next step.

### Завершение дельты: gate исправлен
Worker обновил только lead-artifact-gate.mjs/.test.mjs/check-visual-release.mjs: строгое bodyless исключение /site-visits.php, без произвольного POST. PASS83artifact cases (включая запрет body/data/external/alternate source),22lead activation,12document pin,visitor release. Next static generation и обновлённые post-build gates PASS:163HTML visual-contacts,139assets missing0. Это НЕ production-сборка, формы/counters/analytics отключены; её не публиковать как полный релиз. Source snapshot сохранён D (binary patch+9untracked files ZIP, безtsbuildinfo/секретов). Billing повторно открыт в текущем Chrome: login, ISPmanager authenticated. Следующий необходимый ручной шаг — войти в отдельный billing кабинет для проверки account contract; автоматическая публикация по-прежнему разрешена после необходимых gates, повторное разрешение не требуется.


## 09.12.2026 — Production backend activated on LiteHost
- Реальный DocumentRoot подтверждён: `/var/www/hiadpojw/data/www/banger.su`; закрытый backend — `/var/www/hiadpojw/data/banger-backend/private`. Резервные копии до изменений лежат только на D: `Backups/2026-12-09-before-production-refresh` (public_html ZIP, SQL и config.php).
- Установлены и проверены публичные обработчики формы и счётчиков; PHP lint 5/5 PASS. В закрытой части заменены backend helper/worker/readiness-файлы, lint 9/9 PASS; частные каталоги 0700, config и закреплённый документ 0600. Оба временных ZIP удалены с хостинга после распаковки.
- Конфигурация LiteHost переключена с TEST на PRODUCTION для banger.su, активная БД остаётся hiadpojw_bangerstage. Опубликованный document bundle SHA-256 совпал с локальным pin `f09ea8804eb135b4b37ffa0c8d4c2bd74ef4b0ae60ccd5890e9ee201ee83926b`. Включены форма, MAX-интеграция и собственные агрегатные счётчики; retention worker и его CRON оставлены выключенными. Поставщик/территорию РФ и резервное подтверждение отметил владелец; это owner attestation, не независимый аудит провайдера.
- В БД до включения production CRON: 9 production-лидов и 2 TEST; outbox — 1 production sent и 2 TEST sent, production pending/retry = 0. Ни одну историческую заявку не переотправляли и не меняли; новая заявка в этом этапе ещё не отправлялась.
- Миграция создала site_visit_counts с нулевым стартом и только агрегатными полями; model_view_counts уже содержит 14 разрешённых моделей. Ни IP, cookies, UUID или история открытий в новых таблицах не хранятся.
- .htaccess разрешает исполнение только leads.php, model-views.php и site-visits.php, закрывает bootstrap/прочие PHP и служебные файлы; снят staging X-Robots-Tag noindex. На live: главная 200, leads OPTIONS 204, model-views GET 200 с 14 моделями, site-visits GET 405 (endpoint принимает только POST), bootstrap 403. Вызов model-views был только GET и просмотры не увеличивал.
- Test CRON заменён на production worker: PHP 8.4, каждую минуту, без --test; на момент активации dispatchable production rows не было. Следует проверить журнал фактического запуска перед/после тестового лида.
- Локальная production-сборка SHA пока временно показывает базовый HEAD 4b76a445; после commit нужна повторная сборка для нового SHA и выкладка только dist-статических файлов, без PHP/.htaccess/закрытых конфигов.
- Проверки этого этапа: полный production build PASS (163 HTML; profile online-leads; формы, модельные счётчики, посещаемость, Метрика 111684946 после consent); `npm test` PASS; release gate PASS; статические ресурсы 139/139 найдены. Ещё не проверены POST-тест формы/сохранение согласия и outbox, фактическое исполнение production CRON на новом лидe, получение production MAX владельцем, и итоговый браузерный UI после выкладки. Счётчик посещений ожидает первой штатной POST-навигации; тестовые POST намеренно не посылались.
- Серверный read-token Метрики отсутствует; включена клиентская Метрика по согласию, не заявлять о серверной выгрузке агрегированной статистики.
## 09.12.2026 — production deployed: 4080ebf

- LiteHost banger.su is serving production SHA 4080ebf427d7336e3d5859ddfd29597b17676b63 from release.json. Live smoke passed for home, catalog, model, articles, robots and populated sitemap.
- One authorized synthetic test lead was submitted through the hydrated production form. The site confirmed acceptance; owner confirmed the notification arrived in MAX. No historical leads were replayed.
- Full-page SEO comparison across 163 shared HTML files showed no broad changes to titles, descriptions, canonicals, Open Graph or schema. Indexing and sitemap were restored as requested; Logomonster SEO edits were preserved.
- Build ZIP and pre-release backup with SHA-256 are on D:; temporary host archive removed. No PHP, .htaccess, DNS or SpaceWeb changes were made by the static deployment.
- 14 model counters and footer real counters are visible. Cabinet-side Yandex Metrika event receipt and fresh post-submit SQL snapshot were not independently captured and remain unverified.
- Full report: D:\Максим\Memory\Projects\BANGER.SU\Work\2026-12-09\Production-completion\FINAL_RELEASE_STATUS_4080ebf.md.
