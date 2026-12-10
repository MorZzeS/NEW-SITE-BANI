<?php
declare(strict_types=1);
require dirname(__DIR__).'/private/readiness.php';
require __DIR__.'/fixtures.php';
$bundle=syntheticBundleFile(); $checks=0;
function readinessCheck(bool $ok): void { global $checks; if (!$ok) throw new RuntimeException('synthetic_readiness_check_failed'); $checks++; }
try {
 $c=$bundle+['synthetic_test_approved'=>true,'enabled'=>true,'approved'=>true,'environment'=>'TEST',
  'staging_only'=>true,'synthetic_admission_only'=>true,'synthetic_request_id'=>'synthetic-request-12345678',
  'synthetic_payload_sha256'=>str_repeat('a',64),'origins'=>['https://test.invalid'],
  'dry_run'=>false,'backup_enabled'=>false,'backup_approved'=>true,'retention_enabled'=>false,'retention_approved'=>false];
 readinessCheck(readiness($c));
 foreach (['synthetic_test_approved','enabled','approved','staging_only','synthetic_admission_only'] as $key) {
  $bad=$c; unset($bad[$key]); readinessCheck(!readiness($bad));
  $bad=$c; $bad[$key]='true'; readinessCheck(!readiness($bad));
 }
 foreach ([['environment'=>'PRODUCTION'],['synthetic_request_id'=>'short'],['synthetic_payload_sha256'=>'invalid'],
  ['origins'=>[]],['origins'=>['http://test.invalid']],['origins'=>['https://test.invalid/path']],
  ['origins'=>['https://user@test.invalid']],['origins'=>['https://test.invalid?x=1']],
  ['origins'=>['https://test.invalid','https://other.invalid']],['document_bundle_sha256'=>str_repeat('0',64)]] as $change) {
  readinessCheck(!readiness(array_replace($c,$change)));
 }
 foreach (['backup_enabled','retention_enabled','retention_execution_approved','backup_cleanup_approved'] as $flag) readinessCheck(!readiness(array_replace($c,[$flag=>true])));
 readinessCheck(!operationReady($c,'backup'));
 readinessCheck(!operationReady($c,'retention'));
 // TEST config is never allowed to dispatch, even if it is a legacy config with no synthetic markers.
 $testDispatch=$bundle+['enabled'=>true,'approved'=>true,'retention_approved'=>true,'ru_storage_confirmed'=>true,
  'ru_backups_confirmed'=>true,'document_archive_contract_verified'=>true,'environment'=>'TEST','origins'=>['https://test.invalid'],
  'dry_run'=>false,'notify_enabled'=>true];
 readinessCheck(!outboxDispatchReady($testDispatch));
 // Production still dispatches only after the normal readiness and notification gates pass.
 $dispatch=$bundle+['enabled'=>true,'approved'=>true,'retention_approved'=>true,'ru_storage_confirmed'=>true,
  'ru_backups_confirmed'=>true,'document_archive_contract_verified'=>true,'environment'=>'PRODUCTION','origins'=>['https://test.invalid'],
  'dry_run'=>false,'notify_enabled'=>true];
 readinessCheck(outboxDispatchReady($dispatch));
 foreach (['synthetic_test_approved','synthetic_admission_only','staging_only'] as $marker) {
  $synthetic=$dispatch; $synthetic[$marker]=true;
  readinessCheck(!outboxDispatchReady($synthetic));
 }
 // Legacy readiness still needs every historical approval, for TEST and PRODUCTION.
 $legacy=$bundle+['enabled'=>true,'approved'=>true,'retention_approved'=>true,'ru_storage_confirmed'=>true,
  'ru_backups_confirmed'=>true,'document_archive_contract_verified'=>true,'environment'=>'PRODUCTION','origins'=>['https://test.invalid']];
 readinessCheck(readiness($legacy));
 $legacy['environment']='TEST'; readinessCheck(readiness($legacy));
 foreach (['retention_approved','ru_storage_confirmed','ru_backups_confirmed','document_archive_contract_verified'] as $key) {
  $bad=$legacy; $bad[$key]=false; readinessCheck(!readiness($bad));
 }
 echo "Synthetic readiness: $checks PASS\n";
} finally { unlink($bundle['document_bundle_path']); }
