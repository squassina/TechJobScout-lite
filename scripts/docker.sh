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
    docker run -d --rm --name "$NAME" \
      -v "$REPO:/usr/share/nginx/html:ro" \
      -p "$PORT:80" \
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