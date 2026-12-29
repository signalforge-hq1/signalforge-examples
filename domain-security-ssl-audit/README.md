# Domain Email Security, SPF, DMARC, and SSL Audit API

Audit a domain's SPF, DMARC, DKIM, MX, CAA, and nameserver records, TLS certificate, and HTTP security headers.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-domain-email-security-and-ssl-audit-api)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd domain-security-ssl-audit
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
python3 rapidapi.py "example.com"
node rapidapi.mjs "example.com"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-domain-email-security-and-ssl-audit-api.p.rapidapi.com/v1/security/domain-audit" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-domain-email-security-and-ssl-audit-api.p.rapidapi.com" \
  -d '{
  "domain": "example.com",
  "check_ssl": true,
  "check_headers": true
}'
```

## Copy-paste Python request

Python 3.9+, standard library only:

```python
import json, os, urllib.request

HOST = "signal-forge-domain-email-security-and-ssl-audit-api.p.rapidapi.com"
payload = {
  "domain": "example.com",
  "check_ssl": True,
  "check_headers": True
}
request = urllib.request.Request(
    "https://" + HOST + "/v1/security/domain",
    data=json.dumps(payload).encode(),
    headers={"Content-Type": "application/json", "X-RapidAPI-Key": os.environ["RAPIDAPI_KEY"], "X-RapidAPI-Host": HOST},
    method="POST",
)
with urllib.request.urlopen(request, timeout=120) as response:
    print(json.dumps(json.load(response), indent=2))
```

## Copy-paste JavaScript request

Node.js 18+, no dependencies. Save the Node.js snippet as an `.mjs` file, or add `"type": "module"` to `package.json`.

```javascript
const HOST = "signal-forge-domain-email-security-and-ssl-audit-api.p.rapidapi.com";
const response = await fetch("https://" + HOST + "/v1/security/domain", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
  body: JSON.stringify({
  "domain": "example.com",
  "check_ssl": true,
  "check_headers": true
}),
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) throw new Error("HTTP " + response.status + ": " + (await response.text()));
console.log(JSON.stringify(await response.json(), null, 2));
```

## Usage notes

The response includes `data.security_score` (0–100), `data.grade`, `data.ssl`, `data.dns`, `data.http_headers`, and `data.recommendations`.

Add `dkim_selectors` to check custom DKIM selectors. Set `check_ssl` or `check_headers` to `false` to skip those checks. This is a passive configuration audit.

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs for images and PDFs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
