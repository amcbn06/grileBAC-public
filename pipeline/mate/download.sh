#!/usr/bin/env bash
# Descarcă PDF-urile din data/mate/urls.txt în data/mate/raw/{an}/ (sare peste ce există deja)
cd "$(dirname "$0")/.." || exit 1
while read -r url; do
  year=$(echo "$url" | sed -E 's#.*/bacalaureat/([0-9]{4})/.*#\1#')
  mkdir -p "data/mate/raw/$year"
  out="data/mate/raw/$year/$(basename "$url")"
  [ -s "$out" ] || { curl -sfL -m 60 -A "Mozilla/5.0" -o "$out" "$url" || echo "FAIL $url"; sleep 0.2; }
done < data/mate/urls.txt
