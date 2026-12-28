"""Shopify and WooCommerce Competitor Price and Stock Monitor - RapidAPI example. Python 3.9+, no dependencies."""
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

HOST = "signal-forge-shopify-and-woocommerce-product-price-api.p.rapidapi.com"
OUT = Path("output")


def save_json(name, value):
    (OUT / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    key = os.environ.get("RAPIDAPI_KEY")
    if not key or key == "YOUR_RAPIDAPI_KEY":
        sys.exit("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-shopify-and-woocommerce-product-price-api")

    payload = json.loads(r"""{
  "url": "https://colourpop.com",
  "platform": "auto",
  "maxProducts": 5,
  "includeSnapshot": true
}""")
    if len(sys.argv) > 1:
        payload["url"] = sys.argv[1]

    OUT.mkdir(exist_ok=True)
    snapshot_path = OUT / "catalog-snapshot.json"
    if snapshot_path.exists():
        previous = json.loads(snapshot_path.read_text(encoding="utf-8"))
        if previous.get("url") == payload["url"] and previous.get("snapshot") is not None:
            payload["previousSnapshot"] = previous["snapshot"]
    request = urllib.request.Request(
        "https://" + HOST + "/v1/ecommerce/catalog",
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

    save_json("catalog.json", result)
    data = result["data"]
    for product in data.get("products", []):
        print(product.get("title"), "|", product.get("minPrice"), product.get("currency"),
              "| in stock:", product.get("inStock"), "|", product.get("changeStatus", ""))
    if data.get("snapshot") is not None:
        save_json("catalog-snapshot.json", {"url": payload["url"], "snapshot": data["snapshot"]})
    print("Saved catalog to", OUT / "catalog.json")


if __name__ == "__main__":
    main()
