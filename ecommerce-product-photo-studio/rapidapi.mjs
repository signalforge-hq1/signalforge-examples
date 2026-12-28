// AI Product Photo Background Removal for Amazon and Shopify - RapidAPI example. Node.js 18+, no dependencies.
import fs from "node:fs/promises";
import path from "node:path";

const HOST = "signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com";
const OUT = "output";

async function saveJson(name, value) {
  await fs.writeFile(path.join(OUT, name), JSON.stringify(value, null, 2) + "\n");
}

async function main() {
  const key = process.env.RAPIDAPI_KEY;
  if (!key || key === "YOUR_RAPIDAPI_KEY") {
    throw new Error("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-e-commerce-product-photo-studio-api");
  }

  const payload = {
  "image_url": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "preset": "amazon_main",
  "shadow": true,
  "output_format": "jpeg",
  "response_mode": "json"
};
  if (process.argv[2]) payload["image_url"] = process.argv[2];
  if (process.argv[3]) payload.preset = process.argv[3];
  if (payload.preset === "transparent_cutout") {
    payload.shadow = false;
    payload.output_format = "png";
  }
  await fs.mkdir(OUT, { recursive: true });

  const response = await fetch("https://" + HOST + "/v1/photo/process", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": key,
      "X-RapidAPI-Host": HOST,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(240000),
  });
  const text = await response.text();
  if (!response.ok) throw new Error("HTTP " + response.status + ": " + text);
  const result = JSON.parse(text);

  const extension = { jpeg: "jpg", png: "png", webp: "webp" }[result.output_format];
  const name = "product-" + payload.preset;
  const imagePath = path.join(OUT, name + "." + extension);
  await fs.writeFile(imagePath, Buffer.from(result.image_base64, "base64"));
  delete result.image_base64;
  await saveJson(name + ".json", result);
  console.log("Saved " + imagePath + " (" + result.width + " x " + result.height + ")");
  console.log("Amazon main image check:", result.compliance.pass_amazon_main ? "PASS" : "REVIEW");
  console.log("Shopify check:", result.compliance.pass_shopify ? "PASS" : "REVIEW");
  for (const warning of result.compliance.warnings || []) console.log("Warning:", warning);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
