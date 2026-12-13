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
    || ($_SERVER['HTTP_X_BANGER_VISIT'] ?? '') !== '1') siteVisitsReply(403, ['ok' => false]);
// Fetch Metadata is absent in older Safari. Reject every supplied conflicting
// value; absent metadata must be backed by an exact trusted Origin below.
$metadata = [
    'HTTP_SEC_FETCH_SITE' => 'same-origin',
    'HTTP_SEC_FETCH_MODE' => 'same-origin',
    'HTTP_SEC_FETCH_DEST' => 'empty',
];
$completeMetadata = true;
foreach ($metadata as $key => $expected) {
    if (!isset($_SERVER[$key])) { $completeMetadata = false; continue; }
    if ($_SERVER[$key] !== $expected) siteVisitsReply(403, ['ok' => false]);
}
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
    // Host is independently bound to an exact allowlisted HTTPS origin. No CORS.
    $hostOrigin = 'https://' . strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
    if (!in_array($hostOrigin, $origins, true)) siteVisitsReply(403, ['ok' => false]);
    // Same-origin/no-referrer fetch may serialize Origin as null (notably WebKit).
    // Modern browsers must then supply complete same-origin Fetch Metadata.
    // Older browsers without metadata must supply the exact trusted Origin.
    if (!is_string($origin)) siteVisitsReply(403, ['ok' => false]);
    if ($origin === '' || $origin === 'null') {
        if (!$completeMetadata) siteVisitsReply(403, ['ok' => false]);
    } elseif ($origin !== $hostOrigin) {
        siteVisitsReply(403, ['ok' => false]);
    }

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
