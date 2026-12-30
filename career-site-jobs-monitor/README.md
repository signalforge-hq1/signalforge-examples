# Greenhouse, Lever, and Ashby Jobs API

Get current job openings from public Greenhouse, Lever, and Ashby career sites in one normalized JSON format, and detect new, updated, and closed jobs.

**[Get a RapidAPI key for this API](https://rapidapi.com/signalforgehq1/api/signal-forge-greenhouse-lever-ashby-jobs-api)** · [All Signal Forge APIs](../README.md)

## Quick start

Requires Python 3.9+, Node.js 18+, or cURL 7.76+. No package installation is needed. Subscribe to a plan on the API page, including the free Basic plan, and copy your key.

```bash
cd career-site-jobs-monitor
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
python3 rapidapi.py "greenhouse:duolingo"
node rapidapi.mjs "greenhouse:duolingo"
```

## Copy-paste cURL request

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://signal-forge-greenhouse-lever-ashby-jobs-api.p.rapidapi.com/v1/jobs/monitor" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: signal-forge-greenhouse-lever-ashby-jobs-api.p.rapidapi.com" \
  -d '{
    "boards": [
      "ashby:linear",
      "lever:outreach"
    ],
    "maxJobs": 5,
    "includeDescriptions": false
  }'
```

## Copy-paste Python request

Python 3.9+, standard library only:

```python
import json, os, urllib.request

