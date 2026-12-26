<?php

declare(strict_types=1);

$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($uri === '/health' || $uri === '/healthz' || str_starts_with($uri, '/app')) {
    http_response_code(200);
    echo json_encode([
        'service' => 'reverb',
        'mode' => 'standby',
        'status' => 'ok',
        'path' => $uri,
        'timestamp_utc' => gmdate('c'),
    ], JSON_UNESCAPED_SLASHES);
    return true;
}

http_response_code(404);
echo json_encode([
    'service' => 'reverb',
    'mode' => 'standby',
    'status' => 'not_found',
], JSON_UNESCAPED_SLASHES);
return true;
