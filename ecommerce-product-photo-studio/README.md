# AI Product Photo Background Removal for Amazon and Shopify

![Before and after: phone photos of a navy sneaker and a serum bottle compared with unedited Signal Forge Amazon main images on a pure-white background](assets/backpack-before-after.jpg)

*The showcase labels reflect automated checks, not a guarantee of marketplace approval.*

Remove product photo backgrounds with AI and save marketplace-ready images with an automated Amazon and Shopify compliance report.

| Before: original upload | After: Amazon main image |
| --- | --- |
| ![Original backpack product photo, 418 × 597](assets/backpack-before.png) | ![Amazon main image output, 2000 × 2000 on pure white with a soft studio shadow](assets/backpack-after-amazon.jpg) |

**Use it for**

- **Amazon main-image compliance:** 2000 × 2000, pure white, centered, with an automated compliance report.
- **Shopify white-background photos:** consistent 2048 × 2048 square images for product grids.
- **Batch catalogs:** up to 100 images per Apify run, scheduled or triggered from n8n and Make.com.

**[Run it on Apify](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio)** · [Get a RapidAPI key](https://rapidapi.com/signalforgehq1/api/signal-forge-e-commerce-product-photo-studio-api) · [All Signal Forge APIs](../README.md)

## Pricing

| Where | Price |
| --- | --- |
| [Apify](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio) | $18 per 1,000 processed images ($0.018 per image) + $0.005 per run start. 10 images in one run cost $0.185. Failed images are free. |
| [RapidAPI](https://rapidapi.com/signalforgehq1/api/signal-forge-e-commerce-product-photo-studio-api) | Basic $0 / 25 requests, Pro $19 / 1,000, Ultra $49 / 2,500, Mega $149 / 7,500 per month. |

## Quick start with Apify (curl, Python, Node.js)

The n8n and Make.com templates below use the same Apify endpoint, so usage is billed through your Apify account.

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"

curl --fail-with-body --silent --show-error \
  -X POST "https://api.apify.com/v2/acts/signalforge_hq~ai-ecommerce-product-photo-studio/run-sync-get-dataset-items?maxTotalChargeUsd=1" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrls": ["https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"],
    "preset": "amazon_main",
    "shadow": "soft_drop",
    "outputFormat": "jpeg"
  }'
```

The response is a JSON array. Each item includes `processedImageUrl` (the finished image), `status`, `amazonCompliant`, and `shopifyCompliant`. The synchronous call waits up to 300 seconds.

Python 3.9+ (standard library only):

```python
import json, os, urllib.request

body = {
    "imageUrls": ["https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"],
    "preset": "amazon_main",
    "shadow": "soft_drop",
    "outputFormat": "jpeg",
}
req = urllib.request.Request(
    "https://api.apify.com/v2/acts/signalforge_hq~ai-ecommerce-product-photo-studio/run-sync-get-dataset-items?maxTotalChargeUsd=1",
    data=json.dumps(body).encode(),
    headers={"Authorization": "Bearer " + os.environ["APIFY_TOKEN"], "Content-Type": "application/json"},
    method="POST",
)
with urllib.request.urlopen(req, timeout=300) as response:
    for item in json.load(response):
        print(item["status"], item.get("processedImageUrl"), "Amazon:", item.get("amazonCompliant"))
```

Node.js 18+:

```javascript
const response = await fetch(
  "https://api.apify.com/v2/acts/signalforge_hq~ai-ecommerce-product-photo-studio/run-sync-get-dataset-items?maxTotalChargeUsd=1",
  {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.APIFY_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      imageUrls: ["https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"],
      preset: "amazon_main",
      shadow: "soft_drop",
      outputFormat: "jpeg",
    }),
    signal: AbortSignal.timeout(300000),
  },
);
if (!response.ok) throw new Error("Apify HTTP " + response.status + ": " + (await response.text()));
for (const item of await response.json()) {
  console.log(item.status, item.processedImageUrl, "Amazon:", item.amazonCompliant);
}
```

Save the Node.js snippet as an `.mjs` file, or add `"type": "module"` to `package.json`.

To download every finished image from a larger batch, use [`apify_batch.py`](apify_batch.py) or [`apify-batch.mjs`](apify-batch.mjs).

## No-code automation templates

Import one of these files, add your Apify token, and connect Google Drive or Shopify. Each template calls the Apify Actor, so processed images are billed through Apify.

| Template | What it does | File |
| --- | --- | --- |
| n8n: Google Drive | New image in a Drive folder → Amazon main image → saved back to Drive | [google-drive-new-image-to-amazon-photo.json](automation/n8n/google-drive-new-image-to-amazon-photo.json) |
| n8n: Shopify | New Shopify product → its images become Amazon main images → saved to Drive | [shopify-new-product-to-amazon-photos.json](automation/n8n/shopify-new-product-to-amazon-photos.json) |
| Make.com | Webhook with `image_url` → Amazon main image → saved to Drive | [product-image-url-to-amazon-photo.blueprint.json](automation/make/product-image-url-to-amazon-photo.blueprint.json) |

**n8n:** open a workflow, use the menu → **Import from File**, then follow the setup notes on the canvas. On the *Photo Studio (Apify)* node, create a Header Auth credential with name `Authorization` and value `Bearer YOUR_APIFY_TOKEN`. For the Drive template, share the watched folder as "Anyone with the link can view", because Photo Studio downloads images from public links.

**Make.com:** create a scenario, open the menu → **Import Blueprint**, and choose the file. Create the webhook, replace `YOUR_APIFY_TOKEN` in the HTTP module's Authorization header, and connect Google Drive on the upload module. To start from Google Drive or Shopify instead of a webhook, replace the webhook with **Google Drive > Watch files in a folder** or **Shopify > Watch products**, and map the image URL (for Drive, a public download link such as `https://drive.google.com/uc?export=download&id=FILE_ID`; for Shopify, the product image `src`) into the HTTP body field `image_url`.

Send a test payload to the Make webhook:

```bash
curl -X POST "YOUR_MAKE_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{"image_url": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png", "filename": "backpack"}'
```

## Quick start with RapidAPI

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

## Copy-paste cURL request (RapidAPI)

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

## Copy-paste Python request

Python 3.9+, standard library only:

```python
import json, os, urllib.request

HOST = "signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com"
payload = {
  "image_url": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "preset": "amazon_main",
  "shadow": True,
  "output_format": "jpeg",
  "response_mode": "json"
}
request = urllib.request.Request(
    "https://" + HOST + "/v1/photo/process",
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
const HOST = "signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com";
const response = await fetch("https://" + HOST + "/v1/photo/process", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
  body: JSON.stringify({
  "image_url": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "preset": "amazon_main",
  "shadow": true,
  "output_format": "jpeg",
  "response_mode": "json"
}),
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) throw new Error("HTTP " + response.status + ": " + (await response.text()));
console.log(JSON.stringify(await response.json(), null, 2));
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
- **Apify HTTP 408:** The synchronous run exceeded 300 seconds. Start the run asynchronously with [`apify_batch.py`](apify_batch.py) instead.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
