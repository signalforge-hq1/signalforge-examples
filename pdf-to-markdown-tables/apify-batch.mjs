// Run pdf-tables-markdown-extractor on Apify and save the results. Node.js 18+.
import fs from "node:fs/promises";
import path from "node:path";

const ACTOR = "signalforge_hq~pdf-tables-markdown-extractor";
const BASE = "https://api.apify.com/v2";
const OUT = "output";
const MAX_CHARGE_USD = process.env.APIFY_MAX_CHARGE_USD || "0.10";
const ACTIVE = ["READY", "RUNNING", "ABORTING", "TIMING-OUT"];

async function request(method, endpoint, payload, raw = false) {
  const token = process.env.APIFY_TOKEN;
  if (!token || token === "YOUR_APIFY_TOKEN") {
    throw new Error("Set APIFY_TOKEN to your token from https://console.apify.com/settings/integrations");
  }
  const response = await fetch(BASE + endpoint, {
    method,
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: payload === undefined ? undefined : JSON.stringify(payload),
    signal: AbortSignal.timeout(90000),
  });
  if (!response.ok) throw new Error("Apify HTTP " + response.status + ": " + await response.text());
  return raw ? Buffer.from(await response.arrayBuffer()) : response.json();
}

async function main() {
  const actorInput = {
  "pdfUrls": [
    "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
  ],
  "pageRange": "1-3",
  "maxPages": 3,
  "maxFiles": 1,
  "extractTables": true,
  "tableMode": "lines",
  "includeFailed": true
};
  if (process.argv.length > 2) {
    actorInput.pdfUrls = process.argv.slice(2);
    actorInput.maxFiles = actorInput.pdfUrls.length;
  }
  await fs.mkdir(OUT, { recursive: true });
  const query = new URLSearchParams({ maxTotalChargeUsd: MAX_CHARGE_USD });
  let { data: run } = await request("POST", "/acts/" + ACTOR + "/runs?" + query, actorInput);
  console.log("Started Apify run: https://console.apify.com/actors/runs/" + run.id);

  while (ACTIVE.includes(run.status)) {
    ({ data: run } = await request("GET", "/actor-runs/" + run.id + "?waitForFinish=30"));
    if (ACTIVE.includes(run.status)) await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  const items = [];
  for (let offset = 0; ; ) {
    const page = await request("GET", "/datasets/" + run.defaultDatasetId +
      "/items?format=json&clean=true&offset=" + offset + "&limit=100");
    items.push(...page);
    if (page.length < 100) break;
    offset += page.length;
  }

  await fs.writeFile(path.join(OUT, "apify-results.json"), JSON.stringify(items, null, 2) + "\n");
  console.log("Saved " + items.length + " records to " + path.join(OUT, "apify-results.json"));
  for (const [index, item] of items.entries()) {
    if (item.status === "success") {
      const name = "apify-document-" + String(index + 1).padStart(3, "0") + ".md";
      await fs.writeFile(path.join(OUT, name), item.markdown || "");
    } else {
      console.error("Failed:", item.inputUrl, item.errors);
    }
  }
  if (run.status !== "SUCCEEDED") {
    throw new Error("Apify run ended with status " + run.status + ". Available results were saved.");
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
