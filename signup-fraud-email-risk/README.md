# Signup Fraud and Disposable Email Risk API

Check signup emails for invalid syntax, disposable domains, role accounts, common typos, and missing mail records.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-signup-fraud-and-email-risk-api)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd signup-fraud-email-risk
export RAPIDAPI_KEY="YOUR_RAPIDAPI_KEY"

python3 rapidapi.py
# or
node rapidapi.mjs
# or
bash rapidapi.sh
```

Run these commands from this folder. Results are written to `output/`.

Pass your own input as the first argument to the Python or Node.js script:

```bash
python3 rapidapi.py "Jane.Doe+signup@gmail.com"
node rapidapi.mjs "Jane.Doe+signup@gmail.com"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-signup-fraud-and-email-risk-api.p.rapidapi.com/v1/fraud/email-risk" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-signup-fraud-and-email-risk-api.p.rapidapi.com" \
  -d '{
  "email": "Jane.Doe+signup@gmail.com",
  "phone": "+1 212-555-0198",
  "country_code": "US",
  "check_mx": true
}'
```

## Usage notes

Review `data.risk_score`, `data.risk_level`, `data.recommended_action`, and `data.reasons`. Use these as one signal in your signup flow.

The API checks email syntax and DNS records; it does not verify individual mailboxes. The optional phone check validates formatting only.

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs for images and PDFs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
