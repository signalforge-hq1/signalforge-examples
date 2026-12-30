# Shopify and WooCommerce Catalog and Price Monitor for n8n

Watch the public catalogs of competitor or supplier Shopify and WooCommerce stores and get one summary alert when something changes.

Once a day, or when you run it manually, the workflow reads the stores you list with the Signal Forge Shopify & WooCommerce Catalog and Price Monitor on Apify. It compares every product with the snapshot saved in the Catalog tab of a Google Sheet and detects price drops (optionally only drops above a minimum percentage), price increases, products that went out of stock or came back in stock, and new products. It then updates the snapshot, adds each change to the Changes tab, and sends one summary to Slack and Gmail. The first run only saves a baseline, so it sends no alert by default.

The workflow checks its settings before the paid Apify run starts, stops with a clear message if Apify rejects the token or the run returns errors without any products, and sends nothing when nothing changed, so repeated runs don't create duplicate alerts.

Powered by the [Signal Forge Actor on Apify](https://apify.com/signalforge_hq/shopify-woocommerce-catalog-price-monitor). Tested on self-hosted n8n 2.50.21 with real Apify fetches and simulated Google Sheets, Slack, and Gmail services.

## Node overview

```text
Every Day at 9 AM / Run Manual Test
  -> Set Catalog Monitor Settings -> Validate Monitoring Settings -> If Settings Are Valid
       invalid -> Stop on Invalid Settings
       valid   -> Fetch Catalogs from Apify -> Check Catalog Response -> If Catalog Fetch Succeeded
                    failed  -> Stop on Catalog Fetch Failure
                    success -> Read Previous Catalog from Sheets -> Compare Product Prices and Stock
                               -> Split Catalog Snapshot Rows -> Save Catalog Snapshot to Sheets
                               -> Collect Enabled Catalog Changes -> If Catalog Changes Found
                                    yes -> Log Changes to Sheets -> Build Catalog Change Summary
                                             -> Send Catalog Alert to Slack
                                             -> Email Catalog Alert via Gmail
                                    no  -> End without Catalog Alert
```

| Node | Type | Purpose |
| --- | --- | --- |
| **Run Manual Test** | Manual Trigger | Starts a manual run. |
| **Every Day at 9 AM** | Schedule Trigger | Starts the workflow every day at 9 AM in the workflow time zone. |
| **Set Catalog Monitor Settings** | Edit Fields | Stores the shops, product limit, alert options, spending cap, and spreadsheet ID. |
| **Validate Monitoring Settings** | Code | Checks the settings and builds the Apify input before any paid run. |
| **If Settings Are Valid** | If | Continues when settings are valid; otherwise stops the workflow. |
| **Stop on Invalid Settings** | Stop and Error | Stops with a message describing the invalid setting. |
| **Fetch Catalogs from Apify** | HTTP Request | Runs the Signal Forge catalog monitor on Apify and receives the products. |
| **Check Catalog Response** | Code | Checks the Apify response for authentication, network, or Actor errors. |
| **If Catalog Fetch Succeeded** | If | Continues after a successful fetch; otherwise stops. |
| **Stop on Catalog Fetch Failure** | Stop and Error | Stops with the reason the catalog fetch failed. |
| **Read Previous Catalog from Sheets** | Google Sheets | Reads the previous snapshot from the Catalog tab. |
| **Compare Product Prices and Stock** | Code | Matches products by store and product ID and detects changes. |
| **Split Catalog Snapshot Rows** | Split Out | Splits the current catalog into individual spreadsheet rows. |
| **Save Catalog Snapshot to Sheets** | Google Sheets | Adds or updates current products in the Catalog tab. |
| **Collect Enabled Catalog Changes** | Code | Keeps only the change types selected in the settings. |
| **If Catalog Changes Found** | If | Logs changes and sends an alert, or ends silently. |
| **Log Changes to Sheets** | Google Sheets | Appends selected changes to the Changes tab. |
| **Build Catalog Change Summary** | Code | Builds one summary of the changes. |
| **Send Catalog Alert to Slack** | Slack | Posts the summary to Slack. |
| **Email Catalog Alert via Gmail** | Gmail | Emails the summary through Gmail. |
| **End without Catalog Alert** | No Operation | Ends the run without sending an alert. |

Sticky notes on the canvas explain each section.

## Setup

Credentials: an **Apify API token**, **Google Sheets OAuth2**, **Slack**, and **Gmail OAuth2**. Slack and Gmail are both enabled by default; you can delete either notification node because they run in parallel.

1. Create an Apify account and copy your API token from https://console.apify.com/settings/integrations.
2. Create a Google Sheet with a **Catalog** tab (headers: productKey, storeDomain, productId, title, url, currency, minPrice, maxPrice, compareAtPrice, inStock, lastSeenAt) and a **Changes** tab (headers: detectedAt, changeType, storeDomain, title, currency, previousPrice, currentPrice, changePct, previousInStock, inStock, url, productKey).
3. In **Set Catalog Monitor Settings**, set `spreadsheetId` and list the stores in `stores`, separated by commas.
4. On **Fetch Catalogs from Apify**, create a Header Auth credential with Name `Authorization` and Value `Bearer YOUR_APIFY_TOKEN`.
5. Connect Google Sheets on all three Sheets nodes. Connect Slack and choose a channel, and connect Gmail and set the recipient. Delete the alert node you don't need.
6. Click **Run Manual Test** once to save the baseline, check the Catalog tab, then activate the workflow.

### Google Sheets

Create two tabs with these exact column headers in row 1:

**Catalog:** `productKey, storeDomain, productId, title, url, currency, minPrice, maxPrice, compareAtPrice, inStock, lastSeenAt`

**Changes:** `detectedAt, changeType, storeDomain, title, currency, previousPrice, currentPrice, changePct, previousInStock, inStock, url, productKey`

Copy the spreadsheet ID from between `/d/` and `/edit` in its URL. Use a separate spreadsheet for each copy of this workflow.

Replace `YOUR_SLACK_CHANNEL` in the Slack node with your channel, and replace `YOUR_EMAIL_ADDRESS` in the Gmail node with the recipient's email address.

### Default settings

Edit these in **Set Catalog Monitor Settings**.

| Setting | Default |
| --- | --- |
| `stores` | `https://colourpop.com` |
| `platform` | `auto` |
| `maxProductsPerStore` | `25` |
| `minDropPercent` | `0` |
| `alertOnPriceIncrease` | `false` |
| `alertOnNewProducts` | `true` |
| `alertOnOutOfStock` | `true` |
| `alertOnBackInStock` | `false` |
| `alertOnFirstRun` | `false` |
| `maxChargeUsd` | `0.25` |
| `spreadsheetId` | `YOUR_SPREADSHEET_ID` |
| `catalogSheet` | `Catalog` |
| `changesSheet` | `Changes` |

## Apify pricing

**$0.45 per 1,000 products** returned by the [Signal Forge Actor](https://apify.com/signalforge_hq/shopify-woocommerce-catalog-price-monitor) on Apify (checked December 30, 2026). There is no start fee. See the [Actor pricing page](https://apify.com/signalforge_hq/shopify-woocommerce-catalog-price-monitor/pricing) for current prices.

Every monitoring run calls Apify, including the first baseline run and runs that find nothing new. `maxProductsPerStore` (default 25) limits the number of returned results, and `maxChargeUsd` (default $0.25) caps what Apify charges per run. Your n8n and Google accounts may have their own costs.


## Import into n8n

1. In n8n, create a new workflow.
2. Open the three-dot menu in the upper-right corner and choose **Import from File** or **Import from URL**.
   - **Import from File**: download [shopify-woocommerce-catalog-price-monitor.n8n.json](./shopify-woocommerce-catalog-price-monitor.n8n.json), then select the downloaded file.
   - **Import from URL**: paste this raw GitHub URL:

```text
https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/shopify-woocommerce-catalog-price-monitor/shopify-woocommerce-catalog-price-monitor.n8n.json
```

3. Complete the setup steps above before activating the workflow.

## Limitations

- Separate store URLs with commas. `platform` can be `auto`, `shopify`, or `woocommerce`.
- Defaults alert on price drops, out-of-stock products, and new products. Set `minDropPercent` to ignore smaller drops. Enable `alertOnPriceIncrease` or `alertOnBackInStock` if needed. `alertOnFirstRun` also requires `alertOnNewProducts`.
- Products missing from a run stay in the Catalog tab and are not reported as removed. Prices are not compared when currencies differ.
- The summary lists up to 15 changes per type; the Changes tab stores all logged changes.
- If an individual store fails but others return products, the run continues. Store problems appear in a summary only when other changes trigger an alert.
- If a notification fails, check the failed execution before resending. The sheet may already contain the changes.
- Reads public catalogs only. Follow each store's terms.

[All Signal Forge n8n templates](../README.md) · [signalforge.dev](https://signalforge.dev)
