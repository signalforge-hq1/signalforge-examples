#!/usr/bin/env bash
set -euo pipefail

if [ -z "${RAPIDAPI_KEY:-}" ] || [ "${RAPIDAPI_KEY:-}" = "YOUR_RAPIDAPI_KEY" ]; then
  echo "Set RAPIDAPI_KEY to YOUR_RAPIDAPI_KEY" >&2
  exit 1
fi
mkdir -p output

curl --fail-with-body --silent --show-error --max-time 120 \
  --request POST "https://signal-forge-greenhouse-lever-ashby-jobs-api.p.rapidapi.com/v1/jobs/monitor" \
  --header "Content-Type: application/json" \
  --header "X-RapidAPI-Key: ${RAPIDAPI_KEY:-}" \
  --header "X-RapidAPI-Host: signal-forge-greenhouse-lever-ashby-jobs-api.p.rapidapi.com" \
  --data @- \
  --output output/response.json <<'JSON'
{
  "boards": [
    "ashby:linear",
    "lever:outreach"
  ],
  "maxJobs": 5,
  "includeDescriptions": false
}
JSON

cat output/response.json
echo
