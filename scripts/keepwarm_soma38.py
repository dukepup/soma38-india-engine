#!/usr/bin/env python3
"""
SOMA·38 India — Render Keep-Warm Health Pinger
Pings https://soma38-india.onrender.com/health and logs status + latency.
Can be run once (for Windows Task Scheduler / cron) or continuously with --loop.
"""

import argparse
import datetime
import json
import os
import sys
import time
import urllib.error
import urllib.request

HEALTH_URL = os.environ.get("SOMA38_HEALTH_URL", "https://soma38-india.onrender.com/health")
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG_DIR = os.path.join(BASE_DIR, "logs")
LOG_FILE = os.path.join(LOG_DIR, "keepwarm_soma38.log")


def ping_once(url: str = HEALTH_URL, timeout: int = 30) -> dict:
    os.makedirs(LOG_DIR, exist_ok=True)
    ts = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    t0 = time.perf_counter()
    status = None
    body_snippet = ""
    error = None

    try:
        req = urllib.request.Request(
            url,
            headers={"User-Agent": "SOMA38-KeepWarm/1.0"},
            method="GET",
        )
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            status = resp.status
            body_snippet = resp.read().decode("utf-8", errors="replace").strip()[:200]
    except urllib.error.HTTPError as e:
        status = e.code
        error = str(e)
    except Exception as e:
        error = str(e)

    latency_ms = round((time.perf_counter() - t0) * 1000, 1)
    entry = {
        "timestamp_utc": ts,
        "url": url,
        "status": status,
        "latency_ms": latency_ms,
        "ok": status == 200,
        "body": body_snippet,
        "error": error,
    }
    line = json.dumps(entry, ensure_ascii=False)
    print(f"[KEEPWARM] {ts} | HTTP {status} | {latency_ms}ms | {body_snippet or error}")
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except Exception as log_err:
        print(f"[KEEPWARM] Warning: could not write log file: {log_err}", file=sys.stderr)
    return entry


def main():
    parser = argparse.ArgumentParser(description="Ping SOMA·38 Render /health endpoint.")
    parser.add_argument("--url", default=HEALTH_URL, help="Target health URL")
    parser.add_argument("--timeout", type=int, default=30, help="Request timeout in seconds")
    parser.add_argument("--loop", action="store_true", help="Run continuously instead of a single ping")
    parser.add_argument("--interval", type=int, default=600, help="Seconds between pings in --loop mode (default 600)")
    args = parser.parse_args()

    if not args.loop:
        res = ping_once(args.url, args.timeout)
        sys.exit(0 if res["ok"] else 1)

    print(f"[KEEPWARM] Starting continuous keep-warm loop every {args.interval}s -> {args.url}")
    while True:
        ping_once(args.url, args.timeout)
        time.sleep(args.interval)


if __name__ == "__main__":
    main()
