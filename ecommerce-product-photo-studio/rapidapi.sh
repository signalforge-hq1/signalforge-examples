#!/usr/bin/env bash
set -euo pipefail

if [ -z "${RAPIDAPI_KEY:-}" ] || [ "${RAPIDAPI_KEY:-}" = "YOUR_RAPIDAPI_KEY" ]; then
  echo "Set RAPIDAPI_KEY to YOUR_RAPIDAPI_KEY" >&2
  exit 1
fi
mkdir -p output

curl --fail-with-body --silent --show-error --max-time 240 \
  --request POST "https://signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com/v1/photo/process" \
  --header "Content-Type: application/json" \
  --header "X-RapidAPI-Key: ${RAPIDAPI_KEY:-}" \
  --header "X-RapidAPI-Host: signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com" \
  --data @- \
  --output output/response.json <<'JSON'
{
  "image_url": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "preset": "amazon_main",
  "shadow": true,
  "output_format": "jpeg",
  "response_mode": "json"
}
JSON

if command -v python3 >/dev/null 2>&1; then
  python3 - <<'PY'
import base64
import json
from pathlib import Path

result = json.loads(Path("output/response.json").read_text())
Path("output/product-curl.jpg").write_bytes(base64.b64decode(result["image_base64"]))
print("Saved output/product-curl.jpg")
print(json.dumps(result["compliance"], indent=2))
PY
else
  echo "Saved JSON response to output/response.json"
fi
