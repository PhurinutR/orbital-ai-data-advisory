#!/bin/bash
# Orbital — one-command deploy to GitHub Pages
# Usage: bash deploy.sh "optional commit message"
set -e
cd "$(dirname "$0")"

MSG="${1:-Update site}"
TOKEN_URL="https://x-access-token:$(gh auth token)@github.com/PhurinutR/orbital-ai-data-advisory.git"

echo "→ building…"
npm run build

echo "→ committing source to main…"
git checkout -q main
git add -A
git commit -q -m "$MSG" || echo "  (no source changes)"
git push -q "$TOKEN_URL" main

echo "→ publishing dist/ to gh-pages…"
TMP=$(mktemp -d)
cp -r dist/* "$TMP/"
git checkout -q gh-pages
git rm -rfq .
cp -r "$TMP/"* .
touch .nojekyll
rm -rf "$TMP"
git add .nojekyll index.html assets favicon.svg og.png robots.txt sitemap.xml
git commit -q -m "Deploy: $MSG" || echo "  (no build changes)"
git push -q "$TOKEN_URL" gh-pages
git checkout -q main

echo "✓ deployed → https://phurinutr.github.io/orbital-ai-data-advisory/"
