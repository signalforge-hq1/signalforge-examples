#!/usr/bin/env bash
set -euo pipefail

if [ -z "$RAPIDAPI_KEY" ] || [ "$RAPIDAPI_KEY" = "YOUR_RAPIDAPI_KEY" ]; then
  echo "Set RAPIDAPI_KEY to YOUR_RAPIDAPI_KEY" >&2
  exit 1
fi

curl --fail-with-body --silent --show-error --max-time 120 \
  --request POST "https://signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com/v1/photo/audit" \
  --header "Content-Type: application/json" \
  --header "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  --header "X-RapidAPI-Host: signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com" \
  --data '{"image_url":"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"}'
echo
