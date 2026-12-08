#!/usr/bin/env bash
# Refresh the offline data snapshots (api/_lib/data/*.json) from the live API.
#
# WHY: the site works without a VPN because the API falls back to these
# snapshots when Hygraph is unreachable. When you add or edit content in
# Hygraph (new blog post, new team member, new project), re-run this script
# WITH VPN access so Hygraph is reachable, then commit the updated JSON.
#
# USAGE:   bash scripts/refresh-snapshots.sh
# Run it from the repo root, while connected to a VPN that can reach Hygraph.
set -euo pipefail

cd "$(dirname "$0")/.."   # -> repo root

PORT="${1:-5173}"
OUT="api/_lib/data"
mkdir -p "$OUT"

echo "Starting dev server on http://127.0.0.1:${PORT} (this reaches Hygraph over your VPN)..."
npm run dev -- --port "${PORT}" --host 127.0.0.1 > /tmp/refresh-dev.log 2>&1 &
DEV_PID=$!
trap 'kill "$DEV_PID" 2>/dev/null || true' EXIT

# Wait for the server to be ready (up to ~30s).
ready=0
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:${PORT}/" >/dev/null 2>&1; then ready=1; break; fi
  sleep 1
done
if [ "$ready" -ne 1 ]; then
  echo "Dev server did not start in time. Check /tmp/refresh-dev.log." >&2
  exit 1
fi

for ep in blog team projects; do
  curl -fsS "http://127.0.0.1:${PORT}/api/${ep}" -o "${OUT}/${ep}.json"
  count=$(python3 -c "import json;d=json.load(open('${OUT}/${ep}.json'));k='posts' if '${ep}'=='blog' else ('members' if '${ep}'=='team' else 'projects');print(len(d.get(k,[])))")
  echo "  ${OUT}/${ep}.json  ($(wc -c < "${OUT}/${ep}.json") bytes, ${count} items)"
done

echo ""
echo "Done. Commit api/_lib/data/*.json so the site stays usable without VPN."
