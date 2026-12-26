#!/bin/sh
set -eu

PORT="${REVERB_INTERNAL_PORT:-8080}"

if [ -f /var/www/html/artisan ] && [ -f /var/www/html/vendor/autoload.php ]; then
  echo "[reverb] Laravel detected — starting Reverb WebSocket server on 0.0.0.0:${PORT}"
  exec php /var/www/html/artisan reverb:start --host=0.0.0.0 --port="${PORT}"
fi

echo "[reverb] Laravel scaffold not present yet — running standby responder on 0.0.0.0:${PORT}"
exec php -S "0.0.0.0:${PORT}" /usr/local/share/hackathon/standby-reverb.php
