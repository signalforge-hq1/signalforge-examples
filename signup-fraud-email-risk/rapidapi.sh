#!/usr/bin/env bash
set -euo pipefail

if [ -z "${RAPIDAPI_KEY:-}" ] || [ "${RAPIDAPI_KEY:-}" = "YOUR_RAPIDAPI_KEY" ]; then
  echo "Set RAPIDAPI_KEY to YOUR_RAPIDAPI_KEY" >&2
  exit 1
fi
mkdir -p output

curl --fail-with-body --silent --show-error --max-time 120 \
  --request POST "https://signal-forge-signup-fraud-and-email-risk-api.p.rapidapi.com/v1/fraud/email-risk" \
  --header "Content-Type: application/json" \
  --header "X-RapidAPI-Key: ${RAPIDAPI_KEY:-}" \
  --header "X-RapidAPI-Host: signal-forge-signup-fraud-and-email-risk-api.p.rapidapi.com" \
  --data @- \
  --output output/response.json <<'JSON'
{
  "email": "Jane.Doe+signup@gmail.com",
  "phone": "+1 212-555-0198",
  "country_code": "US",
  "check_mx": true
}
JSON

cat output/response.json
echo
