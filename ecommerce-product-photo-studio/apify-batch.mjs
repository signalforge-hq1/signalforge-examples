// Run ai-ecommerce-product-photo-studio on Apify and save the results. Node.js 18+.
import fs from "node:fs/promises";
import path from "node:path";

const ACTOR = "signalforge_hq~ai-ecommerce-product-photo-studio";
const BASE = "https://api.apify.com/v2";
const OUT = "output";
const MAX_CHARGE_USD = process.env.APIFY_MAX_CHARGE_USD || "1";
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
  "imageUrls": [
    "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
  ],
  "preset": "amazon_main",
  "shadow": "soft_drop",
  "outputFormat": "jpeg"
};
  if (process.argv.length > 2) {
    actorInput.imageUrls = process.argv.slice(2);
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
  let failures = 0;
  for (const item of items) {
    if (item.status !== "ok") {
      failures++;
      console.error("Failed:", item.sourceUrl, item.error);
      continue;
    }
    const image = await request("GET", "/key-value-stores/" + run.defaultKeyValueStoreId +
      "/records/" + encodeURIComponent(item.kvStoreKey), undefined, true);
    const destination = path.join(OUT, path.basename(item.kvStoreKey));
    await fs.writeFile(destination, image);
    console.log("Saved " + destination + " | Amazon: " + item.amazonCompliant + " | Shopify: " + item.shopifyCompliant);
  }
  if (failures) process.exitCode = 1;
  if (run.status !== "SUCCEEDED") {
    throw new Error("Apify run ended with status " + run.status + ". Available results were saved.");
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
