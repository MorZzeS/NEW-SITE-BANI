# GEO/AEO — доступность и фактическая проверка

Дата проверки: 2026-12-01. Целевая страница — banger.su; GitHub Pages остаётся noindex-тестом.

## Контроль поисковых агентов

- `OAI-SearchBot` — разрешён для поиска OpenAI; `ChatGPT-User` — разрешён для пользовательского обращения; `GPTBot` — запрещён, чтобы не открывать сбор для обучения без отдельного решения.
- `Googlebot` — разрешён для Google Search и AI-функций Search. `Google-Extended` запрещён: официальный control управляет и использованием в Gemini Apps grounding, и Google generative-model training, поэтому отдельно разделить эти цели через текущую директиву нельзя. Разрешение Google-Extended требует решения владельца.
- `YandexBot`, `YandexAdditional` и `YandexAdditionalBot` — разрешены; Яндекс документирует Additional агенты как control для ответов Алисы AI.
- `Bingbot` и `PerplexityBot` — разрешены. Robots.txt не удостоверяет реального робота; CDN/WAF и поисковые панели ещё надо проверить.
- Общий `* Allow: /` сохраняет доступ обычным crawler. `robots.txt` не используется вместо test noindex.

## Schema и содержимое

Product/Offer добавлен только к 14 действующим моделям из `publishedSaunas`. Используется опубликованная базовая цена в RUB, SKU из артикула BG, URL карточки и видимые размер/площадь. Нет availability, review, aggregateRating или stock claims. Organization/WebSite используют BANGER.SU, BANGER и «Бани Герасимов». BreadcrumbList добавлен к страницам моделей; Article/BreadcrumbList уже присутствовал у статей.

JSON-LD может помочь поиску понять опубликованное содержимое; он не гарантирует показ rich result или цитирование генеративным сервисом. Региональные и технические утверждения в черновиках ждут проверки владельца.

## Реальная видимость ИИ

Фактические ответы в ChatGPT Search, Алисе, Gemini, Perplexity и Copilot на этой сессии не измерялись: доступных разрешённых аккаунтов/платных API нет. Общая web-search выдача не выдаётся за ответ ИИ. Существующий набор из 50 запросов сохранён, статус — `NOT_MEASURED`, журнал пока без результатов. Методика еженедельной и ежемесячной проверки и шаблоны отчёта находятся в `AI_VISIBILITY_MONITORING.md` и `monitoring/`.
