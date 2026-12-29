# Website Tech Stack and Ad Pixel Detector API

Detect the technologies, advertising pixels, analytics tools, ecommerce apps, and email provider behind a public website.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-website-tech-stack-and-ad-pixel-detector)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd website-tech-stack-detector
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
python3 rapidapi.py "https://www.allbirds.com"
node rapidapi.mjs "https://www.allbirds.com"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-website-tech-stack-and-ad-pixel-detector.p.rapidapi.com/v1/techstack/detect" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-website-tech-stack-and-ad-pixel-detector.p.rapidapi.com" \
  -d '{
    "url": "https://colourpop.com",
    "checkDns": true
  }'
```

## Copy-paste Python request

Python 3.9+, standard library only:

```python
import json, os, urllib.request

HOST = "signal-forge-website-tech-stack-and-ad-pixel-detector.p.rapidapi.com"
payload = {
  "url": "https://colourpop.com",
  "checkDns": True
}
request = urllib.request.Request(
    "https://" + HOST + "/v1/techstack/detect",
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
const HOST = "signal-forge-website-tech-stack-and-ad-pixel-detector.p.rapidapi.com";
const response = await fetch("https://" + HOST + "/v1/techstack/detect", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
  body: JSON.stringify({
  "url": "https://colourpop.com",
  "checkDns": true
}),
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) throw new Error("HTTP " + response.status + ": " + (await response.text()));
console.log(JSON.stringify(await response.json(), null, 2));
```

## Usage notes

RapidAPI analyzes one website per request. Apify analyzes a list of websites in one run and can monitor technology changes between scheduled runs.

Detection uses publicly observable HTML, headers, scripts, and Google Tag Manager containers. JavaScript is not executed, so tags that load only after user interaction may not appear.

## Batch processing with Apify

Open [this Actor on Apify](https://apify.com/signalforge_hq/website-tech-stack-ad-pixel-detector) to run it without code, or call it from code. The synchronous call waits for the run to finish (up to 300 seconds) and returns the dataset items as a JSON array. `maxTotalChargeUsd` caps what one run can cost.

### curl

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
```

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://api.apify.com/v2/acts/signalforge_hq~website-tech-stack-ad-pixel-detector/run-sync-get-dataset-items?maxTotalChargeUsd=0.10" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "websites": [
      "https://www.allbirds.com",
      "https://colourpop.com"
    ],
    "maxWebsites": 2,
    "checkDns": true,
    "checkTls": true
  }'
```

### Python

```python
import json, os, urllib.request

body = {
  "websites": [
    "https://www.allbirds.com",
    "https://colourpop.com"
  ],
  "maxWebsites": 2,
  "checkDns": True,
  "checkTls": True
}
request = urllib.request.Request(
    "https://api.apify.com/v2/acts/signalforge_hq~website-tech-stack-ad-pixel-detector/run-sync-get-dataset-items?maxTotalChargeUsd=0.10",
    data=json.dumps(body).encode(),
    headers={"Authorization": "Bearer " + os.environ["APIFY_TOKEN"], "Content-Type": "application/json"},
    method="POST",
)
with urllib.request.urlopen(request, timeout=300) as response:
    for item in json.load(response):
        print(json.dumps(item, ensure_ascii=False))
```

### JavaScript

Node.js 18+. Save the Node.js snippet as an `.mjs` file, or add `"type": "module"` to `package.json`.

```javascript
const response = await fetch(
  "https://api.apify.com/v2/acts/signalforge_hq~website-tech-stack-ad-pixel-detector/run-sync-get-dataset-items?maxTotalChargeUsd=0.10",
  {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.APIFY_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({
  "websites": [
    "https://www.allbirds.com",
    "https://colourpop.com"
  ],
  "maxWebsites": 2,
  "checkDns": true,
  "checkTls": true
}),
    signal: AbortSignal.timeout(300000),
  },
);
if (!response.ok) throw new Error("Apify HTTP " + response.status + ": " + (await response.text()));
for (const item of await response.json()) console.log(JSON.stringify(item));
```

For larger batches, [`apify_batch.py`](apify_batch.py) and [`apify-batch.mjs`](apify-batch.mjs) start a run, wait for it to finish, and download every dataset record. Pass URLs as arguments to override the sample input:

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
python3 apify_batch.py
```

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
