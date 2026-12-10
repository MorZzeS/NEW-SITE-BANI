<?php
declare(strict_types=1);
return [
    'environment' => 'PRODUCTION', 'enabled' => false, 'dry_run' => true,
    'public_root' => '', // Required absolute canonical DocumentRoot, supplied by the actual host configuration.
    'origins' => [], 'consent_version' => '', 'policy_version' => '',
    'document_bundle_path' => '', 'document_bundle_sha256' => '', // Private exact-byte approved bundle, independently pinned.
    'max_recipient_type' => '', 'max_recipient_id' => '', 'max_recipient_approved' => false,
    'approved' => false, 'db_dsn' => '', 'db_user' => '', 'db_password' => '',
    'model_views_enabled' => false, 'model_views_approved' => false, 'model_views_https_proxy_verified' => false,
    'visitor_stats_enabled' => false, 'visitor_stats_approved' => false, 'visitor_stats_https_proxy_verified' => false,
    'metrika_read_token' => '', 'metrika_stats_start_date' => '', 'metrika_stats_timezone' => '',
    'ip_hmac_key' => '', 'notify_enabled' => false, 'max_token' => '', 'max_tls_public_ca_verified' => false,
    'system_ca_bundle' => '', // Actual maintained host CA bundle, never the Ministry root alone.
    'backup_cleanup_approved' => false,
    'backup_enabled' => false, 'backup_approved' => false, 'backup_dir' => '', 'backup_key_base64' => '',
    'retention_enabled' => false, 'retention_execution_approved' => false, 'retention_seconds' => [],
    'document_archive_contract_verified' => false, // Blocked until coordinated archive/hash contract is implemented and reviewed.
    'retention_approved' => false, 'ru_storage_confirmed' => false, 'ru_backups_confirmed' => false,
];
