// PDF to Markdown and JSON Table Extractor for RAG - RapidAPI example. Node.js 18+, no dependencies.
import fs from "node:fs/promises";
import path from "node:path";

const HOST = "signal-forge-pdf-to-markdown-and-table-extractor.p.rapidapi.com";
const OUT = "output";

async function saveJson(name, value) {
  await fs.writeFile(path.join(OUT, name), JSON.stringify(value, null, 2) + "\n");
}

async function main() {
  const key = process.env.RAPIDAPI_KEY;
  if (!key || key === "YOUR_RAPIDAPI_KEY") {
    throw new Error("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-pdf-to-markdown-and-table-extractor");
  }

  const payload = {
  "url": "https://www.irs.gov/pub/irs-pdf/f1040es.pdf",
  "pageRange": "1-3",
  "maxPages": 3,
  "extractTables": true,
  "tableMode": "lines"
};
  if (process.argv[2]) payload["url"] = process.argv[2];

  await fs.mkdir(OUT, { recursive: true });

  const response = await fetch("https://" + HOST + "/v1/pdf/extract", {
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

  await saveJson("document.json", result);
  await fs.writeFile(path.join(OUT, "document.md"), result.data.markdown || "");
  await saveJson("tables.json", result.data.tables || []);
  console.log("Saved Markdown, JSON, and " + (result.data.tables || []).length + " tables to " + OUT + "/");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
