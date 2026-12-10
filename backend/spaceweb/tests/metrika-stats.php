<?php
declare(strict_types=1);
require dirname(__DIR__) . '/private/metrika-stats.php';

$checks = 0;
$url = metrikaStatsReportUrl('2026-01-15', '2026-12-02');
$parts = parse_url($url);
parse_str($parts['query'] ?? '', $query);
if (($parts['scheme'] ?? '') !== 'https' || ($parts['host'] ?? '') !== 'api-metrika.yandex.net'
    || ($parts['path'] ?? '') !== '/stat/v1/data' || ($query['id'] ?? '') !== '111684946'
    || ($query['metrics'] ?? '') !== 'ym:s:users' || ($query['date1'] ?? '') !== '2026-01-15'
    || ($query['date2'] ?? '') !== '2026-12-02' || ($query['filters'] ?? '') !== "ym:s:isRobot=='No'") {
    throw new RuntimeException('report_query_contract');
}
$checks++;
if (metrikaStatsUsersFromBody('{"totals":[24]}') !== 24 || metrikaStatsUsersFromBody('{"totals":[0]}') !== 0) throw new RuntimeException('report_total_parse');
$checks++;
foreach (['not-json', '{"totals":[]}', '{"totals":[-1]}', '{"totals":[1.25]}', '{"totals":["many"]}'] as $bad) {
    try { metrikaStatsUsersFromBody($bad); throw new LogicException('invalid_report_accepted'); } catch (RuntimeException) { $checks++; }
}
try { metrikaStatsReportUrl('2026-12-03', '2026-12-02'); throw new LogicException('invalid_range_accepted'); } catch (RuntimeException) { $checks++; }
try { metrikaStatsReportUrl('2026-02-31', '2026-12-02'); throw new LogicException('invalid_date_accepted'); } catch (RuntimeException) { $checks++; }

$fresh = [
    'report_date' => '2026-12-02', 'period_start' => '2026-01-15',
    'today_users' => '24', 'total_users' => '1286', 'fetched_at' => '2026-12-02 12:00:00',
];
$now = new DateTimeImmutable('2026-12-02 12:14:59', new DateTimeZone('UTC'));
if (!metrikaStatsCacheIsFresh($fresh, '2026-12-02', '2026-01-15', $now)) throw new RuntimeException('cache_freshness');
$checks++;
foreach ([
    [new DateTimeImmutable('2026-12-02 12:15:00', new DateTimeZone('UTC')), '2026-12-02', '2026-01-15', $fresh],
    [$now, '2026-12-03', '2026-01-15', $fresh],
    [$now, '2026-12-02', '2026-02-01', $fresh],
    [$now, '2026-12-02', '2026-01-15', [...$fresh, 'total_users' => '20']],
    [$now, '2026-12-02', '2026-01-15', [...$fresh, 'fetched_at' => 'invalid']],
] as [$time, $day, $start, $row]) {
    if (metrikaStatsCacheIsFresh($row, $day, $start, $time)) throw new RuntimeException('stale_or_invalid_cache_accepted');
    $checks++;
}
echo "Metrika aggregation, robot filter, range and 15-minute cache checks: $checks passed\n";
