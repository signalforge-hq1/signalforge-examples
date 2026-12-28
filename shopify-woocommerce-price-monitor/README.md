# Shopify and WooCommerce Competitor Price and Stock Monitor

Extract public Shopify and WooCommerce catalogs with variants, prices, discounts, and stock availability, and track changes over time.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-shopify-and-woocommerce-product-price-api)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd shopify-woocommerce-price-monitor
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
python3 rapidapi.py "https://colourpop.com"
node rapidapi.mjs "https://colourpop.com"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-shopify-and-woocommerce-product-price-api.p.rapidapi.com/v1/ecommerce/catalog" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-shopify-and-woocommerce-product-price-api.p.rapidapi.com" \
  -d '{
  "url": "https://colourpop.com",
  "platform": "auto",
  "maxProducts": 5,
  "includeSnapshot": true
}'
```

## Usage notes

RapidAPI returns up to 100 products per request. The Python and Node.js examples save a snapshot to `output/catalog-snapshot.json` and send it on the next run for the same store. Delete that file to start fresh.

For WooCommerce, pass a store URL such as `https://www.mandarinstone.com`. The API detects the platform automatically.

The Apify examples store monitoring state in a named key-value store in your Apify account. The first run records the catalog and later runs report changes. Set `onlyChanges` to `true` to export only new, changed, and removed products.

## Batch processing with Apify

Open [this Actor on Apify](https://apify.com/signalforge_hq/shopify-woocommerce-catalog-price-monitor) to run it without code, or use the API:

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"

python3 apify_batch.py
# or
node apify-batch.mjs
```

The scripts start a run, wait for it to finish, and download all dataset records. Each run is billed according to the [Apify pricing](../README.md#apify-actors). The examples set a maximum charge of $0.10 per run; change it with `APIFY_MAX_CHARGE_USD` if you increase the batch size.

Pass one or more URLs to override the sample input:

```bash
python3 apify_batch.py "https://colourpop.com"
```

### Ready-to-run Apify examples

- [Shopify Competitor Price & Stock Monitor](https://apify.com/signalforge_hq/shopify-woocommerce-catalog-price-monitor/examples/shopify-competitor-price-stock-monitor)

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs for images and PDFs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
