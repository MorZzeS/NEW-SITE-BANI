<?php
declare(strict_types=1);
require dirname(__DIR__).'/private/admission.php';
require __DIR__.'/fixtures.php';
$d=syntheticLead((int)floor(microtime(true)*1000));
$c=['environment'=>'TEST','staging_only'=>true,'synthetic_admission_only'=>true,
    'synthetic_request_id'=>$d['requestId'],'synthetic_payload_sha256'=>bin2hex(leadPayloadHash($d)),
    'dry_run'=>false,'ip_hmac_key'=>str_repeat('synthetic-key-',4)];
$checks=0;
function gateCheck(bool $ok): void { global $checks; if (!$ok) throw new RuntimeException('synthetic_gate_check_failed'); $checks++; }
function gateCall(mixed $data,array $config): array {
    $calls=0;
    $response=receiveLead($data,$config,'https://test.invalid','192.0.2.1',static function(array $ignored) use (&$calls): never {
        $calls++;
        throw new RuntimeException('synthetic_no_database');
    });
    return [$response,$calls];
}
$missingFlag=$c; unset($missingFlag['synthetic_admission_only']);
$missingPin=$c; unset($missingPin['synthetic_payload_sha256']);
$missingId=$c; unset($missingId['synthetic_request_id']);
foreach ([$missingFlag,$missingPin,$missingId,
    array_replace($c,['environment'=>'PRODUCTION']),
    array_replace($c,['synthetic_admission_only'=>false]),
    array_replace($c,['synthetic_admission_only'=>'true']),
    array_replace($c,['synthetic_payload_sha256'=>'invalid']),
    array_replace($c,['synthetic_request_id'=>'short']),
    array_replace($c,['staging_only'=>'true'])] as $bad) {
    [$response,$calls]=gateCall($d,$bad);
    gateCheck($response===[403,['ok'=>false]] && $calls===0);
}
foreach ([null,array_replace($d,['requestId'=>'different-synthetic-id']),array_replace($d,['name'=>'Other Synthetic'])] as $bad) {
    [$response,$calls]=gateCall($bad,$c);
    gateCheck($response===[403,['ok'=>false]] && $calls===0);
}
[$response,$calls]=gateCall($d,$c);
gateCheck($calls===1 && $response[0]===503 && $response[1]['admitted']===null);
// Pinning deliberately permits refreshed timing fields for idempotent retries.
[$response,$calls]=gateCall(array_replace($d,['createdAt'=>'2030-01-01T00:00:00.000Z','startedAt'=>1]),$c);
gateCheck($calls===1);
$normal=['environment'=>'PRODUCTION','dry_run'=>false,'ip_hmac_key'=>str_repeat('synthetic-key-',4)];
[$response,$calls]=gateCall($d,$normal);
gateCheck($calls===1);
$syntheticOnly=$c; unset($syntheticOnly['staging_only']);
[$response,$calls]=gateCall(array_replace($d,['comment'=>'Changed synthetic']),$syntheticOnly);
gateCheck($response===[403,['ok'=>false]] && $calls===0);
echo "Synthetic admission gate: $checks PASS\n";
