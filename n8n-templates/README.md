# Signal Forge n8n templates

Ready-to-import n8n workflows for Signal Forge Actors on Apify. Each template's README explains setup, credentials, pricing, and limitations.

| Template | What it does | Apify price | Workflow JSON |
| --- | --- | --- | --- |
| [Shopify and WooCommerce catalog and price monitor](shopify-woocommerce-catalog-price-monitor/README.md) | Detect price, stock, and new-product changes; log to Google Sheets and alert Slack and Gmail. | $0.45 per 1,000 products | [JSON](shopify-woocommerce-catalog-price-monitor/shopify-woocommerce-catalog-price-monitor.n8n.json) · [Raw import URL](https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/shopify-woocommerce-catalog-price-monitor/shopify-woocommerce-catalog-price-monitor.n8n.json) |
| [Greenhouse, Lever and Ashby jobs monitor](greenhouse-lever-ashby-jobs-monitor/README.md) | Send a daily digest of new matching jobs and record them in Google Sheets. | $1.40 per 1,000 jobs | [JSON](greenhouse-lever-ashby-jobs-monitor/greenhouse-lever-ashby-jobs-monitor.n8n.json) · [Raw import URL](https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/greenhouse-lever-ashby-jobs-monitor/greenhouse-lever-ashby-jobs-monitor.n8n.json) |
| [Budget-limited product photos from Google Drive](photo-studio-google-drive/README.md) | Create Amazon or Shopify product photos from Google Drive within a per-run budget. | $18 per 1,000 images + $0.005 per start | [JSON](photo-studio-google-drive/photo-studio-google-drive.n8n.json) · [Raw import URL](https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/photo-studio-google-drive/photo-studio-google-drive.n8n.json) |

Apify prices checked December 30, 2026.

To import a template, create a workflow in n8n and open the three-dot menu in the upper-right corner. Choose **Import from File** to upload a downloaded JSON file, or **Import from URL** and paste the raw GitHub URL. Configure your credentials before activating the workflow.

[Back to Signal Forge API Examples](../README.md) · [signalforge.dev](https://signalforge.dev/n8n-templates/)
