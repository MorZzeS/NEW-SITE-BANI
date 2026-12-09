-- Independent document-open counts, starting at zero. No import of Metrika users.
-- Run only in the dedicated BANGER.SU database after explicit approval.
-- Single aggregate row: no visitor IDs, IPs, cookies or event history.
CREATE TABLE IF NOT EXISTS site_visit_counts (
  counter_id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  counter_date DATE NOT NULL,
  today_views BIGINT UNSIGNED NOT NULL DEFAULT 0,
  total_views BIGINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO site_visit_counts (counter_id, counter_date, today_views, total_views)
VALUES (1, '1970-01-01', 0, 0);
