-- Additive table for private Yandex aggregate-cache.
-- Apply only after a verified D: webroot + database backup; this migration is not run by this release task.
-- Cache contains aggregate totals only; it stores no visitor IDs, IP addresses, User-Agent, Referer, or tokens.

CREATE TABLE IF NOT EXISTS site_visitor_stats_cache (
  cache_id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  report_date DATE NOT NULL,
  period_start DATE NOT NULL,
  today_users BIGINT UNSIGNED NOT NULL,
  total_users BIGINT UNSIGNED NOT NULL,
  fetched_at DATETIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
