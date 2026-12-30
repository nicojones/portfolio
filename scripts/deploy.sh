#!/usr/bin/env bash
# Copies dist/ to the server. The CV files stay as they are there.
set -euo pipefail
cd "$(dirname "$0")/.."

target="kupfer:/var/www/kupfer/nico-static/"
if ! ssh kupfer 'cd /var/www/kupfer/nico-static/cv && ls NicolasKupfer-CV.pdf NicolasKupfer-Lebenslauf.pdf' >/dev/null; then
  echo "The CV files are missing on the server. Copy public/cv there first." >&2
  exit 1
fi

# New files first, so no visitor gets a page whose images aren't there yet.
rsync -rlt --exclude='/cv/' --exclude='*.html' dist/ "$target"
rsync -rlt --exclude='/cv/' --delete-after dist/ "$target"
echo "Live on https://nico.kupfer.es"
