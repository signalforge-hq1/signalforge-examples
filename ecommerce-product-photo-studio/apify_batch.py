"""Run ai-ecommerce-product-photo-studio on Apify and save the results. Python 3.9+."""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ACTOR = "signalforge_hq~ai-ecommerce-product-photo-studio"
BASE = "https://api.apify.com/v2"
OUT = Path("output")
MAX_CHARGE_USD = os.environ.get("APIFY_MAX_CHARGE_USD", "1")
ACTIVE = ("READY", "RUNNING", "ABORTING", "TIMING-OUT")


def request(method, endpoint, payload=None, raw=False):
    token = os.environ.get("APIFY_TOKEN")
    if not token or token == "YOUR_APIFY_TOKEN":
        sys.exit("Set APIFY_TOKEN to your token from https://console.apify.com/settings/integrations")
    req = urllib.request.Request(
        BASE + endpoint,
        data=None if payload is None else json.dumps(payload).encode("utf-8"),
        headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"},
        method=method,
    )
    try:
        with urllib.request.urlopen(req, timeout=90) as response:
            content = response.read()
    except urllib.error.HTTPError as error:
        sys.exit(f"Apify HTTP {error.code}: {error.read().decode('utf-8', errors='replace')}")
    except urllib.error.URLError as error:
        sys.exit(f"Apify request failed: {error.reason}")
    return content if raw else json.loads(content)


def main():
    actor_input = json.loads(r"""{
  "imageUrls": [
    "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
  ],
  "preset": "amazon_main",
  "shadow": "soft_drop",
  "outputFormat": "jpeg"
}""")
    if len(sys.argv) > 1:
        actor_input["imageUrls"] = sys.argv[1:]
    OUT.mkdir(exist_ok=True)
    query = urllib.parse.urlencode({"maxTotalChargeUsd": MAX_CHARGE_USD})
    run = request("POST", f"/acts/{ACTOR}/runs?{query}", actor_input)["data"]
    print(f"Started Apify run: https://console.apify.com/actors/runs/{run['id']}")

    while run["status"] in ACTIVE:
        run = request("GET", f"/actor-runs/{run['id']}?waitForFinish=30")["data"]
        if run["status"] in ACTIVE:
            time.sleep(1)

    items = []
    offset = 0
    while True:
        page = request(
            "GET",
            f"/datasets/{run['defaultDatasetId']}/items?format=json&clean=true&offset={offset}&limit=100",
        )
        items.extend(page)
        if len(page) < 100:
            break
        offset += len(page)

    (OUT / "apify-results.json").write_text(json.dumps(items, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Saved {len(items)} records to {OUT / 'apify-results.json'}")
    failures = 0
    for item in items:
        if item.get("status") != "ok":
            failures += 1
            print("Failed:", item.get("sourceUrl"), item.get("error"), file=sys.stderr)
            continue
        key = item["kvStoreKey"]
        image = request("GET", f"/key-value-stores/{run['defaultKeyValueStoreId']}/records/{urllib.parse.quote(key, safe='')}", raw=True)
        destination = OUT / Path(key).name
        destination.write_bytes(image)
        print(f"Saved {destination} | Amazon: {item.get('amazonCompliant')} | Shopify: {item.get('shopifyCompliant')}")
    if failures:
        print(f"{failures} image(s) failed.", file=sys.stderr)
        if run["status"] == "SUCCEEDED":
            sys.exit(1)
    if run["status"] != "SUCCEEDED":
        sys.exit(f"Apify run ended with status {run['status']}. Available results were saved.")


if __name__ == "__main__":
    main()
