<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
http_response_code(200);

echo json_encode([
    'service' => 'api',
    'mode' => 'standby',
    'status' => 'ok',
    'timezone' => date_default_timezone_get(),
    'timestamp_utc' => gmdate('c'),
], JSON_UNESCAPED_SLASHES);
