"""Preview a fixture or send one POST through RapidAPI."""
import argparse
import http.client
import json
import os
from pathlib import Path
import re

cases = json.loads(Path(__file__).with_name("cases.json").read_text(encoding="utf-8"))
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("name", choices=cases)
parser.add_argument("--live", action="store_true", help="Use one API request")
args = parser.parse_args()
case = cases[args.name]

if not args.live:
    print(json.dumps({k: case[k] for k in ("body", "response")}, indent=2))
else:
    key = os.getenv("RAPIDAPI_KEY")
    if not key:
        parser.error("Set RAPIDAPI_KEY before using --live")
    host = case["host"]
    if not re.fullmatch(r"[a-z0-9-]+\.p\.rapidapi\.com", host) or not case["path"].startswith("/"):
        parser.error("Unexpected API destination")
    client = http.client.HTTPSConnection(host, timeout=20)
    try:
        client.request("POST", case["path"], json.dumps(case["body"]), {
            "Content-Type": "application/json",
            "X-RapidAPI-Host": host,
            "X-RapidAPI-Key": key,
        })
        result = client.getresponse()
        if result.status != 200:
            parser.error(f"HTTP {result.status} — check the plan, quota and request body")
        print(json.dumps(json.load(result), indent=2))
    finally:
        client.close()
