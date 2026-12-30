#!/usr/bin/env bash
set -euo pipefail

if [ -z "${RAPIDAPI_KEY:-}" ] || [ "${RAPIDAPI_KEY:-}" = "YOUR_RAPIDAPI_KEY" ]; then
  echo "Set RAPIDAPI_KEY to YOUR_RAPIDAPI_KEY" >&2
  exit 1
fi
mkdir -p output

curl --fail-with-body --silent --show-error --max-time 120 \
  --request POST "https://signal-forge-website-tech-stack-and-ad-pixel-detector.p.rapidapi.com/v1/techstack/detect" \
  --header "Content-Type: application/json" \
  --header "X-RapidAPI-Key: ${RAPIDAPI_KEY:-}" \
  --header "X-RapidAPI-Host: signal-forge-website-tech-stack-and-ad-pixel-detector.p.rapidapi.com" \
  --data @- \
  --output output/response.json <<'JSON'
{
  "url": "https://colourpop.com",
  "checkDns": true
}
JSON

cat output/response.json
echo
