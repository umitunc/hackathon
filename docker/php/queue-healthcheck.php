<?php

declare(strict_types=1);

$redisHost = getenv('REDIS_HOST') ?: 'redis';
$redisPort = (int) (getenv('REDIS_PORT') ?: 6379);
$redisPassword = getenv('REDIS_PASSWORD') ?: '';

try {
    $redis = new Redis();
    if (!$redis->connect($redisHost, $redisPort, 2.0)) {
        fwrite(STDERR, "Redis connection failed.\n");
        exit(1);
    }
    if ($redisPassword !== '' && !$redis->auth($redisPassword)) {
        fwrite(STDERR, "Redis authentication failed.\n");
        exit(1);
    }
    $pong = $redis->ping();
    if ($pong !== true && $pong !== '+PONG' && $pong !== 'PONG') {
        fwrite(STDERR, "Unexpected Redis PING response.\n");
        exit(1);
    }
} catch (Throwable $e) {
    fwrite(STDERR, 'Redis healthcheck error: ' . $e->getMessage() . "\n");
    exit(1);
}

if (is_file('/tmp/queue.ready')) {
    exit(0);
}

if (is_file('/tmp/queue.pid')) {
    $pid = trim((string) file_get_contents('/tmp/queue.pid'));
    if ($pid !== '' && ctype_digit($pid) && is_dir('/proc/' . $pid)) {
        exit(0);
    }
}

fwrite(STDERR, "Neither standby marker nor active queue worker PID found.\n");
exit(1);
