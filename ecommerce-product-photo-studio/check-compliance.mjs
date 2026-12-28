// Check a public image URL or a local image for Amazon and Shopify compliance.
import fs from "node:fs/promises";

const HOST = "signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com";

async function main() {
  const key = process.env.RAPIDAPI_KEY;
  if (!key || key === "YOUR_RAPIDAPI_KEY") throw new Error("Set RAPIDAPI_KEY to your RapidAPI key.");
  const source = process.argv[2] || "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png";
  const payload = source.startsWith("https://") || source.startsWith("http://")
    ? { image_url: source }
    : { image_base64: (await fs.readFile(source)).toString("base64") };

  const response = await fetch("https://" + HOST + "/v1/photo/audit", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-RapidAPI-Key": key, "X-RapidAPI-Host": HOST },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(120000),
  });
  if (!response.ok) throw new Error("HTTP " + response.status + ": " + await response.text());
  const result = await response.json();
  console.log(JSON.stringify(result, null, 2));
  console.log("Amazon main image:", result.pass_amazon_main ? "PASS" : "REVIEW");
  console.log("Shopify:", result.pass_shopify ? "PASS" : "REVIEW");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
