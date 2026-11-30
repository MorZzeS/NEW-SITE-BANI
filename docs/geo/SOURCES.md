# Источники и даты проверки

Проверено 2026-11-30. Официальные рекомендации меняются; перед каждым существенным внедрением перепроверять первоисточник.

## Официальные технические документы

- OpenAI, Overview of OpenAI Crawlers: https://developers.openai.com/api/docs/bots — роли OAI-SearchBot, GPTBot и ChatGPT-User и управление robots. Проверено 2026-11-30.
- Google Search Central, Crawling and indexing: https://developers.google.com/search/docs/crawling-indexing — crawling/indexing controls. Проверено 2026-11-30.
- Google Search Central, robots meta: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag — noindex не обнаруживается при блокировке crawl robots.txt. Проверено 2026-11-30.
- Google Search Central, structured data intro: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data — rich results не гарантируются одним markup. Проверено 2026-11-30.
- Google Search Central, Product snippets: https://developers.google.com/search/docs/appearance/structured-data/product-snippet — поля Product/Offer и требования к видимому содержимому. Проверять точную applicability для made-to-order товаров.
- Google Search Central, Google-Extended: https://developers.google.com/search/docs/crawling-indexing/google-extended — control для AI use отдельно от Google Search crawling. Проверено 2026-11-30.
- Google Crawling Infrastructure, Google-Extended: https://developers.google.com/crawling/docs/google-extended — управляет training и non-Search grounding для generative services; Search generative AI controls настраиваются отдельно в Search Console. Это важно для Gemini, поэтому решение о token требуется от владельца. Проверено 2026-11-30.
- Google Search Central, AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls — контроль AI features in Search и crawlability. Проверено 2026-11-30.
- Яндекс Вебмастер, robots.txt: https://yandex.ru/support/webmaster/ru/controlling-robot/robots-txt.html — доступ поисковому роботу. Проверено 2026-11-30.
- Яндекс, метатеги: https://yandex.ru/support/webmaster/ru/controlling-robot/metatags — meta robots и crawl prerequisites. Проверено 2026-11-30.
- Яндекс, запрет индексации/ответы Алисы AI: https://yandex.ru/support/webmaster/ru/adding-site/indexing-prohibition — описывает `YandexAdditional`/`YandexAdditionalBot` для контроля Alice AI; оба наследуют wildcard allow в нашем robots. Проверено 2026-11-30.
- Bing Webmaster Guidelines: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a — crawl/index and quality guidelines. Проверено 2026-11-30.
- Schema.org Organization: https://schema.org/Organization и WebSite: https://schema.org/WebSite — словарь типов. Проверено 2026-11-30.
- Perplexity Publishers: https://docs.perplexity.ai/guides/bots — `PerplexityBot` и `Perplexity-User`; robots/WAF guidance. Проверено 2026-11-30.

## Факты проекта и публичные endpoints

- `https://banger.su/`, `/robots.txt`, `/sitemap.xml` — HTTP статус/HTML/sitemap, проверены 2026-11-30.
- `https://morzzes.github.io/NEW-SITE-BANI/`, `/robots.txt` — тестовая публикация и noindex, проверены 2026-11-30.
- Репозиторий `https://github.com/MorZzeS/NEW-SITE-BANI`, branch main, source commit d24d05f локально на 2026-11-30.
- Владелец: правила в `AGENTS.md`, handoff в `HARNESS_HANDOFF_BANGER.md`, официальный каталог и данные в `src/data/index.ts`, legal statements в `src/data/site-legal.json`, source audit `docs/catalog-plan-sources.json`.

Конкурентные страницы перечислены в `COMPETITORS.csv`; это SERP discovery, а не независимая оценка качества/фактических claims. Отзывы/цены/производство конкурентов не перепроверялись отдельными документами. Частотность запросов не получена.
