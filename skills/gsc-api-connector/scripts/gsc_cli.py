#!/usr/bin/env python3
"""
Google Search Console REST API Unified CLI (Service Account + OAuth 2.0)

Zero secrets stored in code; zero google-api-python-client dependency (uses pure REST + requests + google-auth).
Authentication priority:
  1. --key <path> or env GSC_SERVICE_ACCOUNT_FILE / GOOGLE_APPLICATION_CREDENTIALS (Service Account JSON)
  2. env GSC_TOKEN_FILE + GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET (OAuth 2.0 fallback)

Examples:
  python gsc_cli.py --sites --json
  python gsc_cli.py --site "https://www.example.com/" --queries 50 --days 28 --json
  python gsc_cli.py --striking --days 28 --json
  python gsc_cli.py --low-ctr --days 28 --json
  python gsc_cli.py --cannibalization --days 28 --json
  python gsc_cli.py --inspect "https://www.example.com/page/" --json
"""

import argparse
import json
import os
import sys
import urllib.parse
from collections import defaultdict
from datetime import datetime, timedelta

import requests

SCOPES = ["https://www.googleapis.com/auth/webmasters.readonly"]
WEBMASTERS_BASE = "https://www.googleapis.com/webmasters/v3"
SEARCHCONSOLE_V1_BASE = "https://searchconsole.googleapis.com/v1"


def _import_service_account():
    try:
        from google.auth.transport.requests import Request
        from google.oauth2 import service_account

        return service_account, Request
    except Exception:
        # Pure-Python RSA signer fallback when cryptography C extension is unavailable
        import google.auth.crypt.rsa as ga_rsa
        from google.auth.crypt import _python_rsa

        ga_rsa.RSASigner = _python_rsa.RSASigner
        ga_rsa.RSAVerifier = _python_rsa.RSAVerifier
        from google.auth.transport.requests import Request
        from google.oauth2 import service_account

        return service_account, Request


def get_access_token(key_path=None, token_file=None, creds_file=None, session=None):
    sa_path = (
        key_path
        or os.environ.get("GSC_SERVICE_ACCOUNT_FILE", "")
        or os.environ.get("GOOGLE_APPLICATION_CREDENTIALS", "")
        or os.path.expanduser("~/.config/gsc/service-account.json")
    )
    if sa_path and os.path.isfile(sa_path):
        service_account, GoogleAuthRequest = _import_service_account()
        cred = service_account.Credentials.from_service_account_file(sa_path, scopes=SCOPES)
        cred.refresh(GoogleAuthRequest(session=session))
        return cred.token

    tok_path = token_file or os.environ.get("GSC_TOKEN_FILE", os.path.expanduser("~/.config/gsc/.gsc-token.json"))
    if not os.path.isfile(tok_path):
        raise FileNotFoundError(
            "No GSC credentials found. Set GSC_SERVICE_ACCOUNT_FILE to your local service-account.json "
            "or run scripts/gsc_auth.py to create an OAuth token."
        )

    with open(tok_path, "r", encoding="utf-8") as f:
        token_data = json.load(f)

    client_id = os.environ.get("GOOGLE_CLIENT_ID", "")
    client_secret = os.environ.get("GOOGLE_CLIENT_SECRET", "")
    cf = creds_file or os.environ.get("GOOGLE_CREDENTIALS_FILE", "")
    if cf and os.path.isfile(cf) and (not client_id or not client_secret):
        with open(cf, "r", encoding="utf-8") as f:
            raw = json.load(f)
        node = raw.get("installed") or raw.get("web") or raw
        client_id = client_id or node.get("client_id", "")
        client_secret = client_secret or node.get("client_secret", "")

    refresh_tok = token_data.get("refresh_token", "")
    if refresh_tok and client_id and client_secret:
        resp = (session or requests).post(
            "https://oauth2.googleapis.com/token",
            data={
                "client_id": client_id,
                "client_secret": client_secret,
                "refresh_token": refresh_tok,
                "grant_type": "refresh_token",
            },
            timeout=20,
        )
        resp.raise_for_status()
        refreshed = resp.json()
        token_data["access_token"] = refreshed["access_token"]
        with open(tok_path, "w", encoding="utf-8") as f:
            json.dump(token_data, f, indent=2)
        return refreshed["access_token"]

    if token_data.get("access_token"):
        return token_data["access_token"]
    raise ValueError("Unable to refresh OAuth token; check GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET.")


def api_request(session, token, method, url, payload=None, timeout=30):
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    resp = session.request(method, url, headers=headers, json=payload, timeout=timeout)
    if not resp.ok:
        raise RuntimeError(f"GSC API error {resp.status_code}: {resp.text[:400]}")
    return resp.json()


def query_analytics(session, token, site_url, dimensions, days=28, row_limit=100, lag_days=3):
    end_date = (datetime.now() - timedelta(days=lag_days)).strftime("%Y-%m-%d")
    start_date = (datetime.now() - timedelta(days=days + lag_days - 1)).strftime("%Y-%m-%d")
    encoded = urllib.parse.quote(site_url, safe="")
    url = f"{WEBMASTERS_BASE}/sites/{encoded}/searchAnalytics/query"
    body = {
        "startDate": start_date,
        "endDate": end_date,
        "dimensions": dimensions,
        "rowLimit": min(row_limit, 25000),
        "type": "web",
        "dataState": "final",
    }
    return api_request(session, token, "POST", url, payload=body).get("rows", [])


