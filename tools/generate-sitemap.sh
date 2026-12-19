#!/usr/bin/env bash
# Regenerates docs/sitemap.xml from the HTML pages in docs/.
#
# <lastmod> comes from the last git commit that touched each page (file
# modification times are meaningless after a fresh clone). Error pages are
# excluded. Run from anywhere: ./tools/generate-sitemap.sh
set -euo pipefail

BASE_URL="https://hussain.gandhi.biz"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DOCS_DIR="$ROOT/docs"
SITEMAP_FILE="$DOCS_DIR/sitemap.xml"

{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'

  find "$DOCS_DIR" -name '*.html' -type f ! -name '404.html' | sort | while read -r file; do
    rel_path="${file#"$DOCS_DIR"/}"
    case "$rel_path" in
      index.html) url="$BASE_URL/" ;;
      */index.html) url="$BASE_URL/${rel_path%index.html}" ;;
      *) url="$BASE_URL/$rel_path" ;;
    esac

    # New or locally modified pages get today's date; committed pages their commit date.
    if git -C "$ROOT" diff --quiet HEAD -- "$file" 2>/dev/null; then
      lastmod="$(git -C "$ROOT" log -1 --format=%cs -- "$file" 2>/dev/null || true)"
    else
      lastmod=""
    fi
    [ -n "$lastmod" ] || lastmod="$(date +%Y-%m-%d)"

    printf '  <url>\n    <loc>%s</loc>\n    <lastmod>%s</lastmod>\n  </url>\n' "$url" "$lastmod"
  done

  echo '</urlset>'
} > "$SITEMAP_FILE"

echo "Sitemap written to ${SITEMAP_FILE#"$ROOT"/}"
