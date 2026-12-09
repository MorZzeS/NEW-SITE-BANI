<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('Referrer-Policy: no-referrer');
header('X-Content-Type-Options: nosniff');

function siteVisitsReply(int $status, array $value): never {
    http_response_code($status);
    echo json_encode($value, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    siteVisitsReply(405, ['ok' => false]);
}
if (($_SERVER['QUERY_STRING'] ?? '') !== '' || !empty($_POST)) siteVisitsReply(400, ['ok' => false]);
$length = $_SERVER['CONTENT_LENGTH'] ?? '';
if ($length !== '' && (!ctype_digit((string)$length) || (int)$length !== 0)) siteVisitsReply(400, ['ok' => false]);
$body = file_get_contents('php://input', false, null, 0, 1);
if ($body !== '') siteVisitsReply(400, ['ok' => false]);
if (!in_array($_SERVER['HTTPS'] ?? '', ['on', '1'], true)
    || ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') !== 'same-origin'
    || ($_SERVER['HTTP_SEC_FETCH_MODE'] ?? '') !== 'same-origin'
    || ($_SERVER['HTTP_SEC_FETCH_DEST'] ?? '') !== 'empty'
    || ($_SERVER['HTTP_X_BANGER_VISIT'] ?? '') !== '1') siteVisitsReply(403, ['ok' => false]);
$userAgent = $_SERVER['HTTP_USER_AGENT'] ?? '';
if (!is_string($userAgent) || $userAgent === '' || strlen($userAgent) > 512
    || preg_match('/(?:bot|crawler|spider|headlesschrome|phantomjs|lighthouse|pagespeed|playwright|puppeteer|selenium)/i', $userAgent)) {
    siteVisitsReply(403, ['ok' => false]);
}

try {
    $privateDirectory = require __DIR__ . '/backend-bootstrap.php';
    require $privateDirectory . '/readiness.php';
    $c = privateConfig();
    if (canonicalPublicRoot($c) !== realpath($_SERVER['DOCUMENT_ROOT'] ?? '')) throw new RuntimeException('public_root_mismatch');
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $origins = $c['origins'] ?? [];
    if (($c['visitor_stats_enabled'] ?? false) !== true
        || ($c['visitor_stats_approved'] ?? false) !== true
        || ($c['visitor_stats_https_proxy_verified'] ?? false) !== true
        || !in_array($c['environment'] ?? '', ['TEST', 'PRODUCTION'], true)
        || !is_array($origins) || !$origins) siteVisitsReply(503, ['ok' => false]);
    // Both the exact HTTPS Origin and Host must match the private allowlist. No CORS.
    if (!is_string($origin) || !in_array($origin, $origins, true)) siteVisitsReply(403, ['ok' => false]);
    $parsed = parse_url($origin);
    $expectedHost = is_array($parsed) ? strtolower((string)($parsed['host'] ?? '')) . (isset($parsed['port']) ? ':' . (int)$parsed['port'] : '') : '';
    if (($parsed['scheme'] ?? '') !== 'https' || $expectedHost === ''
        || strtolower((string)($_SERVER['HTTP_HOST'] ?? '')) !== $expectedHost) siteVisitsReply(403, ['ok' => false]);

    // Moscow calendar date is part of the public counter contract; no DB timezone tables required.
    $today = (new DateTimeImmutable('now', new DateTimeZone('Europe/Moscow')))->format('Y-m-d');
    $db = operationDb($c);
    $db->beginTransaction();
    // MySQL row lock serializes increments. A delayed pre-midnight request cannot reset a newer day.
    $increment = $db->prepare('UPDATE site_visit_counts SET total_views = total_views + 1, today_views = CASE WHEN counter_date = ? THEN today_views + 1 WHEN counter_date < ? THEN 1 ELSE today_views END, counter_date = GREATEST(counter_date, ?) WHERE counter_id = 1');
    $increment->execute([$today, $today, $today]);
    if ($increment->rowCount() !== 1) throw new RuntimeException('counter_missing');
    $row = $db->query('SELECT counter_date, today_views, total_views FROM site_visit_counts WHERE counter_id = 1')->fetch(PDO::FETCH_ASSOC);
    if (!is_array($row)) throw new RuntimeException('counter_missing');
    foreach (['today_views', 'total_views'] as $key) {
        if ((!is_string($row[$key]) && !is_int($row[$key])) || !preg_match('/^\d+$/D', (string)$row[$key])
            || (float)$row[$key] > 9007199254740991) throw new RuntimeException('counter_invalid');
    }
    if ((int)$row['today_views'] > (int)$row['total_views']) throw new RuntimeException('counter_invalid');
    $db->commit();
    siteVisitsReply(200, ['ok' => true, 'today' => (int)$row['today_views'], 'total' => (int)$row['total_views']]);
} catch (Throwable) {
    if (isset($db) && $db instanceof PDO && $db->inTransaction()) $db->rollBack();
    siteVisitsReply(503, ['ok' => false]);
}
