#!/usr/bin/env python3
"""
Google Search Console OAuth 2.0 Setup Helper (Fallback when Service Account is not used)
Reads credentials strictly from environment variables or external local JSON outside Git.
"""

import json
import os
import sys
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse
import requests

SCOPES = "https://www.googleapis.com/auth/webmasters.readonly"
REDIRECT_URI = os.environ.get("GSC_REDIRECT_URI", "http://localhost:8765")
TOKEN_FILE = os.environ.get("GSC_TOKEN_FILE", os.path.expanduser("~/.config/gsc/.gsc-token.json"))


def load_oauth_client():
    cid = os.environ.get("GOOGLE_CLIENT_ID", "")
    csec = os.environ.get("GOOGLE_CLIENT_SECRET", "")
    cf = os.environ.get("GOOGLE_CREDENTIALS_FILE", "")
    if cf and os.path.isfile(cf) and (not cid or not csec):
        with open(cf, "r", encoding="utf-8") as f:
            raw = json.load(f)
        node = raw.get("installed") or raw.get("web") or raw
        cid = cid or node.get("client_id", "")
        csec = csec or node.get("client_secret", "")
    return cid, csec


def main():
    client_id, client_secret = load_oauth_client()
    if not client_id or not client_secret:
        print("ERROR: Set GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET or GOOGLE_CREDENTIALS_FILE.", file=sys.stderr)
        sys.exit(1)

    state = {"code": None}

    class CallbackHandler(BaseHTTPRequestHandler):
        def do_GET(self):
            q = parse_qs(urlparse(self.path).query)
            state["code"] = q.get("code", [None])[0]
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(b"<h1>GSC Authorized. You may close this tab.</h1>")

        def log_message(self, *args):
            pass

    auth_url = (
        f"https://accounts.google.com/o/oauth2/v2/auth?"
        f"client_id={client_id}&redirect_uri={REDIRECT_URI}"
        f"&response_type=code&scope={SCOPES}&access_type=offline&prompt=consent"
    )
    print(f"Open in browser if not launched automatically:\n{auth_url}")
    webbrowser.open(auth_url)

    port = int(REDIRECT_URI.rsplit(":", 1)[-1])
    HTTPServer(("localhost", port), CallbackHandler).handle_request()
    if not state["code"]:
        print("ERROR: Authorization code not received.", file=sys.stderr)
        sys.exit(1)

    resp = requests.post(
        "https://oauth2.googleapis.com/token",
        data={
            "code": state["code"],
            "client_id": client_id,
            "client_secret": client_secret,
            "redirect_uri": REDIRECT_URI,
            "grant_type": "authorization_code",
        },
        timeout=20,
    )
    if resp.status_code != 200:
        print(f"ERROR: Token exchange failed ({resp.status_code}): {resp.text}", file=sys.stderr)
        sys.exit(1)

    os.makedirs(os.path.dirname(TOKEN_FILE), exist_ok=True)
    with open(TOKEN_FILE, "w", encoding="utf-8") as f:
        json.dump(resp.json(), f, indent=2)
    print(f"GSC OAuth token saved locally to {TOKEN_FILE}")


if __name__ == "__main__":
    main()
