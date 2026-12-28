"""PDF to Markdown and JSON Table Extractor for RAG - RapidAPI example. Python 3.9+, no dependencies."""
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

HOST = "signal-forge-pdf-to-markdown-and-table-extractor.p.rapidapi.com"
OUT = Path("output")


def save_json(name, value):
    (OUT / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    key = os.environ.get("RAPIDAPI_KEY")
    if not key or key == "YOUR_RAPIDAPI_KEY":
        sys.exit("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-pdf-to-markdown-and-table-extractor")

    payload = json.loads(r"""{
  "url": "https://www.irs.gov/pub/irs-pdf/f1040es.pdf",
  "pageRange": "1-3",
  "maxPages": 3,
  "extractTables": true,
  "tableMode": "lines"
}""")
    if len(sys.argv) > 1:
        payload["url"] = sys.argv[1]

    OUT.mkdir(exist_ok=True)

    request = urllib.request.Request(
        "https://" + HOST + "/v1/pdf/extract",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "X-RapidAPI-Key": key,
            "X-RapidAPI-Host": HOST,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            result = json.load(response)
    except urllib.error.HTTPError as error:
        sys.exit(f"HTTP {error.code}: {error.read().decode('utf-8', errors='replace')}")
    except urllib.error.URLError as error:
        sys.exit(f"Request failed: {error.reason}")

    save_json("document.json", result)
    (OUT / "document.md").write_text(result["data"].get("markdown") or "", encoding="utf-8")
    save_json("tables.json", result["data"].get("tables") or [])
    print(f"Saved Markdown, JSON, and {len(result['data'].get('tables') or [])} tables to {OUT}/")


if __name__ == "__main__":
    main()
