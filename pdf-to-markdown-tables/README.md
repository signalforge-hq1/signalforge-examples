# PDF to Markdown and JSON Table Extractor for RAG

Convert PDFs into Markdown, plain text, and structured JSON tables for retrieval-augmented generation (RAG), search, and LLM pipelines.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-pdf-to-markdown-and-table-extractor)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd pdf-to-markdown-tables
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
python3 rapidapi.py "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
node rapidapi.mjs "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-pdf-to-markdown-and-table-extractor.p.rapidapi.com/v1/pdf/extract" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-pdf-to-markdown-and-table-extractor.p.rapidapi.com" \
  -d '{
  "url": "https://www.irs.gov/pub/irs-pdf/f1040es.pdf",
  "pageRange": "1-3",
  "maxPages": 3,
  "extractTables": true,
  "tableMode": "lines"
}'
```

## Copy-paste Python request

Python 3.9+, standard library only:

```python
import json, os, urllib.request

HOST = "signal-forge-pdf-to-markdown-and-table-extractor.p.rapidapi.com"
payload = {
  "url": "https://www.irs.gov/pub/irs-pdf/f1040es.pdf",
  "pageRange": "1-3",
  "maxPages": 3,
  "extractTables": True,
  "tableMode": "lines"
}
request = urllib.request.Request(
    "https://" + HOST + "/v1/pdf/extract",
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
const HOST = "signal-forge-pdf-to-markdown-and-table-extractor.p.rapidapi.com";
const response = await fetch("https://" + HOST + "/v1/pdf/extract", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
  body: JSON.stringify({
  "url": "https://www.irs.gov/pub/irs-pdf/f1040es.pdf",
  "pageRange": "1-3",
  "maxPages": 3,
  "extractTables": true,
  "tableMode": "lines"
}),
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) throw new Error("HTTP " + response.status + ": " + (await response.text()));
console.log(JSON.stringify(await response.json(), null, 2));
```

## Usage notes

RapidAPI accepts one PDF per request and extracts up to 20 pages. Apify processes batches and extracts up to 200 pages per PDF.

Set `tableMode` to `text` for borderless tables. Check `metadata.needsOcr` and `warnings`, because scanned PDFs may require OCR.

## Batch processing with Apify

Open [this Actor on Apify](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor) to run it without code, or use the API:

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"

python3 apify_batch.py
# or
node apify-batch.mjs
```

The scripts start a run, wait for it to finish, and download all dataset records. Each run is billed according to the [Apify pricing](../README.md#apify-actors). The examples set a maximum charge of $0.10 per run; change it with `APIFY_MAX_CHARGE_USD` if you increase the batch size.

Pass one or more URLs to override the sample input:

```bash
python3 apify_batch.py "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
```

### Copy-paste Apify requests (curl, Python, JavaScript)

The synchronous call waits for the run to finish (up to 300 seconds) and returns the dataset items as a JSON array. `maxTotalChargeUsd` caps what one run can cost.

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"

curl --fail-with-body --silent --show-error \
  -X POST "https://api.apify.com/v2/acts/signalforge_hq~pdf-tables-markdown-extractor/run-sync-get-dataset-items?maxTotalChargeUsd=0.10" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "pdfUrls": [
      "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
    ],
    "pageRange": "1-3",
    "maxPages": 3,
    "maxFiles": 1,
    "extractTables": true,
    "tableMode": "lines"
  }'
```

Python 3.9+:

```python
import json, os, urllib.request

body = {
  "pdfUrls": [
    "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
  ],
  "pageRange": "1-3",
  "maxPages": 3,
  "maxFiles": 1,
  "extractTables": True,
  "tableMode": "lines"
}
request = urllib.request.Request(
    "https://api.apify.com/v2/acts/signalforge_hq~pdf-tables-markdown-extractor/run-sync-get-dataset-items?maxTotalChargeUsd=0.10",
    data=json.dumps(body).encode(),
    headers={"Authorization": "Bearer " + os.environ["APIFY_TOKEN"], "Content-Type": "application/json"},
    method="POST",
)
with urllib.request.urlopen(request, timeout=300) as response:
    for item in json.load(response):
        print(json.dumps(item, ensure_ascii=False))
```

Node.js 18+. Save the Node.js snippet as an `.mjs` file, or add `"type": "module"` to `package.json`.

```javascript
const response = await fetch(
  "https://api.apify.com/v2/acts/signalforge_hq~pdf-tables-markdown-extractor/run-sync-get-dataset-items?maxTotalChargeUsd=0.10",
  {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.APIFY_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({
  "pdfUrls": [
    "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
  ],
  "pageRange": "1-3",
  "maxPages": 3,
  "maxFiles": 1,
  "extractTables": true,
  "tableMode": "lines"
}),
    signal: AbortSignal.timeout(300000),
  },
);
if (!response.ok) throw new Error("Apify HTTP " + response.status + ": " + (await response.text()));
for (const item of await response.json()) console.log(JSON.stringify(item));
```

### Ready-to-run Apify examples

- [PDF Table to Markdown & JSON Extractor for RAG / LLMs](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor/examples/pdf-tables-to-markdown-json-rag)
- [Batch Convert PDF Reports to Markdown for AI](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor/examples/batch-pdf-reports-to-markdown)

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs for images and PDFs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
