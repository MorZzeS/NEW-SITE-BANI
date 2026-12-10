<?php
declare(strict_types=1);
// Only the explicitly supported entry points may load this bootstrap.
$entry = realpath($_SERVER['SCRIPT_FILENAME'] ?? '');
$allowed = array_map(static fn(string $name) => realpath(__DIR__ . '/' . $name), ['leads.php', 'model-views.php', 'metrika-stats.php', 'site-visits.php']);
if (!$entry || !in_array($entry, $allowed, true)) {
    http_response_code(404);
    exit;
}
$configured = getenv('BANGER_PRIVATE_DIR');
$privateDirectory = $configured === '' ? false : realpath($configured === false ? dirname(__DIR__) . '/private' : $configured);
$documentRootValue = $_SERVER['DOCUMENT_ROOT'] ?? '';
$documentRoot = is_string($documentRootValue) && $documentRootValue !== '' ? realpath($documentRootValue) : false;
if (!$privateDirectory || !is_dir($privateDirectory) || !$documentRoot || !is_dir($documentRoot)
    || str_starts_with(rtrim($privateDirectory, '/\\') . DIRECTORY_SEPARATOR, rtrim($documentRoot, '/\\') . DIRECTORY_SEPARATOR)
    || !is_file($privateDirectory . '/config.php')) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo '{"ok":false}';
    exit;
}
return $privateDirectory;
