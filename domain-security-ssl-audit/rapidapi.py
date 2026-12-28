"""Domain Email Security, SPF, DMARC, and SSL Audit API - RapidAPI example. Python 3.9+, no dependencies."""
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

HOST = "signal-forge-domain-email-security-and-ssl-audit-api.p.rapidapi.com"
OUT = Path("output")


def save_json(name, value):
    (OUT / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    key = os.environ.get("RAPIDAPI_KEY")
    if not key or key == "YOUR_RAPIDAPI_KEY":
        sys.exit("Set RAPIDAPI_KEY to your key from https://rapidapi.com/signalforgehq1/api/signal-forge-domain-email-security-and-ssl-audit-api")

    payload = json.loads(r"""{
  "domain": "example.com",
  "check_ssl": true,
  "check_headers": true
}""")
    if len(sys.argv) > 1:
        payload["domain"] = sys.argv[1]

    OUT.mkdir(exist_ok=True)

    request = urllib.request.Request(
        "https://" + HOST + "/v1/security/domain-audit",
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

    save_json("result.json", result)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
