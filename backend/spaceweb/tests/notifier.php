<?php
declare(strict_types=1);
require dirname(__DIR__).'/private/notifier.php';
require_once dirname(__DIR__).'/private/ca.php';
// Exercise the file fallback even on runtimes that support CAINFO_BLOB; no network.
$caBytes=file_get_contents(dirname(__DIR__).'/private/certs/mincifry-ca.pem');
$caFile=null;
try {
 $caFile=privateCaBundleFile($caBytes,['public_root'=>__DIR__]);
 if (file_get_contents($caFile)!==$caBytes || (fileperms($caFile)&0777)!==0600 ||
     !pathOutsidePublicRoot($caFile,canonicalPublicRoot(['public_root'=>__DIR__]))) throw new RuntimeException('ca_file_fallback');
 foreach ([[],['public_root'=>dirname(__DIR__).'/private'],['public_root'=>dirname(__DIR__)]] as $bad) {
  try { $unexpected=privateCaBundleFile($caBytes,$bad); unlink($unexpected); throw new LogicException('ca_public_file_accepted'); }
  catch (RuntimeException) {}
 }
} finally { if ($caFile!==null) unlink($caFile); }
if ($caFile===null || file_exists($caFile)) throw new RuntimeException('ca_file_cleanup');
echo "Private CA file fallback checks: 5 PASS\n";
$cases=[
 [200,'{"message":{"body":{"mid":"synthetic-message"}}}',0,'sent'],
 [200,'{}',0,'unknown'],[429,'{}',0,'retry'],[401,'{}',0,'dead'],
 [500,'{}',0,'unknown'],[0,'',28,'unknown'],[200,'invalid',0,'unknown']
];
foreach ($cases as $i=>[$status,$body,$error,$expected]) {
 if (deliveryOutcome($status,$body,$error)['state']!==$expected) { fwrite(STDERR,"FAIL outcome $i\n"); exit(1); }
}
// A callable fake is the only delivery adapter used by integration.php.
foreach ([[],['max_recipient_approved'=>false,'max_recipient_type'=>'user_id','max_recipient_id'=>'123'],['max_recipient_approved'=>true,'max_recipient_type'=>'user_id','max_recipient_id'=>'123&chat_id=456'],['max_recipient_approved'=>true,'max_recipient_type'=>'user_id','max_recipient_id'=>'-123'],['max_recipient_approved'=>true,'max_recipient_type'=>'user_id','max_recipient_id'=>'9223372036854775808']] as $c) {
 try {maxRecipientQuery($c);throw new LogicException('recipient_should_fail');}catch(RuntimeException){}
}
if(maxRecipientQuery(['max_recipient_approved'=>true,'max_recipient_type'=>'chat_id','max_recipient_id'=>'-123'])!=='chat_id=-123')throw new RuntimeException('recipient_query');
if(maxRecipientQuery(['max_recipient_approved'=>true,'max_recipient_type'=>'chat_id','max_recipient_id'=>'-9223372036854775808'])!=='chat_id=-9223372036854775808')throw new RuntimeException('recipient_int64');
echo "Private recipient checks: 7 PASS\n";
$testConfig=['environment'=>'TEST','max_test_destination'=>['token'=>'synthetic-test','recipient_type'=>'chat_id','recipient_id'=>'-123','approved'=>true]];
$productionConfig=['environment'=>'PRODUCTION','max_token'=>'synthetic-production','max_recipient_type'=>'user_id','max_recipient_id'=>'456','max_recipient_approved'=>true];
if (outboxEnvironment(['--test'],$testConfig)!=='TEST' || outboxEnvironment([],$productionConfig)!=='PRODUCTION') throw new RuntimeException('worker_mode');
foreach ([[[],$testConfig],[['--test'],$productionConfig],[['--invalid'],$testConfig]] as [$args,$config]) {
 try {outboxEnvironment($args,$config);throw new LogicException('worker_mode_should_fail');}catch(RuntimeException){}
}
if (maxDestination($testConfig)!==['token'=>'synthetic-test','recipient'=>'chat_id=-123'] ||
    maxDestination($productionConfig)!==['token'=>'synthetic-production','recipient'=>'user_id=456']) throw new RuntimeException('worker_destination');
$unapproved=$testConfig;$unapproved['max_test_destination']['approved']=false;
foreach ([$testConfig+$productionConfig,$unapproved,['environment'=>'TEST']+$productionConfig,['environment'=>'PRODUCTION']+$testConfig] as $config) {
 try {maxDestination($config);throw new LogicException('unsafe_destination');}catch(RuntimeException){}
}
try {notifyMax(['environment'=>'PRODUCTION'],$testConfig);throw new LogicException('foreign_delivery');}catch(RuntimeException $e){if ($e->getMessage()!=='worker_environment_mismatch') throw $e;}
echo "Worker isolation and destination checks: PASS\n";
echo 'Offline outcome checks: '.count($cases)."\n";
