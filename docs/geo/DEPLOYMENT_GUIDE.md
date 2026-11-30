# Перенос одобренной сборки на SpaceWeb

Эта инструкция не означает, что публикация выполнялась. Cloud Codex не имеет доступа к production SpaceWeb или переносному диску и не публикует сайт.

1. Сверить branch/commit и одобрить PR локально; не переносить test artifact с `SITE_MODE=test`.
2. На локальной рабочей машине проверить `git status`, `git diff`, `npm ci`; сделать резервную копию production на переносной диск по `BACKUP_INSTRUCTIONS.md` и проверить архив/хеш.
3. Собрать production в чистом checkout: удалить предыдущую `dist`, unset `SITE_MODE`/`NEXT_PUBLIC_SITE_MODE` либо установить production, затем `npm run build`, `npm run check:static`, `npm run check:environment -- production`, `npm test`.
4. В `dist/index.html` проверить canonical `https://banger.su/`, отсутствие `noindex`, базовый root path и отсутствие `/NEW-SITE-BANI/`. Проверить `dist/robots.txt`, sitemap и JSON-LD. Не публиковать backend private/secrets.
5. Перенести только файлы, предусмотренные текущей ручной схемой SpaceWeb, сохраняя разрешения и PHP backend вне frontend public root согласно `backend/spaceweb/README.md`. Не менять DNS/схему публикации без отдельного решения.
6. После переноса проверить HTTPS, главную/каталог/модель/контакты, robots/sitemap, canonical, телефон и отправки/контактные переходы, изображения и PDF. Выполнить один умеренный crawl.
7. При ошибке — остановить дальнейшую публикацию и вернуть сохранённую production-версию с переносного диска согласно процедуре владельца. Затем проверить status/error logs.

Загрузка на SpaceWeb — только локальным Codex/владельцем с подтверждёнными доступами; не хранить бэкап на хостинге.
