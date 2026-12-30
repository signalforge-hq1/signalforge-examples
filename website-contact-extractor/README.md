# Website Contact Extractor API

Extract publicly listed business emails, phone numbers, addresses, and social profiles from a website and its contact and about pages.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-website-contact-extractor)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd website-contact-extractor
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
python3 rapidapi.py "https://www.python.org"
node rapidapi.mjs "https://www.python.org"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-website-contact-extractor.p.rapidapi.com/v1/contacts/extract" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-website-contact-extractor.p.rapidapi.com" \
  -d '{
    "url": "https://www.apify.com",
    "maxPages": 2,
    "defaultCountry": "US"
  }'
```

## Copy-paste Python request

Python 3.9+, standard library only:

```python
import json, os, urllib.request

HOST = "signal-forge-website-contact-extractor.p.rapidapi.com"
payload = {
  "url": "https://www.apify.com",
  "maxPages": 2,
  "defaultCountry": "US"
}
request = urllib.request.Request(
    "https://" + HOST + "/v1/contacts/extract",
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
const HOST = "signal-forge-website-contact-extractor.p.rapidapi.com";
const response = await fetch("https://" + HOST + "/v1/contacts/extract", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
  body: JSON.stringify({
  "url": "https://www.apify.com",
  "maxPages": 2,
  "defaultCountry": "US"
}),
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) throw new Error("HTTP " + response.status + ": " + (await response.text()));
console.log(JSON.stringify(await response.json(), null, 2));
```

## Usage notes

Up to 8 pages per request. The crawler respects robots.txt and does not execute JavaScript. Only public websites are supported.

Optional DNS checks report whether an email domain publishes mail records; they do not verify individual mailboxes. Use contact data in accordance with applicable privacy and anti-spam laws.

## Sample output

An illustrative, shortened response for a fictional company, based on an example in the public RapidAPI specification. See [sample-output.json](sample-output.json) for the full response structure.

```json
{
  "data": {
    "inputUrl": "https://example.com",
    "domain": "example.com",
    "status": "success",
    "hasContacts": true,
    "name": "Acme Studio",
    "emails": [
      "hello@example.com"
    ],
    "phones": [
      "+12125550198"
    ],
    "socialProfiles": {
      "linkedin": [],
      "x": [],
      "instagram": [],
      "facebook": [],
      "youtube": [],
      "tiktok": [],
      "github": []
    },
    "addresses": [
      {
        "formatted": "100 Main Street, Seattle, WA, 98101, US",
        "streetAddress": "100 Main Street",
        "addressLocality": "Seattle",
        "addressRegion": "WA",
        "postalCode": "98101",
        "addressCountry": "US"
      }
    ],
    "contactSources": [
      {
        "type": "email",
        "value": "hello@example.com",
        "urls": [
          "https://example.com/contact"
        ]
      },
      {
        "type": "phone",
        "value": "+12125550198",
        "urls": [
          "https://example.com/contact"
        ]
      },
      {
        "type": "address",
        "value": "100 Main Street, Seattle, WA, 98101, US",
        "urls": [
          "https://example.com/contact"
        ]
      }
    ],
    "pagesCrawled": [
      "https://example.com/",
      "https://example.com/contact"
    ],
    "errors": []
  },
  "meta": {
    "requestId": "6f1c2a9e8b7d4c3a9e8f7d6c5b4a3210",
    "durationMs": 840
  }
}
```

## Pricing

This API is available through [RapidAPI](https://rapidapi.com/signalforgehq1/api/signal-forge-website-contact-extractor/pricing).

| Plan | Monthly price | Requests per month |
| --- | --- | --- |
| Basic | $0 | 50 |
| Pro | $9 | 11,000 |
| Ultra | $29 | 550,000 |
| Mega | $79 | 1,500,000 |

All RapidAPI plans have monthly hard limits with no overage charges. Pricing was checked on December 30, 2026; see the linked listing for current pricing and limits.

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
