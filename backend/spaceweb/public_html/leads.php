<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store');
function reply(int $status, array $value): never {
    http_response_code($status); if ($status!==204) echo json_encode($value,JSON_THROW_ON_ERROR); exit;
}
if (!in_array($_SERVER['REQUEST_METHOD']??'', ['POST','OPTIONS'],true)) {
 header('Allow: POST, OPTIONS');
 reply(405,['ok'=>false]);
}
if (!in_array($_SERVER['HTTPS']??'',['on','1'],true)) reply(403,['ok'=>false]);
$privateDirectory=require __DIR__.'/backend-bootstrap.php';
$configPath=$privateDirectory.'/config.php';
require $privateDirectory.'/readiness.php';
try { $c=require $configPath; if (!is_array($c) || canonicalPublicRoot($c)!==realpath($_SERVER['DOCUMENT_ROOT']??'') || !readiness($c)) reply(503,['ok'=>false]); $c['documents']=approvedDocuments($c); }
catch (Throwable) { reply(503,['ok'=>false]); }
$origin=$_SERVER['HTTP_ORIGIN']??'';
if (!in_array($origin,$c['origins'],true)) reply(403,['ok'=>false]);
header('Access-Control-Allow-Origin: '.$origin); header('Vary: Origin');
if (($_SERVER['REQUEST_METHOD']??'')==='OPTIONS') { header('Access-Control-Allow-Methods: POST'); header('Access-Control-Allow-Headers: Content-Type'); reply(204,[]); }
if (($_SERVER['REQUEST_METHOD']??'')!=='POST') reply(405,['ok'=>false]);
if (!preg_match('/^application\/json(?:\s*;\s*charset=utf-8)?$/iD',$_SERVER['CONTENT_TYPE']??'')) reply(415,['ok'=>false]);
// Full structured configurations can exceed the old 8 KiB legacy-comment limit.
if ((int)($_SERVER['CONTENT_LENGTH']??0)>65536) reply(413,['ok'=>false]);
$body=file_get_contents('php://input',false,null,0,65537);
if ($body===false || strlen($body)>65536) reply(413,['ok'=>false]);
try { $d=json_decode($body,true,16,JSON_THROW_ON_ERROR); } catch (Throwable) { reply(400,['ok'=>false]); }
require $privateDirectory.'/admission.php';
reply(...receiveLead($d,$c,$origin,$_SERVER['REMOTE_ADDR']??'','operationDb'));
