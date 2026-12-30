# Greenhouse, Lever and Ashby Jobs Monitor for n8n

Watch public Greenhouse, Lever, and Ashby job boards and get one digest when new jobs match your filters.

Once a day, or when you run it manually, the workflow reads the boards you list with the Signal Forge Jobs Scraper on Apify. Keyword, exclude, location, and remote-only filters are sent to the actor, and the workflow checks them again. It compares the matching jobs with the jobs already saved in the Seen jobs tab of a Google Sheet to avoid reporting previously recorded jobs again. New matches are added to the Seen jobs and New jobs tabs, and one digest grouped by company goes to Slack and Gmail. The first run only saves a baseline, so it sends no digest unless you turn that on.

The workflow checks its settings before the paid Apify run starts, stops with a clear message if Apify rejects the token or the run returns errors without any jobs, and sends nothing when there are no new matches.

Powered by the [Signal Forge Actor on Apify](https://apify.com/signalforge_hq/career-site-jobs-monitor). Tested on self-hosted n8n 2.50.21 with real Apify fetches and simulated Google Sheets, Slack, and Gmail services.

## Node overview

```text
Every Day at 9 AM / Run Manual Test
  -> Set Job Monitor Settings -> Validate Monitoring Settings -> If Settings Are Valid
       invalid -> Stop on Invalid Settings
       valid   -> Fetch Job Boards from Apify -> Check Job Board Response -> If Jobs Fetch Succeeded
                    failed  -> Stop on Job Fetch Failure
                    success -> Read Seen Jobs from Sheets -> Filter and Deduplicate Jobs
                               -> Split Jobs to Remember -> If Jobs Need Saving
                                    yes -> Save Seen Jobs to Sheets
                                    no  -> Skip Saving Seen Jobs
                               both continue -> Collect Jobs for Digest -> If Jobs Should Be Announced
                                    yes -> Log New Jobs to Sheets -> Build Job Digest by Company
                                             -> Send Job Digest to Slack
                                             -> Email Job Digest via Gmail
                                    no  -> End without Job Digest
```

| Node | Type | Purpose |
| --- | --- | --- |
| **Run Manual Test** | Manual Trigger | Starts a manual run. |
| **Every Day at 9 AM** | Schedule Trigger | Starts the workflow every day at 9 AM in the workflow time zone. |
| **Set Job Monitor Settings** | Edit Fields | Stores the job boards, filters, job limit, spending cap, and spreadsheet ID. |
| **Validate Monitoring Settings** | Code | Checks the settings and builds the Apify input before any paid run. |
| **If Settings Are Valid** | If | Continues when settings are valid; otherwise stops the workflow. |
| **Stop on Invalid Settings** | Stop and Error | Stops with a message describing the invalid setting. |
| **Fetch Job Boards from Apify** | HTTP Request | Runs the Signal Forge jobs scraper on Apify and receives the jobs. |
| **Check Job Board Response** | Code | Checks the Apify response for authentication, network, or Actor errors. |
| **If Jobs Fetch Succeeded** | If | Continues after a successful fetch; otherwise stops. |
| **Stop on Job Fetch Failure** | Stop and Error | Stops with the reason the job fetch failed. |
| **Read Seen Jobs from Sheets** | Google Sheets | Reads previously recorded jobs from the Seen jobs tab. |
| **Filter and Deduplicate Jobs** | Code | Applies filters and removes jobs already seen or duplicated. |
| **Split Jobs to Remember** | Split Out | Splits new jobs into individual items. |
| **If Jobs Need Saving** | If | Checks whether there are new jobs to save. |
| **Save Seen Jobs to Sheets** | Google Sheets | Records new jobs in the Seen jobs tab. |
| **Skip Saving Seen Jobs** | No Operation | Continues without writing when there are no new jobs. |
| **Collect Jobs for Digest** | Code | Selects the jobs to include in the digest. |
| **If Jobs Should Be Announced** | If | Logs jobs and sends a digest, or ends silently. |
| **Log New Jobs to Sheets** | Google Sheets | Appends announced jobs to the New jobs tab. |
| **Build Job Digest by Company** | Code | Builds one digest grouped by company. |
| **Send Job Digest to Slack** | Slack | Posts the digest to Slack. |
| **Email Job Digest via Gmail** | Gmail | Emails the digest through Gmail. |
| **End without Job Digest** | No Operation | Ends the run without sending a digest. |

Sticky notes on the canvas explain each section.

## Setup

Credentials: an **Apify API token**, **Google Sheets OAuth2**, **Slack**, and **Gmail OAuth2**. Slack and Gmail are both enabled by default; you can delete either notification node because they run in parallel.

1. Create an Apify account and copy your API token from https://console.apify.com/settings/integrations.
2. Create a Google Sheet with a **Seen jobs** tab (headers: jobKey, platform, companyName, jobId, title, location, isRemote, url, firstSeenAt) and a **New jobs** tab (headers: firstSeenAt, companyName, title, department, location, isRemote, employmentType, compensation, url, applyUrl, jobKey).
3. In **Set Job Monitor Settings**, set `spreadsheetId`, list the boards in `boards`, and set any filters.
4. On **Fetch Job Boards from Apify**, create a Header Auth credential with Name `Authorization` and Value `Bearer YOUR_APIFY_TOKEN`.
5. Connect Google Sheets on all three Sheets nodes. Connect Slack and choose a channel, and connect Gmail and set the recipient. Delete the digest node you don't need.
6. Click **Run Manual Test** once to save the baseline, check the Seen jobs tab, then activate the workflow.

### Google Sheets

Create two tabs with these exact column headers in row 1:

**Seen jobs:** `jobKey, platform, companyName, jobId, title, location, isRemote, url, firstSeenAt`

**New jobs:** `firstSeenAt, companyName, title, department, location, isRemote, employmentType, compensation, url, applyUrl, jobKey`

Copy the spreadsheet ID from between `/d/` and `/edit` in its URL. Use a separate spreadsheet for each copy of this workflow.

Replace `YOUR_SLACK_CHANNEL` in the Slack node with your channel, and replace `YOUR_EMAIL_ADDRESS` in the Gmail node with the recipient's email address.

### Default settings

Edit these in **Set Job Monitor Settings**.

| Setting | Default |
| --- | --- |
| `boards` | `https://job-boards.greenhouse.io/duolingo, https://jobs.lever.co/outreach, https://jobs.ashbyhq.com/linear` |
| `keywords` | empty |
| `excludeKeywords` | empty |
| `locations` | empty |
| `remoteOnly` | `false` |
| `maxJobs` | `100` |
| `sendFirstRunDigest` | `false` |
| `maxChargeUsd` | `0.25` |
| `spreadsheetId` | `YOUR_SPREADSHEET_ID` |
| `seenSheet` | `Seen jobs` |
| `newJobsSheet` | `New jobs` |

## Apify pricing

**$1.40 per 1,000 jobs** returned by the [Signal Forge Actor](https://apify.com/signalforge_hq/career-site-jobs-monitor) on Apify (checked December 30, 2026). There is no start fee. See the [Actor pricing page](https://apify.com/signalforge_hq/career-site-jobs-monitor/pricing) for current prices.

Every monitoring run calls Apify, including the first baseline run and runs that find nothing new. `maxJobs` (default 100) limits the number of returned results, and `maxChargeUsd` (default $0.25) caps what Apify charges per run. Your n8n and Google accounts may have their own costs.


## Import into n8n

1. In n8n, create a new workflow.
2. Open the three-dot menu in the upper-right corner and choose **Import from File** or **Import from URL**.
   - **Import from File**: download [greenhouse-lever-ashby-jobs-monitor.n8n.json](./greenhouse-lever-ashby-jobs-monitor.n8n.json), then select the downloaded file.
   - **Import from URL**: paste this raw GitHub URL:

```text
https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/greenhouse-lever-ashby-jobs-monitor/greenhouse-lever-ashby-jobs-monitor.n8n.json
```

3. Complete the setup steps above before activating the workflow.

## Limitations

- Separate boards and filter values with commas. Set `sendFirstRunDigest` to true to receive the first digest. Edit the message in **Build Job Digest by Company**.
- Jobs are identified by platform, company, and job ID. The same role in two locations can appear as separate jobs.
- Broadening filters can report older jobs as new. Closed jobs and changes to previously seen jobs are not tracked.
- The digest lists up to 15 jobs per company; the New jobs tab stores all announced jobs.
- If an individual board fails but others return jobs, the run continues. Board problems appear in a digest only when new jobs trigger one.
- If a notification fails, check the failed execution before resending. The sheet may already contain the jobs.
- Reads public job boards only. Follow each site's terms.

[All Signal Forge n8n templates](../README.md) · [signalforge.dev](https://signalforge.dev)
