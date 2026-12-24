<?php
declare(strict_types=1);

// Runner fixtures only. Every table is session-local and holds synthetic IDs.
if (PHP_SAPI !== 'cli' || getenv('GITHUB_ACTIONS') !== 'true' || getenv('BANGER_RETENTION_FIXTURES') !== '1') {
    exit(78);
}
$db = new PDO('mysql:host=127.0.0.1;dbname=banger_retention_fixtures', 'root', getenv('MYSQL_PWD'), [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_EMULATE_PREPARES => false,
]);
$db->exec("SET time_zone = '+00:00'");
$db->exec("CREATE TEMPORARY TABLE fixture_leads (
    id INT PRIMARY KEY, environment VARCHAR(10) NOT NULL,
    lifecycle VARCHAR(12) NOT NULL, received_at DATETIME NOT NULL,
    purpose_ended_at DATETIME NULL, legal_hold BOOLEAN NOT NULL
) ENGINE=InnoDB");
$db->exec('CREATE TEMPORARY TABLE fixture_consents (lead_id INT PRIMARY KEY) ENGINE=InnoDB');
$db->exec('CREATE TEMPORARY TABLE fixture_outbox (lead_id INT PRIMARY KEY, state VARCHAR(12)) ENGINE=InnoDB');

$now = new DateTimeImmutable('2026-12-24T09:00:00Z');
$cutoff = $now->sub(new DateInterval('P90D'));
$timestamp = static fn(DateTimeImmutable $time): string => $time->format('Y-m-d H:i:s');
$insertLead = $db->prepare('INSERT INTO fixture_leads VALUES (?, ?, ?, ?, ?, ?)');
$insertConsent = $db->prepare('INSERT INTO fixture_consents VALUES (?)');
$insertOutbox = $db->prepare('INSERT INTO fixture_outbox VALUES (?, ?)');
$fixtures = [
    // id, environment, lifecycle, receipt time, end of purpose, legal hold, queue state
    [1, 'TEST', 'unfinished', $cutoff, null, 0, 'sent'],
    [2, 'TEST', 'unfinished', $cutoff->modify('-1 second'), null, 0, null],
    [3, 'TEST', 'unfinished', $cutoff->modify('+1 second'), null, 0, 'dead'],
    [4, 'TEST', 'completed', $cutoff, $now->modify('-1 day'), 0, 'sent'],
    [5, 'TEST', 'completed', $cutoff, $now->modify('+1 day'), 0, 'sent'],
    [6, 'TEST', 'completed', $cutoff, null, 0, 'sent'],
    [7, 'TEST', 'completed', $cutoff, $now->modify('-1 day'), 1, 'sent'],
    [8, 'TEST', 'unknown', $cutoff, null, 0, 'sent'],
    [9, 'PRODUCTION', 'unfinished', $cutoff, null, 0, 'sent'],
    [10, 'TEST', 'unfinished', $cutoff, null, 1, 'dead'],
    [15, 'TEST', 'completed', $now->modify('-2 days'), $now->modify('-1 day'), 0, 'dead'],
];
foreach (['pending', 'processing', 'retry', 'unknown'] as $index => $state) {
    $fixtures[] = [11 + $index, 'TEST', 'unfinished', $cutoff, null, 0, $state];
}
foreach ($fixtures as [$id, $environment, $lifecycle, $receipt, $ended, $hold, $queue]) {
    $insertLead->execute([$id, $environment, $lifecycle, $timestamp($receipt), $ended === null ? null : $timestamp($ended), $hold]);
    $insertConsent->execute([$id]);
    if ($queue !== null) {
        $insertOutbox->execute([$id, $queue]);
    }
}

$eligible = $db->prepare("SELECT l.id FROM fixture_leads l
    LEFT JOIN fixture_outbox o ON o.lead_id = l.id
    WHERE l.environment = 'TEST' AND l.legal_hold = 0
      AND ((l.lifecycle = 'unfinished' AND l.received_at <= ?)
        OR (l.lifecycle = 'completed' AND l.purpose_ended_at <= ?))
      AND (o.lead_id IS NULL OR o.state IN ('sent', 'dead'))
    ORDER BY l.id");
$eligible->execute([$timestamp($cutoff), $timestamp($now)]);
$ids = array_map('intval', $eligible->fetchAll(PDO::FETCH_COLUMN));
if ($ids !== [1, 2, 4, 15]) {
    throw new RuntimeException('Unexpected retention selection');
}
$snapshot = static fn(): array => [
    $db->query('SELECT id FROM fixture_leads ORDER BY id')->fetchAll(PDO::FETCH_COLUMN),
    $db->query('SELECT lead_id FROM fixture_consents ORDER BY lead_id')->fetchAll(PDO::FETCH_COLUMN),
    $db->query('SELECT lead_id FROM fixture_outbox ORDER BY lead_id')->fetchAll(PDO::FETCH_COLUMN),
];
$before = $snapshot();
$deleteChildren = static function (array $candidateIds) use ($db): void {
    $deleteOutbox = $db->prepare('DELETE FROM fixture_outbox WHERE lead_id = ?');
    $deleteConsent = $db->prepare('DELETE FROM fixture_consents WHERE lead_id = ?');
    foreach ($candidateIds as $id) {
        $deleteOutbox->execute([$id]);
        $deleteConsent->execute([$id]);
    }
};

$db->beginTransaction();
try {
    $deleteChildren($ids);
    // Duplicate key simulates a failure after the child deletes.
    $db->exec('INSERT INTO fixture_consents VALUES (3)');
    throw new RuntimeException('Expected duplicate key failure');
} catch (PDOException $error) {
    if ($error->getCode() !== '23000') {
        throw $error;
    }
} finally {
    $db->rollBack();
}
if ($snapshot() !== $before) {
    throw new RuntimeException('Partial changes survived rollback');
}

$db->beginTransaction();
try {
    $deleteChildren($ids);
    $deleteLead = $db->prepare('DELETE FROM fixture_leads WHERE id = ?');
    foreach ($ids as $id) {
        $deleteLead->execute([$id]);
    }
    $kept = array_map(static fn(array $rows): array => array_values(array_filter(
        $rows,
        static fn($id): bool => !in_array((int)$id, $ids, true)
    )), $before);
    if ($snapshot() !== $kept) {
        throw new RuntimeException('A protected fixture was deleted or an eligible fixture survived');
    }
} finally {
    $db->rollBack();
}
if ($snapshot() !== $before) {
    throw new RuntimeException('Fixture deletion was not rolled back');
}
echo "Synthetic MySQL retention selection, deletion and rollback PASS (15 fixtures)\n";