HOST = "signal-forge-greenhouse-lever-ashby-jobs-api.p.rapidapi.com"
payload = {
  "boards": [
    "ashby:linear",
    "lever:outreach"
  ],
  "maxJobs": 5,
  "includeDescriptions": False
}
request = urllib.request.Request(
    "https://" + HOST + "/v1/jobs/monitor",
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
const HOST = "signal-forge-greenhouse-lever-ashby-jobs-api.p.rapidapi.com";
const response = await fetch("https://" + HOST + "/v1/jobs/monitor", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
  body: JSON.stringify({
  "boards": [
    "ashby:linear",
    "lever:outreach"
  ],
  "maxJobs": 5,
  "includeDescriptions": false
}),
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) throw new Error("HTTP " + response.status + ": " + (await response.text()));
console.log(JSON.stringify(await response.json(), null, 2));
```

## Usage notes

A board can be a full career-site URL or a short form such as `greenhouse:duolingo`, `lever:outreach`, or `ashby:linear`.

To monitor changes on RapidAPI, send `includeSnapshot: true`, save `data.snapshot`, and send it back as `previousSnapshot` in the next request. On Apify, set `monitorChanges: true` and the Actor keeps the state for you.

## Batch processing with Apify

Apify `maxJobs` is the total limit across all companies in a run. The Apify examples below also set `maxJobsPerBoard` to 3 so the results include jobs from each of the three platforms. Remove `maxJobsPerBoard` or set it to 0 to remove the per-board limit.

Open [this Actor on Apify](https://apify.com/signalforge_hq/career-site-jobs-monitor) to run it without code, or call it from code. The synchronous call waits for the run to finish (up to 300 seconds) and returns the dataset items as a JSON array. `maxTotalChargeUsd` caps what one run can cost.

### curl

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
```

```bash
curl --fail-with-body --silent --show-error \
  -X POST "https://api.apify.com/v2/acts/signalforge_hq~career-site-jobs-monitor/run-sync-get-dataset-items?maxTotalChargeUsd=0.10" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "companies": [
      "https://job-boards.greenhouse.io/duolingo",
      "https://jobs.lever.co/outreach",
      "https://jobs.ashbyhq.com/linear"
    ],
    "maxJobs": 10,
    "maxJobsPerBoard": 3,
    "includeDescriptions": false
  }'
```

### Python

```python
import json, os, urllib.request

body = {
  "companies": [
    "https://job-boards.greenhouse.io/duolingo",
    "https://jobs.lever.co/outreach",
    "https://jobs.ashbyhq.com/linear"
  ],
  "maxJobs": 10,
  "maxJobsPerBoard": 3,
  "includeDescriptions": False
}
request = urllib.request.Request(
    "https://api.apify.com/v2/acts/signalforge_hq~career-site-jobs-monitor/run-sync-get-dataset-items?maxTotalChargeUsd=0.10",
    data=json.dumps(body).encode(),
    headers={"Authorization": "Bearer " + os.environ["APIFY_TOKEN"], "Content-Type": "application/json"},
    method="POST",
)
with urllib.request.urlopen(request, timeout=300) as response:
    for item in json.load(response):
        print(json.dumps(item, ensure_ascii=False))
```

### JavaScript

Node.js 18+. Save the Node.js snippet as an `.mjs` file, or add `"type": "module"` to `package.json`.

```javascript
const response = await fetch(
  "https://api.apify.com/v2/acts/signalforge_hq~career-site-jobs-monitor/run-sync-get-dataset-items?maxTotalChargeUsd=0.10",
  {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.APIFY_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({
  "companies": [
    "https://job-boards.greenhouse.io/duolingo",
    "https://jobs.lever.co/outreach",
    "https://jobs.ashbyhq.com/linear"
  ],
  "maxJobs": 10,
  "maxJobsPerBoard": 3,
  "includeDescriptions": false
}),
    signal: AbortSignal.timeout(300000),
  },
);
if (!response.ok) throw new Error("Apify HTTP " + response.status + ": " + (await response.text()));
for (const item of await response.json()) console.log(JSON.stringify(item));
```

For larger batches, [`apify_batch.py`](apify_batch.py) and [`apify-batch.mjs`](apify-batch.mjs) start a run, wait for it to finish, and download every dataset record. Pass URLs as arguments to override the sample input:

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
python3 apify_batch.py
```

## Sample output

### Apify

One job record from a real run on December 29, 2026. See [sample-apify-output.json](sample-apify-output.json). Jobs and their details change over time.

```json
[
  {
    "platform": "greenhouse",
    "companySlug": "duolingo",
    "companyName": "Duolingo",
    "jobId": "8851677002",
    "title": "Ad Sales Lead, Programmatic",
    "department": "Business Development",
    "team": null,
    "location": "New York, NY",
    "secondaryLocations": [],
    "isRemote": null,
    "employmentType": null,
    "compensation": {
      "summary": "USD 152,000–228,000",
      "ranges": [
        {
          "type": "salary",
          "min": 152000,
          "max": 228000,
          "currency": "USD",
          "interval": null,
          "label": "Salary Range:"
        }
      ]
    },
    "url": "https://careers.duolingo.com/jobs/8851677002?gh_jid=8851677002",
    "applyUrl": "https://careers.duolingo.com/jobs/8851677002?gh_jid=8851677002",
    "publishedAt": "2026-09-28T13:09:53Z",
    "updatedAt": "2026-12-17T20:19:52Z",
    "changeStatus": null,
    "changedFields": []
  }
]
```

### RapidAPI

RapidAPI wraps the jobs in `data`. The illustrative response in [sample-rapidapi-output.json](sample-rapidapi-output.json), based on the public API specification, shows one job from a fictional company and includes the optional `snapshot` returned when `includeSnapshot` is `true`.

## Pricing

**Apify:** [$1.40 per 1,000 jobs](https://apify.com/signalforge_hq/career-site-jobs-monitor), charged for each delivered job listing.

**RapidAPI:** [Greenhouse, Lever, and Ashby Jobs plans](https://rapidapi.com/signalforgehq1/api/signal-forge-greenhouse-lever-ashby-jobs-api/pricing).

| Plan | Monthly price | Requests per month |
| --- | --- | --- |
| Basic | $0 | 100 |
| Pro | $9 | 5,500 |
| Ultra | $29 | 27,500 |
| Mega | $79 | 110,000 |

All RapidAPI plans have monthly hard limits with no overage charges. Pricing was checked on December 30, 2026; see the linked listing for current pricing and limits.

## Troubleshooting

- **HTTP 401 or 403:** Check that your key is correct and that you subscribed to this specific API.
- **HTTP 429:** You reached a rate limit or your monthly quota. Check your plan usage before retrying.
- **HTTP 400 or 422:** Read the error message and check the input fields. Use direct public URLs.

The examples do not automatically retry requests, which avoids accidentally using additional quota.
