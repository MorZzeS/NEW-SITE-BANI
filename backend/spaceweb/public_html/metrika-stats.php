<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('Referrer-Policy: no-referrer');
header('X-Content-Type-Options: nosniff');

require dirname(__DIR__) . '/private/readiness.php';
require dirname(__DIR__) . '/private/metrika-stats.php';

function metrikaStatsReply(int $status, array $value): never {
    http_response_code($status);
    echo json_encode($value, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
    exit;
}

function metrikaStatsCacheRow(PDO $db): ?array {
    $q = $db->prepare('SELECT report_date, period_start, today_users, total_users, fetched_at FROM site_visitor_stats_cache WHERE cache_id = 1');
    $q->execute();
    $row = $q->fetch(PDO::FETCH_ASSOC);
    return is_array($row) ? $row : null;
}

function metrikaStatsPayload(array $row): array {
    return [
        'ok' => true,
        'today' => (int)$row['today_users'],
        'total' => (int)$row['total_users'],
        'updatedAt' => (string)$row['fetched_at'],
    ];
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method !== 'GET') {
    header('Allow: GET');
    metrikaStatsReply(405, ['ok' => false]);
}
if (!empty($_GET) || !empty($_POST)) metrikaStatsReply(400, ['ok' => false]);
$bodyLength = $_SERVER['CONTENT_LENGTH'] ?? '';
if ($bodyLength !== '' && (!ctype_digit((string)$bodyLength) || (int)$bodyLength > 0)) metrikaStatsReply(400, ['ok' => false]);
if (!in_array($_SERVER['HTTPS'] ?? '', ['on', '1'], true)
    || ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') !== 'same-origin'
    || ($_SERVER['HTTP_SEC_FETCH_MODE'] ?? '') !== 'same-origin'
    || ($_SERVER['HTTP_SEC_FETCH_DEST'] ?? '') !== 'empty') {
    metrikaStatsReply(403, ['ok' => false]);
}
$userAgent = $_SERVER['HTTP_USER_AGENT'] ?? '';
if (!is_string($userAgent) || strlen($userAgent) > 512
    || preg_match('/(?:bot|crawler|spider|headlesschrome|phantomjs|lighthouse|pagespeed|playwright|puppeteer|selenium)/i', $userAgent)) {
    metrikaStatsReply(403, ['ok' => false]);
}

try {
    $config = privateConfig();
    $origins = $config['origins'] ?? [];
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if (($config['environment'] ?? '') !== 'PRODUCTION'
        || ($config['visitor_stats_enabled'] ?? false) !== true
        || ($config['visitor_stats_approved'] ?? false) !== true
        || ($config['visitor_stats_https_proxy_verified'] ?? false) !== true
        || !is_array($origins) || !$origins
        || ($origin !== '' && (!is_string($origin) || !in_array($origin, $origins, true)))) {
        metrikaStatsReply(503, ['ok' => false]);
    }
    $host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
    $allowedHosts = array_map(static function (string $approved): string {
        $parsed = parse_url($approved);
        return is_array($parsed) ? strtolower((string)($parsed['host'] ?? '') . (isset($parsed['port']) ? ':' . (int)$parsed['port'] : '')) : '';
    }, $origins);
    if ($host === '' || !in_array($host, $allowedHosts, true)) metrikaStatsReply(403, ['ok' => false]);

    $token = $config['metrika_read_token'] ?? '';
    $periodStart = $config['metrika_stats_start_date'] ?? '';
    $timezoneName = $config['metrika_stats_timezone'] ?? '';
    if (!is_string($token) || trim($token) === '' || !is_string($periodStart) || !is_string($timezoneName) || $timezoneName === '') {
        metrikaStatsReply(503, ['ok' => false]);
    }
    $timezone = new DateTimeZone($timezoneName);
    $today = (new DateTimeImmutable('now', $timezone))->format('Y-m-d');
    $start = DateTimeImmutable::createFromFormat('!Y-m-d', $periodStart, $timezone);
    if (!$start || $start->format('Y-m-d') !== $periodStart || $periodStart > $today) metrikaStatsReply(503, ['ok' => false]);

    $docroot = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    $private = realpath(dirname(__DIR__) . '/private');
    $configPath = dirname(__DIR__) . '/private/config.php';
    if (!$docroot || !$private || str_starts_with($private . DIRECTORY_SEPARATOR, $docroot . DIRECTORY_SEPARATOR) || !is_file($configPath)) {
        metrikaStatsReply(503, ['ok' => false]);
    }

    $db = operationDb($config);
    $nowUtc = new DateTimeImmutable('now', new DateTimeZone('UTC'));
    $cached = metrikaStatsCacheRow($db);
    if ($cached && metrikaStatsCacheIsFresh($cached, $today, $periodStart, $nowUtc)) {
        metrikaStatsReply(200, metrikaStatsPayload($cached));
    }

    $lockName = 'banger_metrika_stats_refresh';
    $lock = $db->prepare('SELECT GET_LOCK(?, 2)');
    $lock->execute([$lockName]);
    $locked = (int)$lock->fetchColumn() === 1;
    if (!$locked) {
        $cached = metrikaStatsCacheRow($db);
        if ($cached && metrikaStatsCacheIsFresh($cached, $today, $periodStart, new DateTimeImmutable('now', new DateTimeZone('UTC')))) {
            metrikaStatsReply(200, metrikaStatsPayload($cached));
        }
        metrikaStatsReply(503, ['ok' => false]);
    }

    $payload = null;
    try {
        $cached = metrikaStatsCacheRow($db);
        if ($cached && metrikaStatsCacheIsFresh($cached, $today, $periodStart, new DateTimeImmutable('now', new DateTimeZone('UTC')))) {
            $payload = metrikaStatsPayload($cached);
        } else {
            $todayUsers = fetchMetrikaStatsUsers($token, $today, $today);
            // This is one report over the complete range. Never add together daily unique-user totals.
            $totalUsers = fetchMetrikaStatsUsers($token, $periodStart, $today);
            if ($totalUsers < $todayUsers) throw new RuntimeException('stats_totals_inconsistent');
            $save = $db->prepare('INSERT INTO site_visitor_stats_cache (cache_id, report_date, period_start, today_users, total_users, fetched_at) VALUES (1, ?, ?, ?, ?, UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE report_date=VALUES(report_date), period_start=VALUES(period_start), today_users=VALUES(today_users), total_users=VALUES(total_users), fetched_at=VALUES(fetched_at)');
            $save->execute([$today, $periodStart, $todayUsers, $totalUsers]);
            $payload = [
                'ok' => true,
                'today' => $todayUsers,
                'total' => $totalUsers,
                'updatedAt' => (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('Y-m-d H:i:s'),
            ];
        }
    } finally {
        $release = $db->prepare('SELECT RELEASE_LOCK(?)');
        $release->execute([$lockName]);
    }
    metrikaStatsReply(200, $payload ?? ['ok' => false]);
} catch (Throwable) {
    metrikaStatsReply(503, ['ok' => false]);
}
