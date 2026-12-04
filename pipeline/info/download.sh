#!/usr/bin/env bash
# Descarcă PDF-urile din data/info/urls.txt în data/info/raw/{an}/ (sare peste ce există deja).
# Doar situri aprobate: pbinfo.ro, edupedu.ro, alba24.ro, subiecte.edu.ro. Pauză de 1 s între fișiere.
cd "$(dirname "$0")/../.." || exit 1
while read -r url; do
  case "$url" in ""|"#"*) continue ;; esac
  name=$(basename "$url")
  year=$(echo "$name" | grep -oE '20[0-9]{2}' | head -1)
  mkdir -p "data/info/raw/$year"
  out="data/info/raw/$year/$name"
  if [ ! -s "$out" ]; then
    curl -fL -m 60 -o "$out" "$url" || { echo "FAIL $url"; rm -f "$out"; continue; }
    file -b "$out" | grep -q PDF || { echo "NU E PDF $url"; rm -f "$out"; }
    sleep 1
  fi
done < data/info/urls.txt
