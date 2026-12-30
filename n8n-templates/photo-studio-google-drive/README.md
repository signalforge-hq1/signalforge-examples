# Budget-limited Product Photos from Google Drive for n8n

Turn product photos in Google Drive into Amazon or Shopify images with [Signal Forge AI E-commerce Product Photo Studio](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio) on Apify.

Every hour, or when you run it manually, the workflow skips unsupported files, duplicate content, and photos already saved. It processes one batch within your spending limit, saves images that pass the marketplace check to an approved folder, and puts other processed images in a review folder. A CSV report lists skipped files, deferred files, and errors. Preview mode is enabled by default, so your first run makes no paid calls and doesn't change Drive.

## Node overview

```text
Every hour / Run manually
  -> Batch settings -> Validate settings
  -> List input photos -> List approved photos -> List review photos
  -> Select unique photos within budget -> Preview only?
       yes -> Show preview without processing
       no  -> Any photos selected?
                yes -> Create marketplace photos with Apify -> Match photos to results
                no  -> Match photos to results

Match photos to results -> Any images to save?
  yes -> Download processed photos -> Check downloaded photos -> Any downloads successful?
           yes -> Save photos by compliance result -> Build batch report
           no  -> Build batch report
  no  -> Build batch report

Build batch report -> Save a CSV report?
  yes -> Convert report to CSV file -> Save report to review folder -> Remember reported issues
```

| Node | Type | Purpose |
| --- | --- | --- |
| **Run manually** | Manual Trigger | Starts a manual run. |
| **Every hour** | Schedule Trigger | Starts the workflow every hour. |
| **Batch settings** | Edit Fields | Stores Drive folder IDs, image preset, preview mode, budget, and retry limits. |
| **Validate settings** | Code | Checks settings before reading Drive or calling Apify. |
| **List input photos** | Google Drive | Lists files in the input Google Drive folder. |
| **List approved photos** | Google Drive | Lists previously saved approved images. |
| **List review photos** | Google Drive | Lists previously saved images needing review. |
| **Select unique photos within budget** | Code | Skips unsupported, duplicate, and previously processed files and selects a batch within the limits. |
| **Preview only?** | If | Branches to a free preview when preview mode is enabled. |
| **Show preview without processing** | Code | Shows the selected photos and estimated cost without processing them. |
| **Any photos selected?** | If | Calls Apify only when photos are selected; otherwise continues to the report. |
| **Create marketplace photos with Apify** | HTTP Request | Processes the selected batch in one Apify run. |
| **Match photos to results** | Code | Matches results to source photos and records failures. |
| **Any images to save?** | If | Downloads results if any images were processed; otherwise builds the report. |
| **Download processed photos** | HTTP Request | Downloads processed images from Apify. |
| **Check downloaded photos** | Code | Checks the downloaded files and prepares output filenames. |
| **Any downloads successful?** | If | Saves successful downloads; otherwise builds the report. |
| **Save photos by compliance result** | Google Drive | Saves images to the approved or review folder based on automated checks. |
| **Build batch report** | Code | Compiles saved, skipped, deferred, and failed files. |
| **Save a CSV report?** | If | Decides whether to write a CSV report. |
| **Convert report to CSV file** | Convert to File | Converts the report to a CSV file. |
| **Save report to review folder** | Google Drive | Uploads the CSV report to the review folder. |
| **Remember reported issues** | Code | Stores retry and reporting state to reduce repeated reports. |

Sticky notes on the canvas explain each section.

## Setup

This template needs an **Apify API token** and a **Google Drive OAuth2** credential. It does not use Google Sheets, Slack, or Gmail.

1. Create an Apify account and copy your API token from [Apify integrations settings](https://console.apify.com/settings/integrations).
2. Create three separate folders in **My Drive**: input, approved, and review. Put product photos in the input folder.
3. In **Batch settings**, replace the placeholder folder IDs with your folder IDs (the text after `/folders/` in each folder's URL).
4. Share only the input folder as **Anyone with the link can view**, because Photo Studio downloads images from public links. Keep the output folders private.
5. Connect the same Google Drive account to all five Google Drive nodes.
6. On **Create marketplace photos with Apify**, create a **Header Auth** credential with Name `Authorization` and Value `Bearer YOUR_APIFY_TOKEN`.
7. Run **Run manually** to preview the selected photos and estimated cost.
8. Set `previewOnly` to `false`, run a small paid test, check the output folders, and then activate the workflow.

Set `preset` to `amazon_main` (default) or `shopify_square`. By default, each run processes at most 5 images with a budget of $0.45. You can set 1 to 10 images and a budget from $0.05 to $5 per run.

## Apify pricing

**$18 per 1,000 processed images** ($0.018 per image), plus **$0.005 per run start** (checked December 30, 2026). The start event is charged per GB of Actor memory, with a minimum of one event. Failed images are free. For example, 5 successfully processed images cost $0.095 in one standard run. See the [Photo Studio pricing page](https://apify.com/signalforge_hq/ai-ecommerce-product-photo-studio/pricing) for current prices.

The budget and image limit apply to each run, not each day. Later hourly runs process the remaining files. No Apify run starts in preview mode or when no photos are selected. Your n8n and Google accounts may have their own costs.

## Import into n8n

1. In n8n, create a new workflow.
2. Open the three-dot menu in the upper-right corner and choose **Import from File** or **Import from URL**.
   - **Import from File**: download [photo-studio-google-drive.n8n.json](./photo-studio-google-drive.n8n.json), then select the downloaded file.
   - **Import from URL**: paste this raw GitHub URL:

```text
https://raw.githubusercontent.com/signalforge-hq1/signalforge-examples/main/n8n-templates/photo-studio-google-drive/photo-studio-google-drive.n8n.json
```

3. Complete the setup steps above before activating the workflow.

## Limitations

- Keep the output filenames unchanged. Existing output filenames prevent repeat charges; deleting an output lets its source be processed again. Changed source content creates a new image.
- After three failed attempts, the workflow stops retrying that image. Fix the source, or increase `retryGeneration` to reset retry counts for all images.
- Retry counts and duplicate-report suppression persist only after successful published executions. Manual runs may repeat reports or retries.
- Don't run this workflow concurrently with itself.
- A download or Drive failure may require another paid processing run.
- Reports may contain file names; keep output folders private.
- Review automated checks before publishing. They don't guarantee marketplace acceptance.

[All Signal Forge n8n templates](../README.md) · [signalforge.dev](https://signalforge.dev)
