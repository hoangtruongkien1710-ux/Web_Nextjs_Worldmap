#!/usr/bin/env bash
# Cập nhật web trên VPS bằng một lệnh. Chép vào /usr/local/bin/worldmap-deploy.
set -euo pipefail
APPDIR=/home/worldmap/app
ENVF=/home/worldmap/config/app.env
as_app() { sudo -u worldmap -H bash -c "set -euo pipefail; cd $APPDIR; set -a; . $ENVF; set +a; export NODE_OPTIONS=--max-old-space-size=1536; $1"; }

echo "== git pull"; sudo -u worldmap -H git -C "$APPDIR" pull --ff-only origin main
echo "== npm ci";   as_app "npm ci --no-audit --no-fund --loglevel=error"
echo "== database"; as_app "npm run migrate"
echo "== build";    as_app "npm run build"
echo "== restart";  systemctl restart worldmap

for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/ || true)
  [ "$code" = 200 ] && { echo "OK"; exit 0; }
  sleep 2
done
echo "LOI: ma $code. Xem: journalctl -u worldmap -n 100" >&2
exit 1
