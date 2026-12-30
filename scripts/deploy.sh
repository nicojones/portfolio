#!/usr/bin/env bash
# Copies dist/ to the server. The CV files stay as they are there.
set -euo pipefail
cd "$(dirname "$0")/.."

target="kupfer:/var/www/kupfer/nico-static/"
# New files first, so no visitor gets a page whose images aren't there yet.
rsync -rlt --exclude='/cv/' --exclude='*.html' dist/ "$target"
rsync -rlt --exclude='/cv/' --delete-after dist/ "$target"
echo "Live on https://nico.kupfer.es"
