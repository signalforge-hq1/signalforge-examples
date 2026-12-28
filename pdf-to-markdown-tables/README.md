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

### Ready-to-run Apify examples

- [PDF Table to Markdown & JSON Extractor for RAG / LLMs](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor/examples/pdf-tables-to-markdown-json-rag)
- [Batch Convert PDF Reports to Markdown for AI](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor/examples/batch-pdf-reports-to-markdown)

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs for images and PDFs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
