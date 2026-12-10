<?php
declare(strict_types=1);
/** Resolve the explicitly configured serving root; missing configuration fails closed. */
function canonicalPublicRoot(array $c): string {
    $path=$c['public_root']??null;
    if (!is_string($path) || $path==='' || !preg_match('~^(?:/|[A-Za-z]:[\\\\/]|\\\\\\\\)~D',$path)) throw new RuntimeException('public_root_invalid');
    $root=realpath($path);
    if ($root===false || !is_dir($root)) throw new RuntimeException('public_root_invalid');
    return $root;
}
/** Both inputs must resolve; equality and descendants are public. */
function pathOutsidePublicRoot(string $path, string $root): bool {
    $real=realpath($path); $canonicalRoot=realpath($root);
    if ($real===false || $canonicalRoot===false || !is_dir($canonicalRoot)) return false;
    if (DIRECTORY_SEPARATOR==='\\') { $real=strtolower($real); $canonicalRoot=strtolower($canonicalRoot); }
    $prefix=rtrim($canonicalRoot,'/\\').DIRECTORY_SEPARATOR;
    return $real!==$canonicalRoot && !str_starts_with($real,$prefix);
}
