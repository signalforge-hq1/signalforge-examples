// Shopify and WooCommerce Competitor Price and Stock Monitor - RapidAPI example. Node.js 18+, no dependencies.
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const HOST = "signal-forge-shopify-and-woocommerce-product-price-api.p.rapidapi.com";
const OUT = "output";

async function saveJson(name, value) {
  await fs.writeFile(path.join(OUT, name), JSON.stringify(value, null, 2) + "\n");
}

async function main() {
  const key = process.env.RAPIDAPI_KEY;
  if (!key || key === "YOUR_RAPIDAPI_KEY") {
    throw new Error("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-shopify-and-woocommerce-product-price-api");
  }

  const payload = {
  "url": "https://colourpop.com",
  "platform": "auto",
  "maxProducts": 5,
  "includeSnapshot": true
};
  if (process.argv[2]) payload["url"] = process.argv[2];

  await fs.mkdir(OUT, { recursive: true });
  const snapshotPath = path.join(OUT, "catalog-snapshot.json");
  if (existsSync(snapshotPath)) {
    const previous = JSON.parse(await fs.readFile(snapshotPath, "utf8"));
    if (previous.url === payload.url && previous.snapshot != null) {
      payload.previousSnapshot = previous.snapshot;
    }
  }
  const response = await fetch("https://" + HOST + "/v1/ecommerce/catalog", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": key,
      "X-RapidAPI-Host": HOST,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(120000),
  });
  const text = await response.text();
  if (!response.ok) throw new Error("HTTP " + response.status + ": " + text);
  const result = JSON.parse(text);

  await saveJson("catalog.json", result);
  for (const product of result.data.products || []) {
    console.log(product.title, "|", product.minPrice, product.currency,
      "| in stock:", product.inStock, "|", product.changeStatus || "");
  }
  if (result.data.snapshot != null) {
    await saveJson("catalog-snapshot.json", { url: payload.url, snapshot: result.data.snapshot });
  }
  console.log("Saved catalog to", path.join(OUT, "catalog.json"));
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
