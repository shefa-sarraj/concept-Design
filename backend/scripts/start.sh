#!/bin/sh
# How the API starts on a server: bring the tables up to date, then serve.
#
# --proxy-headers: the host's proxy says who the visitor is (X-Forwarded-For),
# so rate limits count each visitor, not the proxy.
# Content is not seeded here: seeding would undo the admin's edits. Seed once, by hand.
set -e
alembic upgrade head
exec uvicorn app.main:app --host 0.0.0.0 --port "${PORT:-8000}" \
  --proxy-headers --forwarded-allow-ips '*'
