// Website Tech Stack and Ad Pixel Detector API - RapidAPI example. Node.js 18+, no dependencies.
import fs from "node:fs/promises";
import path from "node:path";

const HOST = "signal-forge-website-tech-stack-and-ad-pixel-detector.p.rapidapi.com";
const OUT = "output";

async function saveJson(name, value) {
  await fs.writeFile(path.join(OUT, name), JSON.stringify(value, null, 2) + "\n");
}

async function main() {
  const key = process.env.RAPIDAPI_KEY;
  if (!key || key === "YOUR_RAPIDAPI_KEY") {
    throw new Error("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-website-tech-stack-and-ad-pixel-detector");
  }

  const payload = {
  "url": "https://colourpop.com",
  "checkDns": true
};
  if (process.argv[2]) payload["url"] = process.argv[2];

  await fs.mkdir(OUT, { recursive: true });

  const response = await fetch("https://" + HOST + "/v1/techstack/detect", {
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

  await saveJson("result.json", result);
  console.log(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
