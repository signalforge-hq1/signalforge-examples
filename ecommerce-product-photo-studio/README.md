# AI Product Photo Background Removal for Amazon and Shopify

Remove product photo backgrounds with AI and save marketplace-ready images with an automated Amazon and Shopify compliance report.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-e-commerce-product-photo-studio-api)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd ecommerce-product-photo-studio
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
python3 rapidapi.py "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
node rapidapi.mjs "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com/v1/photo/process" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com" \
  -d '{
  "image_url": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "preset": "amazon_main",
  "shadow": true,
  "output_format": "jpeg",
  "response_mode": "json"
}'
```

## Usage notes

| Preset | Output |
| --- | --- |
| `amazon_main` | 2000 × 2000, pure white |
| `shopify_square` | 2048 × 2048, white |
| `ebay_listing` | 1600 × 1600, white |
| `instagram_post` | 1080 × 1080, light gray |
| `transparent_cutout` | Transparent image with original product proportions |
| `custom` | Your own background and dimensions |

RapidAPI uses snake_case fields and a boolean `shadow`. Apify uses camelCase fields and the `shadow` values `default`, `soft_drop`, or `none`.

The first GPU request may take longer while the model starts. Python and Node.js allow up to 240 seconds for each RapidAPI photo request.

## Other photo styles

```bash
python3 rapidapi.py "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png" shopify_square
node rapidapi.mjs "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png" transparent_cutout
```

## Check Amazon and Shopify compliance

The processing response already includes a `compliance` report. To audit an existing image without generating a new one, use the audit endpoint with a public image URL or a local file:

```bash
python3 check_compliance.py output/product-amazon_main.jpg
node check-compliance.mjs output/product-amazon_main.jpg
bash check-compliance.sh
```

The audit returns `pass_amazon_main`, `pass_shopify`, and `recommendations`. These are automated pixel checks; review images manually for text, logos, watermarks, and marketplace-specific requirements. Set the RapidAPI `shadow` field to `false`, or the Apify `shadow` field to `"none"`, for a completely shadow-free main image.

## Batch processing with Apify

Open [this Actor on Apify](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio) to run it without code, or use the API:

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"

python3 apify_batch.py
# or
node apify-batch.mjs
```

The scripts start a run, wait for it to finish, and download all dataset records. Each run is billed according to the [Apify pricing](../README.md#apify-actors). The examples set a maximum charge of $1.00 per run; change it with `APIFY_MAX_CHARGE_USD` if you increase the batch size.

Pass one or more URLs to override the sample input:

```bash
python3 apify_batch.py "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
```

### Ready-to-run Apify examples

- [Amazon Main Image White Background Generator](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio/examples/amazon-main-white-background-photo)
- [Shopify 1:1 Studio Product Photo Generator](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio/examples/shopify-square-studio-product-photo)
- [Batch Transparent PNG Product Cutout](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio/examples/transparent-png-product-cutout)

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs for images and PDFs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
