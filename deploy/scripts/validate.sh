#!/bin/bash
set -euo pipefail

# Wait for the app to answer its health check
for i in $(seq 1 15); do
  if curl -fs http://localhost:3000/health > /dev/null; then
    echo "App is healthy."
    exit 0
  fi
  echo "Waiting for app... ($i/15)"
  sleep 2
done

echo "Health check failed. Recent container logs:"
docker logs --tail 30 notes-app || true
exit 1
