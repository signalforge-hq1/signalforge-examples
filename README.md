# Signal Forge API Examples

![Before and after: phone photos of a navy sneaker and a serum bottle compared with unedited Signal Forge Amazon main images on a pure-white background](ecommerce-product-photo-studio/assets/backpack-before-after.jpg)

*The showcase labels reflect automated checks, not a guarantee of marketplace approval.*

**AI Product Photo Studio:** turn raw product photos into Amazon, Shopify, and eBay listing images. See the [Photo Studio starter kit](ecommerce-product-photo-studio/README.md), including curl, Python, and Node.js quick starts and importable [n8n workflows](ecommerce-product-photo-studio/automation/n8n/) and a [Make.com blueprint](ecommerce-product-photo-studio/automation/make/).

Copy-paste **Python, Node.js, and cURL** examples for Signal Forge APIs: AI product photo background removal, signup email risk detection, domain security audits, PDF to Markdown conversion, Shopify and WooCommerce price monitoring, website tech stack and ad pixel detection, career site job monitoring, and website contact extraction.

Use **RapidAPI** to call an API directly from your application. Use **Apify** to process batches in the cloud, schedule recurring jobs, or run the same tools without writing code.

Website: [Signal Forge](https://signalforge.dev)

## RapidAPI APIs

| API | What it does | Examples |
| --- | --- | --- |
| [AI Product Photo Studio](https://rapidapi.com/signalforgehq1/api/signal-forge-e-commerce-product-photo-studio-api) | AI background removal and Amazon/Shopify product photos | [Starter kit](ecommerce-product-photo-studio/README.md) |
| [Signup Fraud and Email Risk](https://rapidapi.com/signalforgehq1/api/signal-forge-signup-fraud-and-email-risk-api) | Disposable email and signup risk checks | [Starter kit](signup-fraud-email-risk/README.md) |
| [Domain Email Security and SSL Audit](https://rapidapi.com/signalforgehq1/api/signal-forge-domain-email-security-and-ssl-audit-api) | SPF, DMARC, DKIM, SSL, and security headers | [Starter kit](domain-security-ssl-audit/README.md) |
| [PDF to Markdown and Table Extractor](https://rapidapi.com/signalforgehq1/api/signal-forge-pdf-to-markdown-and-table-extractor) | PDF text, Markdown, and tables for RAG | [Starter kit](pdf-to-markdown-tables/README.md) |
| [Shopify and WooCommerce Product Price](https://rapidapi.com/signalforgehq1/api/signal-forge-shopify-and-woocommerce-product-price-api) | Store catalogs, prices, variants, and stock | [Starter kit](shopify-woocommerce-price-monitor/README.md) |
| [Website Tech Stack and Ad Pixel Detector](https://rapidapi.com/signalforgehq1/api/signal-forge-website-tech-stack-and-ad-pixel-detector) | Website technologies, advertising pixels, and Shopify apps | [Starter kit](website-tech-stack-detector/README.md) |
| [Greenhouse, Lever, and Ashby Jobs](https://rapidapi.com/signalforgehq1/api/signal-forge-greenhouse-lever-ashby-jobs-api) | Job listings and hiring changes from career sites | [Starter kit](career-site-jobs-monitor/README.md) |
| [Website Contact Extractor](https://rapidapi.com/signalforgehq1/api/signal-forge-website-contact-extractor) | Public business emails, phones, addresses, and social profiles | [Starter kit](website-contact-extractor/README.md) |

### RapidAPI monthly pricing

| API | Basic | Pro | Ultra | Mega |
| --- | --- | --- | --- | --- |
| [AI Product Photo Studio](https://rapidapi.com/signalforgehq1/api/signal-forge-e-commerce-product-photo-studio-api) | $0 / 25 requests | $19 / 1,000 requests | $49 / 2,500 requests | $149 / 7,500 requests |
| [Signup Fraud and Email Risk](https://rapidapi.com/signalforgehq1/api/signal-forge-signup-fraud-and-email-risk-api) | $0 / 500 requests | $9 / 22,000 requests | $29 / 110,000 requests | $79 / 550,000 requests |
| [Domain Email Security and SSL Audit](https://rapidapi.com/signalforgehq1/api/signal-forge-domain-email-security-and-ssl-audit-api) | $0 / 300 requests | $9 / 11,000 requests | $29 / 55,000 requests | $79 / 160,000 requests |
| [PDF to Markdown and Table Extractor](https://rapidapi.com/signalforgehq1/api/signal-forge-pdf-to-markdown-and-table-extractor) | $0 / 100 requests | $9 / 31,000 requests | $29 / 95,000 requests | $79 / 320,000 requests |
| [Shopify and WooCommerce Product Price](https://rapidapi.com/signalforgehq1/api/signal-forge-shopify-and-woocommerce-product-price-api) | $0 / 50 requests | $9 / 10,000 requests | $29 / 40,000 requests | $79 / 150,000 requests |
| [Website Tech Stack and Ad Pixel Detector](https://rapidapi.com/signalforgehq1/api/signal-forge-website-tech-stack-and-ad-pixel-detector) | $0 / 300 requests | $9 / 11,000 requests | $29 / 55,000 requests | $79 / 160,000 requests |
| [Greenhouse, Lever, and Ashby Jobs](https://rapidapi.com/signalforgehq1/api/signal-forge-greenhouse-lever-ashby-jobs-api) | $0 / 100 requests | $9 / 5,500 requests | $29 / 27,500 requests | $79 / 110,000 requests |
| [Website Contact Extractor](https://rapidapi.com/signalforgehq1/api/signal-forge-website-contact-extractor) | $0 / 50 requests | $9 / 11,000 requests | $29 / 550,000 requests | $79 / 1,500,000 requests |

Each API has its own subscription. All plans have monthly hard limits with no overage charges.

## MCP server for AI agents

The open-source [Signal Forge MCP server](https://github.com/signalforge-hq1/signalforge-mcp) exposes the Website Contact Extractor, Signup Fraud and Email Risk API, and Domain Email Security and SSL Audit API as tools for MCP clients such as Claude Desktop and Cursor. It's listed in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/dev.signalforge%2Fmcp/versions/latest) as `dev.signalforge/mcp`.

It runs locally over stdio with Node.js 18 or newer. Bring your own RapidAPI key and subscribe separately to each API you want to use. Free Basic plans are available; see the per-plan pricing on RapidAPI linked below.

| Tool | What it does | RapidAPI pricing |
| --- | --- | --- |
| `extract_website_contacts` | Finds public contact details on a business website | [Contact Extractor plans](https://rapidapi.com/signalforgehq1/api/signal-forge-website-contact-extractor/pricing) |
| `check_signup_email_risk` | Scores signup-fraud risk for an email address | [Signup Fraud plans](https://rapidapi.com/signalforgehq1/api/signal-forge-signup-fraud-and-email-risk-api/pricing) |
| `audit_domain_security` | Audits a domain's email security, DNS records and SSL certificate | [Domain Security plans](https://rapidapi.com/signalforgehq1/api/signal-forge-domain-email-security-and-ssl-audit-api/pricing) |

**Claude Desktop:** Download the [Signal Forge extension](https://github.com/signalforge-hq1/signalforge-mcp/releases/download/v0.1.0/signalforge-mcp-0.1.0.mcpb), open it with Claude Desktop, and enter your RapidAPI key.

**Cursor or manual configuration (requires Git):**

```json
{
  "mcpServers": {
    "signal-forge": {
      "command": "npx",
      "args": [
        "-y",
        "github:signalforge-hq1/signalforge-mcp"
      ],
      "env": {
        "RAPIDAPI_KEY": "your-rapidapi-key"
      }
    }
  }
}
```

n8n's built-in MCP Client nodes connect over HTTP only. Self-hosted n8n can use the community node [`n8n-nodes-mcp`](https://github.com/nerding-io/n8n-nodes-mcp) with STDIO credentials. See the [MCP server README](https://github.com/signalforge-hq1/signalforge-mcp#client-setup) for all setup options.

## Apify Actors

| Actor | Pay-per-event price (USD) | Examples |
| --- | --- | --- |
| [White Background Product Photo API \| Signal Forge](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio) | $0.005 — actor start; $18 per 1,000 photos ($0.018 — product photo processed) | [Starter kit](ecommerce-product-photo-studio/README.md#batch-processing-with-apify) |
| [PDF to Markdown & Table Extractor \| Signal Forge](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor) | $1.90 per 1,000 PDFs | [Starter kit](pdf-to-markdown-tables/README.md#batch-processing-with-apify) |
| [Shopify Product Scraper & Price Monitor \| Signal Forge](https://apify.com/signalforge_hq/shopify-woocommerce-catalog-price-monitor) | $0.45 per 1,000 products | [Starter kit](shopify-woocommerce-price-monitor/README.md#batch-processing-with-apify) |
| [Tech Stack Detector & Ad Pixel Scanner \| Signal Forge](https://apify.com/signalforge_hq/website-tech-stack-ad-pixel-detector) | $1.80 per 1,000 sites | [Starter kit](website-tech-stack-detector/README.md#batch-processing-with-apify) |
| [Jobs Scraper for Greenhouse, Lever, Ashby, Workday, SmartRecruiters, Workable, Recruitee, and BambooHR \| Signal Forge](https://apify.com/signalforge_hq/career-site-jobs-monitor) | $1.40 per 1,000 jobs | [Starter kit](career-site-jobs-monitor/README.md#batch-processing-with-apify) |

The Photo Studio start event is charged per GB of Actor memory, with a minimum of one event. Failed images are free.

Each starter kit README has copy-paste **curl, Python, and JavaScript** requests for RapidAPI, and, where the tool is also on Apify, for the Apify Actor.

### Cold starts

The RapidAPI backend runs on a free host that sleeps after about 15 minutes without traffic. The first request after an idle period can take up to about a minute, and Photo Studio can take longer while its GPU container starts. If a first request times out, wait a few seconds and send it again. An external uptime monitor requests the backend health check (`https://signalforge-api-dag5.onrender.com/health`) every 5 to 10 minutes to reduce cold starts.

### Ready-to-run Apify example tasks

- [Amazon Main Image White Background Generator](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio/examples/amazon-main-white-background-photo)
- [Shopify 1:1 Studio Product Photo Generator](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio/examples/shopify-square-studio-product-photo)
- [Batch Transparent PNG Product Cutout](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio/examples/transparent-png-product-cutout)
- [PDF Table to Markdown & JSON Extractor for RAG / LLMs](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor/examples/pdf-tables-to-markdown-json-rag)
- [Batch Convert PDF Reports to Markdown for AI](https://apify.com/signalforge_hq/pdf-tables-markdown-extractor/examples/batch-pdf-reports-to-markdown)
- [Shopify Competitor Price & Stock Monitor](https://apify.com/signalforge_hq/shopify-woocommerce-catalog-price-monitor/examples/shopify-competitor-price-stock-monitor)

## n8n templates

Import these workflows into n8n to automate Signal Forge Actors. See the [n8n templates overview](n8n-templates/README.md).

- [Shopify and WooCommerce catalog and price monitor](n8n-templates/shopify-woocommerce-catalog-price-monitor/README.md): Detect price, stock, and new-product changes; log to Google Sheets and alert Slack and Gmail. [Raw JSON for n8n import](https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/shopify-woocommerce-catalog-price-monitor/shopify-woocommerce-catalog-price-monitor.n8n.json).
- [Greenhouse, Lever and Ashby jobs monitor](n8n-templates/greenhouse-lever-ashby-jobs-monitor/README.md): Send a daily digest of new matching jobs and record them in Google Sheets. [Raw JSON for n8n import](https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/greenhouse-lever-ashby-jobs-monitor/greenhouse-lever-ashby-jobs-monitor.n8n.json).
- [Budget-limited product photos from Google Drive](n8n-templates/photo-studio-google-drive/README.md): Create Amazon or Shopify product photos from Google Drive within a per-run budget. [Raw JSON for n8n import](https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/photo-studio-google-drive/photo-studio-google-drive.n8n.json).

## Quick start

```bash
git clone https://github.com/signalforge-hq1/signalforge-examples.git
cd signalforge-examples/ecommerce-product-photo-studio

export RAPIDAPI_KEY="YOUR_RAPIDAPI_KEY"
python3 rapidapi.py
```

Or run a batch on Apify:

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
node apify-batch.mjs
```

- Python 3.9 or later and Node.js 18 or later. The examples use only standard libraries.
- cURL 7.76 or later for the shell scripts.
- Subscribe to each RapidAPI API you want to use. Every API listed above has a free Basic plan.
- Keep keys in environment variables. Do not commit them to source control.
- Output files are saved in the example folder's `output/` directory, which Git ignores.

Pricing was checked on December 30, 2026. See the linked listing for current pricing and limits.

## License

The example code in this repository is available under the [MIT License](LICENSE). Sample images and documents remain subject to their respective owners' terms.
