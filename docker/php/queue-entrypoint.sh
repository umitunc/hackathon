#!/bin/sh
set -eu

READY_FILE="/tmp/queue.ready"
PID_FILE="/tmp/queue.pid"
rm -f "${READY_FILE}" "${PID_FILE}"

if [ -f /var/www/html/artisan ] && [ -f /var/www/html/vendor/autoload.php ]; then
  echo "$$" > "${PID_FILE}"
  echo "[queue] Laravel detected — starting Redis queue worker"
  exec php /var/www/html/artisan queue:work redis --sleep=3 --tries=3 --max-time=3600
fi

echo "[queue] Laravel scaffold not present yet — entering signal-aware standby loop"
touch "${READY_FILE}"

cleanup() {
  echo "[queue] Caught termination signal — exiting standby cleanly"
  rm -f "${READY_FILE}"
  exit 0
}

trap cleanup INT TERM

while [ -f "${READY_FILE}" ]; do
  sleep 2 &
  wait $! || true
done
