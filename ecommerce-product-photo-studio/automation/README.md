# Photo Studio automation templates

Importable templates that send product images to [AI E-commerce Product Photo Studio](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio) on Apify and save Amazon-ready results (2000 × 2000, pure white) to Google Drive. Usage is billed through your Apify account: $18 per 1,000 processed images ($0.018 per image) plus $0.005 per run start.

## n8n

- [google-drive-new-image-to-amazon-photo.json](n8n/google-drive-new-image-to-amazon-photo.json): new image in a Google Drive folder → Photo Studio → saved to Drive.
- [shopify-new-product-to-amazon-photos.json](n8n/shopify-new-product-to-amazon-photos.json): new Shopify product → its images → Photo Studio → saved to Drive.

In n8n, open a workflow and choose **Import from File**. Setup notes are on the canvas.

## Make.com

- [product-image-url-to-amazon-photo.blueprint.json](make/product-image-url-to-amazon-photo.blueprint.json): custom webhook receiving `image_url` → Photo Studio → saved to Drive. Replace the webhook with **Google Drive > Watch files in a folder** or **Shopify > Watch products** and map that module's image URL to `image_url`.

In Make, create a scenario and choose **Import Blueprint**.

See the [Photo Studio README](../README.md#no-code-automation-templates) for setup details.
