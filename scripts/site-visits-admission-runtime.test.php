<?php
declare(strict_types=1);

// CLI only. Executes the admission blocks from the actual endpoint, never its
// bootstrap or database code. Usage: php this-file.php /path/to/site-visits.php
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
function siteVisitsReply(int $status, array $value): never {
    throw new RuntimeException('reply', $status);
}
$source = file_get_contents($argv[1] ?? __DIR__ . '/../backend/spaceweb/public_html/site-visits.php');
if (!is_string($source)) throw new RuntimeException('Cannot read endpoint');
$start = strpos($source, "if ((\$_SERVER['REQUEST_METHOD']");
$end = strpos($source, '$userAgent =', $start ?: 0);
$originStart = strpos($source, '$origin =');
$originEnd = strpos($source, '// Moscow calendar date', $originStart ?: 0);
if ($start === false || $end === false || $originStart === false || $originEnd === false) {
    throw new RuntimeException('Admission block markers changed; review test extraction');
}
$admission = substr($source, $start, $end - $start) . substr($source, $originStart, $originEnd - $originStart);
$base = ['REQUEST_METHOD' => 'POST', 'HTTPS' => 'on', 'HTTP_HOST' => 'banger.su',
    'HTTP_ORIGIN' => 'https://banger.su', 'HTTP_X_BANGER_VISIT' => '1',
    'HTTP_SEC_FETCH_SITE' => 'same-origin', 'HTTP_SEC_FETCH_MODE' => 'same-origin',
    'HTTP_SEC_FETCH_DEST' => 'empty'];
$withoutMetadata = array_diff_key($base, array_flip(['HTTP_SEC_FETCH_SITE', 'HTTP_SEC_FETCH_MODE', 'HTTP_SEC_FETCH_DEST']));
$cases = [
    ['modern exact origin', $base, 200],
    ['modern opaque origin', array_replace($base, ['HTTP_ORIGIN' => 'null']), 200],
    ['modern absent origin', array_diff_key($base, ['HTTP_ORIGIN' => true]), 200],
    ['legacy exact origin', $withoutMetadata, 200],
    ['legacy absent origin', array_diff_key($withoutMetadata, ['HTTP_ORIGIN' => true]), 403],
    ['legacy opaque origin', array_replace($withoutMetadata, ['HTTP_ORIGIN' => 'null']), 403],
    ['foreign origin', array_replace($base, ['HTTP_ORIGIN' => 'https://evil.example']), 403],
    ['same-site sibling origin', array_replace($base, ['HTTP_ORIGIN' => 'https://sub.banger.su']), 403],
    ['foreign host', array_replace($base, ['HTTP_HOST' => 'evil.example']), 403],
    ['host with suffix', array_replace($base, ['HTTP_HOST' => 'banger.su.evil.example']), 403],
    ['different port', array_replace($base, ['HTTP_HOST' => 'banger.su:8443']), 403],
    ['missing host', array_diff_key($base, ['HTTP_HOST' => true]), 403],
    ['missing custom header', array_diff_key($base, ['HTTP_X_BANGER_VISIT' => true]), 403],
    ['wrong custom header', array_replace($base, ['HTTP_X_BANGER_VISIT' => '0']), 403],
    ['plain HTTP', array_replace($base, ['HTTPS' => 'off']), 403],
    ['GET', array_replace($base, ['REQUEST_METHOD' => 'GET']), 405],
    ['preflight', array_replace($base, ['REQUEST_METHOD' => 'OPTIONS']), 405],
    ['query', array_replace($base, ['QUERY_STRING' => 'x=1']), 400],
    ['nonempty length', array_replace($base, ['CONTENT_LENGTH' => '1']), 400],
    ['invalid length', array_replace($base, ['CONTENT_LENGTH' => '-1']), 400],
];
foreach (['HTTP_SEC_FETCH_SITE' => 'cross-site', 'HTTP_SEC_FETCH_MODE' => 'cors', 'HTTP_SEC_FETCH_DEST' => 'document'] as $key => $bad) {
    $cases[] = ["conflicting $key", array_replace($base, [$key => $bad]), 403];
    $cases[] = ["empty $key", array_replace($base, [$key => '']), 403];
    $cases[] = ["incomplete metadata with null origin: $key", array_replace(array_diff_key($base, [$key => true]), ['HTTP_ORIGIN' => 'null']), 403];
}
foreach ($cases as [$name, $server, $expectedStatus]) {
    $_SERVER = $server;
    $_POST = [];
    $c = ['origins' => ['https://banger.su'], 'visitor_stats_enabled' => true,
        'visitor_stats_approved' => true, 'visitor_stats_https_proxy_verified' => true, 'environment' => 'TEST'];
    try { eval($admission); $actualStatus = 200; }
    catch (RuntimeException $error) { if ($error->getMessage() !== 'reply') throw $error; $actualStatus = $error->getCode(); }
    if ($actualStatus !== $expectedStatus) throw new RuntimeException("{$name}: expected $expectedStatus, got $actualStatus");
}
echo 'Endpoint admission runtime: ' . count($cases) . " cases PASS (no bootstrap or DB executed)\n";
