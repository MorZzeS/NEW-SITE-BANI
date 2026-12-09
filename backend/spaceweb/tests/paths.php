<?php
declare(strict_types=1);
require dirname(__DIR__).'/private/documents.php';
require __DIR__.'/fixtures.php';
$base=sys_get_temp_dir().'/backend-paths-'.bin2hex(random_bytes(8));
$root=$base.'/site'; $private=$base.'/site-private'; $checks=0; $bundle=null; $linked=false;
function pathCheck(bool $ok): void { global $checks; if (!$ok) throw new RuntimeException('path_check_failed'); $checks++; }
try {
    mkdir($base,0700); mkdir($root,0700); mkdir($private,0700);
    pathCheck(canonicalPublicRoot(['public_root'=>$root])===realpath($root));
    $rejected=false;
    try { canonicalPublicRoot([]); } catch (RuntimeException) { $rejected=true; }
    pathCheck($rejected);
    foreach (['',null,[], 'relative/path',$base.'/missing'] as $bad) {
        $rejected=false;
        try { canonicalPublicRoot(['public_root'=>$bad]); } catch (RuntimeException) { $rejected=true; }
        pathCheck($rejected);
    }
    pathCheck(!pathOutsidePublicRoot($root,$root));
    pathCheck(!pathOutsidePublicRoot($root.'/.',$root));
    pathCheck(pathOutsidePublicRoot($private,$root));
    pathCheck(!pathOutsidePublicRoot($base.'/missing',$root));
    pathCheck(!pathOutsidePublicRoot($private,$base.'/missing'));
    $bundle=syntheticBundleFile(); $bundle['public_root']=$root;
    pathCheck(approvedDocuments($bundle)===syntheticDocuments());
    copy($bundle['document_bundle_path'],$root.'/bundle.json');
    $inside=array_replace($bundle,['document_bundle_path'=>$root.'/bundle.json']);
    $rejected=false;
    try { approvedDocuments($inside); } catch (RuntimeException) { $rejected=true; }
    pathCheck($rejected);
    $linked=@symlink($root,$base.'/alias');
    if ($linked) pathCheck(!pathOutsidePublicRoot($base.'/alias/bundle.json',$root));
    else echo "Symlink check SKIP (creation unavailable)\n";
    echo "Canonical private path checks: $checks PASS\n";
} finally {
    if ($linked) unlink($base.'/alias');
    if ($bundle!==null) unlink($bundle['document_bundle_path']);
    if (is_file($root.'/bundle.json')) unlink($root.'/bundle.json');
    if (is_dir($private)) rmdir($private);
    if (is_dir($root)) rmdir($root);
    if (is_dir($base)) rmdir($base);
}
