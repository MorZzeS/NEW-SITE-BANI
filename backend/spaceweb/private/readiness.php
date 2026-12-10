<?php
declare(strict_types=1);
require_once __DIR__.'/documents.php';
function readiness(array $c): bool {
 if (($c['synthetic_test_approved']??false)===true) {
  // Approval is restricted to the privately pinned synthetic admission, never normal collection.
  if (($c['enabled']??false)!==true || ($c['approved']??false)!==true ||
      ($c['environment']??null)!=='TEST' || ($c['staging_only']??false)!==true ||
      ($c['synthetic_admission_only']??false)!==true ||
      !is_string($c['synthetic_request_id']??null) || !preg_match('/^[A-Za-z0-9_-]{16,80}$/D',$c['synthetic_request_id']) ||
      !is_string($c['synthetic_payload_sha256']??null) || !preg_match('/^[a-f0-9]{64}$/D',$c['synthetic_payload_sha256']) ||
      !is_array($c['origins']??null) || !array_is_list($c['origins']) || count($c['origins'])!==1 ||
      !is_string($c['origins'][0])) return false;
  foreach (['backup_enabled','retention_enabled','retention_execution_approved','backup_cleanup_approved'] as $operationFlag) if (($c[$operationFlag]??false)!==false) return false;
  $origin=parse_url($c['origins'][0]);
  if (!is_array($origin) || ($origin['scheme']??null)!=='https' || empty($origin['host']) ||
      isset($origin['user']) || isset($origin['pass']) || isset($origin['path']) ||
      isset($origin['query']) || isset($origin['fragment']) ||
      !filter_var($c['origins'][0],FILTER_VALIDATE_URL)) return false;
  try { approvedDocuments($c); } catch (Throwable) { return false; }
  return true;
 }
 foreach (['enabled','approved','retention_approved','ru_storage_confirmed','ru_backups_confirmed','document_archive_contract_verified'] as $key) if (($c[$key]??false)!==true) return false;
 if (!in_array($c['environment']??'', ['TEST','PRODUCTION'],true) || !is_array($c['origins']??null) || !$c['origins']) return false;
 try { approvedDocuments($c); } catch (Throwable) { return false; }
 return true;
}
function operationReady(array $c, string $operation): bool {
 if (($c['synthetic_test_approved']??false)===true && in_array($operation,['backup','retention'],true)) return false;
 return readiness($c) && ($c['dry_run']??true)===false && ($c[$operation.'_enabled']??false)===true && ($c[$operation.'_approved']??false)===true;
}
/** Synthetic admission permits one pinned test lead, never outbound notification processing. */
function outboxDispatchReady(array $c): bool {
 if (($c['environment']??null)!=='PRODUCTION') return false;
 foreach (['synthetic_test_approved','synthetic_admission_only','staging_only'] as $marker) {
  if (($c[$marker]??false)!==false) return false;
 }
 return readiness($c) && ($c['dry_run']??true)===false && ($c['notify_enabled']??false)===true;
}
function retentionDurations(array $c): array {
 $durations=$c['retention_seconds']??[];
 foreach (['leads','consent_journal','outbox','rate_buckets','backups'] as $table) if (!is_int($durations[$table]??null) || $durations[$table]<1 || $durations[$table]>2147483647) throw new RuntimeException('retention_not_approved');
 return $durations;
}
function privateConfig(): array {
 $path=__DIR__.'/config.php'; if (!is_file($path)) throw new RuntimeException('disabled');
 $c=require $path; if (!is_array($c)) throw new RuntimeException('disabled'); return $c;
}
function operationDb(array $c): PDO {
 if (!is_string($c['db_dsn']??null) || !str_starts_with($c['db_dsn'],'mysql:') || !preg_match('/;charset=utf8mb4(?:;|$)/D',$c['db_dsn'])) throw new RuntimeException('utf8mb4_dsn_required');
 $db=new PDO($c['db_dsn'],$c['db_user'],$c['db_password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
 $db->exec("SET time_zone = '+00:00'");
 $db->exec("SET SESSION sql_mode='STRICT_ALL_TABLES,NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION'");
 return $db;
}
