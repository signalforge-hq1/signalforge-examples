"""Check an existing product image against Amazon and Shopify image requirements."""
import base64
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

HOST = "signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com"


def main():
    key = os.environ.get("RAPIDAPI_KEY")
    if not key or key == "YOUR_RAPIDAPI_KEY":
        sys.exit("Set RAPIDAPI_KEY to your RapidAPI key.")
    source = sys.argv[1] if len(sys.argv) > 1 else "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
    if source.startswith(("https://", "http://")):
        payload = {"image_url": source}
    else:
        payload = {"image_base64": base64.b64encode(Path(source).read_bytes()).decode("ascii")}

    request = urllib.request.Request(
        "https://" + HOST + "/v1/photo/audit",
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json", "X-RapidAPI-Key": key, "X-RapidAPI-Host": HOST},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            result = json.load(response)
    except urllib.error.HTTPError as error:
        sys.exit(f"HTTP {error.code}: {error.read().decode('utf-8', errors='replace')}")
    except urllib.error.URLError as error:
        sys.exit(f"Request failed: {error.reason}")

    print(json.dumps(result, indent=2))
    print("Amazon main image:", "PASS" if result["pass_amazon_main"] else "REVIEW")
    print("Shopify:", "PASS" if result["pass_shopify"] else "REVIEW")


if __name__ == "__main__":
    main()
