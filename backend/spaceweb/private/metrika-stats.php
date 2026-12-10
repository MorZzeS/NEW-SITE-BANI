<?php
declare(strict_types=1);

const METRIKA_STATS_COUNTER_ID = '111684946';
const METRIKA_STATS_CACHE_SECONDS = 900;
const METRIKA_STATS_MAX_RESPONSE_BYTES = 32768;

function metrikaStatsReportUrl(string $date1, string $date2): string {
    foreach ([$date1, $date2] as $date) {
        $parsed = DateTimeImmutable::createFromFormat('!Y-m-d', $date, new DateTimeZone('UTC'));
        if (!$parsed || $parsed->format('Y-m-d') !== $date) throw new RuntimeException('stats_date_invalid');
    }
    if ($date1 > $date2) throw new RuntimeException('stats_range_invalid');
    $query = http_build_query([
        'id' => METRIKA_STATS_COUNTER_ID,
        'metrics' => 'ym:s:users',
        'date1' => $date1,
        'date2' => $date2,
        'filters' => "ym:s:isRobot=='No'",
    ], '', '&', PHP_QUERY_RFC3986);
    return 'https://api-metrika.yandex.net/stat/v1/data?' . $query;
}

function metrikaStatsUsersFromBody(string $body): int {
    try { $report = json_decode($body, true, 16, JSON_THROW_ON_ERROR); } catch (Throwable) { throw new RuntimeException('stats_response_invalid'); }
    if (!is_array($report) || !isset($report['totals']) || !is_array($report['totals']) || !array_key_exists(0, $report['totals'])) {
        throw new RuntimeException('stats_response_invalid');
    }
    $value = $report['totals'][0];
    if ((!is_int($value) && !is_float($value) && !is_string($value)) || !is_numeric($value)) throw new RuntimeException('stats_total_invalid');
    $number = (float)$value;
    if (!is_finite($number) || $number < 0 || floor($number) !== $number || $number > PHP_INT_MAX) throw new RuntimeException('stats_total_invalid');
    return (int)$number;
}

function metrikaStatsCacheIsFresh(array $row, string $today, string $periodStart, DateTimeImmutable $nowUtc): bool {
    foreach (['report_date', 'period_start', 'fetched_at', 'today_users', 'total_users'] as $key) if (!array_key_exists($key, $row)) return false;
    if ((string)$row['report_date'] !== $today || (string)$row['period_start'] !== $periodStart) return false;
    foreach (['today_users', 'total_users'] as $key) {
        if ((!is_string($row[$key]) && !is_int($row[$key])) || !preg_match('/^\d+$/D', (string)$row[$key])) return false;
    }
    try { $fetched = new DateTimeImmutable((string)$row['fetched_at'], new DateTimeZone('UTC')); } catch (Throwable) { return false; }
    $age = $nowUtc->getTimestamp() - $fetched->getTimestamp();
    return $age >= 0 && $age < METRIKA_STATS_CACHE_SECONDS && (int)$row['total_users'] >= (int)$row['today_users'];
}

function fetchMetrikaStatsUsers(string $token, string $date1, string $date2): int {
    if (!function_exists('curl_init') || trim($token) === '' || strlen($token) > 4096 || preg_match('/[\r\n]/', $token)) {
        throw new RuntimeException('stats_client_unavailable');
    }
    $body = '';
    $handle = curl_init(metrikaStatsReportUrl($date1, $date2));
    if ($handle === false) throw new RuntimeException('stats_client_unavailable');
    try {
        curl_setopt_array($handle, [
            CURLOPT_HTTPGET => true,
            CURLOPT_RETURNTRANSFER => false,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_CONNECTTIMEOUT => 3,
            CURLOPT_TIMEOUT => 8,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_SSL_VERIFYHOST => 2,
            CURLOPT_HTTPHEADER => ['Authorization: OAuth ' . $token, 'Accept: application/json'],
            CURLOPT_USERAGENT => 'BANGER.SU-aggregate-stats/1.0',
            CURLOPT_WRITEFUNCTION => static function ($curl, string $chunk) use (&$body): int {
                if (strlen($body) + strlen($chunk) > METRIKA_STATS_MAX_RESPONSE_BYTES) return 0;
                $body .= $chunk;
                return strlen($chunk);
            },
        ]);
        $ok = curl_exec($handle);
        $status = (int)curl_getinfo($handle, CURLINFO_RESPONSE_CODE);
        if ($ok !== true || $status !== 200) throw new RuntimeException('stats_request_failed');
    } finally {
        curl_close($handle);
    }
    return metrikaStatsUsersFromBody($body);
}
