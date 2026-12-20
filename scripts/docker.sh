#!/usr/bin/env sh
set -eu

REPO="$(cd "$(dirname "$0")/.." && pwd)"
NAME=techjobscout-lite
PORT=8090

case "${1:-start}" in
  start)
    if [ -n "$(docker ps -q --filter name=^/${NAME}$)" ]; then
      echo "$NAME already running"
      exit 0
    fi
    docker rm -f "$NAME" >/dev/null 2>&1 || true
    # Mount only what the browser loads, on localhost only: the repo may hold a CV or profile JSON.
    docker run -d --rm --name "$NAME" \
      -v "$REPO/index.html:/usr/share/nginx/html/index.html:ro" \
      -v "$REPO/app.js:/usr/share/nginx/html/app.js:ro" \
      -v "$REPO/llm-ui.js:/usr/share/nginx/html/llm-ui.js:ro" \
      -v "$REPO/styles.css:/usr/share/nginx/html/styles.css:ro" \
      -v "$REPO/src:/usr/share/nginx/html/src:ro" \
      -p "127.0.0.1:$PORT:80" \
      nginx:alpine
    echo "App: http://localhost:$PORT/"
    ;;
  stop)
    if docker ps -q --filter name=^/${NAME}$ | grep -q .; then
      docker stop "$NAME"
      echo "$NAME stopped"
    else
      echo "$NAME not running"
    fi
    ;;
  *)
    echo "usage: $0 {start|stop}" >&2
    exit 1
    ;;
esac