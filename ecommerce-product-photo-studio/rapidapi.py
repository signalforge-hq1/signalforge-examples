"""AI Product Photo Background Removal for Amazon and Shopify - RapidAPI example. Python 3.9+, no dependencies."""
import base64
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

HOST = "signal-forge-e-commerce-product-photo-studio-api.p.rapidapi.com"
OUT = Path("output")


def save_json(name, value):
    (OUT / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    key = os.environ.get("RAPIDAPI_KEY")
    if not key or key == "YOUR_RAPIDAPI_KEY":
        sys.exit("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-e-commerce-product-photo-studio-api")

    payload = json.loads(r"""{
  "image_url": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "preset": "amazon_main",
  "shadow": true,
  "output_format": "jpeg",
  "response_mode": "json"
}""")
    if len(sys.argv) > 1:
        payload["image_url"] = sys.argv[1]
    if len(sys.argv) > 2:
        payload["preset"] = sys.argv[2]
    if payload["preset"] == "transparent_cutout":
        payload.update(shadow=False, output_format="png")
    OUT.mkdir(exist_ok=True)

    request = urllib.request.Request(
        "https://" + HOST + "/v1/photo/process",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "X-RapidAPI-Key": key,
            "X-RapidAPI-Host": HOST,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=240) as response:
            result = json.load(response)
    except urllib.error.HTTPError as error:
        sys.exit(f"HTTP {error.code}: {error.read().decode('utf-8', errors='replace')}")
    except urllib.error.URLError as error:
        sys.exit(f"Request failed: {error.reason}")

    extension = {"jpeg": "jpg", "png": "png", "webp": "webp"}[result["output_format"]]
    name = "product-" + payload["preset"]
    image_path = OUT / (name + "." + extension)
    image_path.write_bytes(base64.b64decode(result.pop("image_base64")))
    save_json(name + ".json", result)
    print(f"Saved {image_path} ({result['width']} x {result['height']})")
    compliance = result["compliance"]
    print("Amazon main image check:", "PASS" if compliance["pass_amazon_main"] else "REVIEW")
    print("Shopify check:", "PASS" if compliance["pass_shopify"] else "REVIEW")
    for warning in compliance.get("warnings", []):
        print("Warning:", warning)


if __name__ == "__main__":
    main()
