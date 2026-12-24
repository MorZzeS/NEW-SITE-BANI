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

// A separate additive draft table models explicit operator decisions. Old rows remain unclassified.
$createLifecycle = static function () use ($db): void {
    $db->exec("CREATE TEMPORARY TABLE IF NOT EXISTS fixture_lifecycle (
        lead_id INT PRIMARY KEY, lifecycle VARCHAR(12) NOT NULL,
        decided_at DATETIME NOT NULL, actor VARCHAR(30) NOT NULL, reason VARCHAR(40) NOT NULL
    ) ENGINE=InnoDB");
};
$createLifecycle();
$decide = static function (string $actor, int $id, string $state, string $reason) use ($db, $now, $timestamp): void {
    if ($actor !== 'synthetic-owner') {
        throw new DomainException('Decision requires the authorized operator');
    }
    $db->prepare('INSERT INTO fixture_lifecycle VALUES (?, ?, ?, ?, ?)')
        ->execute([$id, $state, $timestamp($now), $actor, $reason]);
};
try {
    $decide('synthetic-outsider', 1, 'completed', 'purpose_reached');
    throw new RuntimeException('Unexpected decision by an unauthorized actor');
} catch (DomainException) {
    // Refusal must not create metadata.
}
$decide('synthetic-owner', 4, 'completed', 'purpose_reached');
$createLifecycle();
$readLifecycle = static fn(): array => $db->query('SELECT * FROM fixture_lifecycle ORDER BY lead_id')->fetchAll(PDO::FETCH_ASSOC);
$metadata = $readLifecycle();
if (count($metadata) !== 1 || (int)$metadata[0]['lead_id'] !== 4 || $metadata[0]['reason'] !== 'purpose_reached') {
    throw new RuntimeException('Manual decision or repeat migration failed');
}
$unclassified = $db->query("SELECT COALESCE(m.lifecycle,'unknown') FROM fixture_leads l
    LEFT JOIN fixture_lifecycle m ON m.lead_id = l.id WHERE l.id = 1")->fetchColumn();
if ($unclassified !== 'unknown') {
    throw new RuntimeException('Legacy queue state must not classify a lead');
}

// Every delivered part must have a successful, known result before marking the copy removed.
$removed = static function (array $parts, array $responses): bool {
    if ($parts === [] || count(array_unique($parts)) !== count($parts)) {
        return false;
    }
    foreach ($parts as $part) {
        if (($responses[$part]['status'] ?? 0) !== 200 || ($responses[$part]['success'] ?? false) !== true) {
            return false;
        }
    }
    return true;
};
$ok = ['status' => 200, 'success' => true];
$parts = ['synthetic-part-a', 'synthetic-part-b'];
if (!$removed($parts, array_fill_keys($parts, $ok))
    || $removed($parts, [$parts[0] => $ok])
    || $removed($parts, [$parts[0] => $ok, $parts[1] => ['status' => 200, 'success' => false]])
    || $removed([$parts[0], $parts[0]], [$parts[0] => $ok])
    || $removed([], [])
    || $snapshot() !== $before) {
    throw new RuntimeException('MAX fixture reconciliation altered source data or accepted an incomplete result');
}

$db->exec('DROP TEMPORARY TABLE fixture_lifecycle');
if ($snapshot() !== $before) {
    throw new RuntimeException('Dropping synthetic metadata touched the original rows');
}
$createLifecycle();
$restoreDecision = $db->prepare('INSERT INTO fixture_lifecycle VALUES (?, ?, ?, ?, ?)');
foreach ($metadata as $row) {
    $restoreDecision->execute(array_values($row));
}
if ($readLifecycle() !== $metadata || $snapshot() !== $before) {
    throw new RuntimeException('Synthetic metadata restore failed');
}
echo "Synthetic lifecycle migration, rollback, restore and MAX copy reconciliation PASS\n";
