# Задачи направления

## Выполнено

- Проверен репозиторий, инструкции, текущий branch, production/test публичные endpoints.
- Зафиксирован baseline: production indexable, GitHub Pages noindex; source/deploy mismatch отмечен.
- Добавлена двухрежимная сборка, test basePath/noindex и проверки environment.
- Добавлен безопасный JSON-LD Organization/WebSite без неподтверждённых offers/reviews.
- robots.txt сохраняет доступ поиска и исключает GPTBot/Google-Extended для training control.
- Добавлен еженедельный moderate-rate read-only production monitor: sitemap HTML canonical/noindex/JSON-LD + ограниченный sample изображений.
- Добавлена проверка test-сборки на pull request без Pages deploy и без write permissions.
- Test/production builds проходят environment checks; backend и weather suites проходят, visual release check проходит.
- Live sitemap crawl: 69/69 страниц, canonical/noindex/schema проверены без ошибок; 40 image URLs из 233 уникальных кандидатов вернули HTTP 200.
- Создана документация GEO, 50 контрольных запросов и контентный план.
- Ветка отправлена и открыт draft PR #2: https://github.com/MorZzeS/NEW-SITE-BANI/pull/2; merge и публикация не выполнялись.

## Требует проверки

- Полный link/metadata crawl production вне sitemap; browser/mobile QA; schema validator извне.
- Завершение GitHub Actions по PR #2; подтверждение GitHub Pages SHA и production commit на SpaceWeb.
- Подробный ценовой анализ конкурентов с нормализованными комплектациями.

## Требует доступа

- Search Console, Яндекс Вебмастер, Bing Webmaster, Метрика, CRM и реальные lead/sales данные.
- SpaceWeb панели и логи; пользовательский переносной диск.
- Официальные соцсети/профили и их владельцы.

## Требует решения владельца

- Спецификация утеплителя, каталожные варианты бруса/исключённых моделей, контакты, адреса, производство, география, гарантии, цены и доставка.
- Публикация страниц/контента и external listings; policy GPTBot/Google-Extended.
- Решение о принятии PR; создание/перенос production сборки по внутреннему workflow.

## Заблокировано

- Нельзя подтвердить source production commit или service origin только по HTTP ответу.
- Нельзя заявить созданный production backup — доступа к диску нет.
- Нельзя заявить фактические AI mentions, search rankings или volume без сервисных/аналитических источников.

## Запланировано

- После подтверждения фактов: добавить schema Product только где валидны данные; подключить analytics; провести browser/mobile QA; завершить конкурентную выборку и географию; согласовать перенос на SpaceWeb.
