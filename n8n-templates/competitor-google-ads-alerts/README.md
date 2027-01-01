# Competitor Google Ads alerts (n8n)

Checks one or more advertisers in the Google Ads Transparency Center on a schedule and sends a single Slack or Gmail digest when ads are new or changed. The first run saves a baseline without alerting.

It uses the [Signal Forge Competitor Ad Monitor API on RapidAPI](https://rapidapi.com/signalforgehq1/api/google-ads-transparency-scraper-competitor-ad-monitor-api). It has a free plan of 100 requests a month. See [how it compares](https://signalforge.dev/compare/google-ads-transparency-scraper-competitor-ad-monitor/) and the [Slack setup guide](https://signalforge.dev/integrations/competitor-google-ads-to-slack/).

Try it free first: the [free competitor ad checker](https://signalforge.dev/tools/competitor-ad-checker/) shows up to 10 of an advertiser's current Google ads, with no signup. Domain searches show ads pointing to this site, which can include other advertisers, so search by advertiser name for exact results.

## Setup
1. In n8n, choose **Import from File** and select `competitor-google-ads-alerts.n8n.json`.
2. Add your RapidAPI key as an HTTP header credential (`X-RapidAPI-Key`). No key is stored in this file.
3. Connect Slack or Gmail, set the advertisers to watch, and activate the workflow.

The sticky notes inside the workflow explain each step and how to customize it. Questions: hello@signalforge.dev
