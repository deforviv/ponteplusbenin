#!/usr/bin/env sh
# Prints the document served by the running dev server to an A4 PDF.
# Usage: pnpm pdf [url]   (default: http://localhost:3000/document)
set -eu

URL="${1:-http://localhost:${PORT:-3000}/document}"
OUT="output/PONTE-PLUS-BENIN.pdf"

mkdir -p output public
chromium --headless=new --no-sandbox --disable-gpu --hide-scrollbars --no-pdf-header-footer \
  --run-all-compositor-stages-before-draw --virtual-time-budget=45000 \
  --print-to-pdf="$OUT" "$URL" 2>/dev/null
cp "$OUT" public/PONTE-PLUS-BENIN.pdf
pdfinfo "$OUT" | grep -E 'Pages|Page size|File size'
