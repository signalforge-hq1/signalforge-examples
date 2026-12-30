#!/usr/bin/env bash
set -euo pipefail

if [ -z "${RAPIDAPI_KEY:-}" ] || [ "${RAPIDAPI_KEY:-}" = "YOUR_RAPIDAPI_KEY" ]; then
  echo "Set RAPIDAPI_KEY to YOUR_RAPIDAPI_KEY" >&2
  exit 1
fi
mkdir -p output

curl --fail-with-body --silent --show-error --max-time 120 \
  --request POST "https://signal-forge-shopify-and-woocommerce-product-price-api.p.rapidapi.com/v1/ecommerce/catalog" \
  --header "Content-Type: application/json" \
  --header "X-RapidAPI-Key: ${RAPIDAPI_KEY:-}" \
  --header "X-RapidAPI-Host: signal-forge-shopify-and-woocommerce-product-price-api.p.rapidapi.com" \
  --data @- \
  --output output/response.json <<'JSON'
{
  "url": "https://colourpop.com",
  "platform": "auto",
  "maxProducts": 5,
  "includeSnapshot": true
}
JSON

cat output/response.json
echo