def find_cannibalization(rows, min_impressions=10):
    by_query = defaultdict(list)
    for r in rows:
        keys = r.get("keys", [])
        if len(keys) >= 2 and r.get("impressions", 0) >= min_impressions:
            by_query[keys[0]].append(
                {
                    "page": keys[1],
                    "clicks": r.get("clicks", 0),
                    "impressions": r.get("impressions", 0),
                    "ctr": round(r.get("ctr", 0.0), 4),
                    "position": round(r.get("position", 0.0), 2),
                }
            )
    conflicts = []
    for query, pages in by_query.items():
        if len(pages) >= 2:
            pages.sort(key=lambda x: (-x["impressions"], x["position"]))
            conflicts.append(
                {
                    "query": query,
                    "page_count": len(pages),
                    "total_impressions": sum(p["impressions"] for p in pages),
                    "pages": pages[:5],
                }
            )
    conflicts.sort(key=lambda x: -x["total_impressions"])
    return conflicts


def main():
    parser = argparse.ArgumentParser(description="Google Search Console REST API CLI (Dual Auth)")
    parser.add_argument("--key", default="", help="Path to local service-account.json")
    parser.add_argument("--site", default=os.environ.get("GSC_SITE_URL", ""), help="GSC site property URL")
    parser.add_argument("--days", type=int, default=28, help="Lookback days (default: 28)")
    parser.add_argument("--proxy", default="", help="Optional HTTP/HTTPS proxy URL")
    parser.add_argument("--sites", action="store_true", help="List all verified GSC sites")
    parser.add_argument("--queries", type=int, help="Top N queries")
    parser.add_argument("--pages", type=int, help="Top N pages")
    parser.add_argument("--striking", action="store_true", help="Striking distance queries (pos 4-20, impr >= 50)")
    parser.add_argument("--low-ctr", action="store_true", help="High-impression low-CTR pages (impr >= 30, CTR < 2%)")
    parser.add_argument("--cannibalization", action="store_true", help="Detect same-query multi-page cannibalization")
    parser.add_argument("--trend", action="store_true", help="Daily clicks/impressions trend")
    parser.add_argument("--devices", action="store_true", help="Device split")
    parser.add_argument("--countries", type=int, help="Top N countries")
    parser.add_argument("--inspect", default="", help="Inspect single URL index status via URL Inspection API")
    parser.add_argument("--json", action="store_true", help="Emit JSON output")
    args = parser.parse_args()

    session = requests.Session()
    if args.proxy:
        session.proxies = {"http": args.proxy, "https": args.proxy}

    token = get_access_token(key_path=args.key or None, session=session)

    if args.sites:
        sites = api_request(session, token, "GET", f"{WEBMASTERS_BASE}/sites").get("siteEntry", [])
        if args.json:
            print(json.dumps(sites, ensure_ascii=False, indent=2))
        else:
            for s in sorted(sites, key=lambda x: x["siteUrl"]):
                print(f"{s['siteUrl']:<60} {s['permissionLevel']}")
        return

    if not args.site:
        print("ERROR: Specify --site or set GSC_SITE_URL environment variable.", file=sys.stderr)
        sys.exit(2)

    if args.inspect:
        payload = {"inspectionUrl": args.inspect, "siteUrl": args.site}
        res = api_request(session, token, "POST", f"{SEARCHCONSOLE_V1_BASE}/urlInspection/index:inspect", payload=payload)
        print(json.dumps(res, ensure_ascii=False, indent=2))
        return

    if args.striking:
        rows = query_analytics(session, token, args.site, ["query"], days=args.days, row_limit=5000)
        data = [r for r in rows if 4.0 <= r.get("position", 99) <= 20.0 and r.get("impressions", 0) >= 50]
    elif args.low_ctr:
        rows = query_analytics(session, token, args.site, ["page"], days=args.days, row_limit=5000)
        data = [r for r in rows if r.get("impressions", 0) >= 30 and r.get("ctr", 1.0) < 0.02]
        data.sort(key=lambda r: -r.get("impressions", 0))
    elif args.cannibalization:
        rows = query_analytics(session, token, args.site, ["query", "page"], days=args.days, row_limit=5000)
        data = find_cannibalization(rows, min_impressions=10)
    elif args.pages:
        data = query_analytics(session, token, args.site, ["page"], days=args.days, row_limit=args.pages)
    elif args.trend:
        data = query_analytics(session, token, args.site, ["date"], days=args.days, row_limit=args.days)
    elif args.devices:
        data = query_analytics(session, token, args.site, ["device"], days=args.days, row_limit=10)
    elif args.countries:
        data = query_analytics(session, token, args.site, ["country"], days=args.days, row_limit=args.countries)
    else:
        data = query_analytics(session, token, args.site, ["query"], days=args.days, row_limit=args.queries or 25)

    if args.json or args.cannibalization:
        print(json.dumps(data, ensure_ascii=False, indent=2))
    else:
        for r in data:
            k = " | ".join(r.get("keys", []))
            print(f"{k:<60} clicks={r.get('clicks',0):<6} impr={r.get('impressions',0):<8} ctr={r.get('ctr',0):.2%} pos={r.get('position',0):.1f}")


if __name__ == "__main__":
    main()
