# Источники и дата проверки

Официальные страницы ниже проверены 2026-12-01 UTC через поиск и документацию; продуктовые условия могут обновляться.

## Роботы и AI search

- OpenAI bots: https://developers.openai.com/api/docs/bots — разница `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`.
- Google gen-AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls — Googlebot/Search AI и не-Search controls.
- Google-Extended control: https://developers.google.com/crawling/docs/google-extended — модельное обучение и grounding в AI products регулируются вместе этим token; решение на этот проект вынесено владельцу.
- Google AI Search features: https://developers.google.com/search/docs/appearance/ai-features — обычная доступность Googlebot, content quality и AI result eligibility.
- Google structured data: https://developers.google.com/search/docs/appearance/structured-data/product-snippet и https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data — Product/Offer fields и ограничения rich results.
- Google robots noindex: https://developers.google.com/search/docs/crawling-indexing/robots-meta — crawler должен прочитать noindex.
- Yandex Alice AI: https://yandex.com/support/webmaster/en/yandex-ai?lang=en — `YandexAdditional`/`YandexAdditionalBot` robots control.
- Yandex verified bots: https://yandex.com/support/webmaster/en/robot-workings/check-yandex-robots.
- Yandex robots.txt: https://yandex.com/support/webmaster/en/controlling-robot/robots-txt?lang=en.
- Microsoft Bing public website guidance: https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-ai-public-websites — references Bingbot crawl access; Copilot answers separately measured.
- Bing Webmaster Guidelines: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a.
- Perplexity robots: https://docs.perplexity.ai/guides/bots.

## Structured data

- Schema.org `Organization`, `WebSite`, `Product`, `Offer`, `BreadcrumbList`, `Article`: https://schema.org/Organization, https://schema.org/WebSite, https://schema.org/Product, https://schema.org/Offer, https://schema.org/BreadcrumbList, https://schema.org/Article.
- Schema is validated against visible page data locally; it does not guarantee a rich result or citation.

## Кабинеты

- Yandex Webmaster: https://webmaster.yandex.ru/ and help docs in `analytics-setup.md`.
- Yandex Metrica: https://metrika.yandex.ru/ and consent/config guidance linked in `analytics-setup.md`.
- Yandex Business: https://business.yandex.ru/; public listing URL stored in `src/data/company-locations.json`.
- Google Search Console: https://search.google.com/search-console/about and Bing Webmaster: https://www.bing.com/webmasters/about. Exact verification steps and roles — `analytics-setup.md`.

## Факты проекта

- Source of truth: `src/data/index.ts`, `src/data/options.ts`, `src/data/catalog-color-variants.ts`; approved prices: `docs/catalog-card-prices-20261127.md`; legal descriptions: `src/data/site-legal.json`; locations: `src/data/company-locations.json`.
- Latest test branch `work/github-pages-test-20261030` SHA `07eb46c` and source commit `64005dc`; repo `main` `d24d05f` is older.
- Live checks: `banger.su/release.json` and sitemap/robots at 2026-12-01; Pages release SHA `07eb46c`.
- Existing competitor scan and 126 query core remain in `COMPETITORS.csv`/`SEMANTIC_CORE.csv`. Frequency was not invented.
