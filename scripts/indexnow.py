"""Notify IndexNow of changes on the live site. Without --submit, only preview."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import time
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

HOST = "progress-tab.vercel.app"
SITE = f"https://{HOST}/"
ENDPOINT = "https://api.indexnow.org/indexnow"


class Page(HTMLParser):
    """Fingerprint searchable content, ignoring CSS, script hashes and layout."""
    def __init__(self):
        super().__init__()
        self.parts = []
        self.canonical = None
        self.in_content = False
        self.hidden = False
        self.noindex = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ("title", "main"):
            self.in_content = True
        if tag in ("style", "script"):
            self.hidden = True
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href")
        if tag == "meta":
            name = attrs.get("name", "").lower()
            content = attrs.get("content", "")
            if name == "description":
                self.parts.append(content)
            if name in ("robots", "bingbot") and "noindex" in content.lower():
                self.noindex = True
        if self.in_content and tag in ("a", "img"):
            self.parts.extend(attrs.get(key, "") for key in ("href", "src", "alt"))

    def handle_endtag(self, tag):
        if tag in ("title", "main"):
            self.in_content = False
        if tag in ("style", "script"):
            self.hidden = False

    def handle_data(self, data):
        if self.in_content and not self.hidden:
            self.parts.extend(data.split())


def read(url):
    with urlopen(Request(url, headers={"User-Agent": "ProgressTab-IndexNow/1.0"}), timeout=15) as response:
        if response.status != 200 or response.url != url:
            raise ValueError(f"Expected a direct 200 response for {url}")
        if "noindex" in response.headers.get("X-Robots-Tag", "").lower():
            raise ValueError(f"Unexpected noindex for {url}")
        return response.read().decode("utf-8")


def snapshot():
    sitemap = ET.fromstring(read(SITE + "sitemap.xml"))
    urls = {node.text.strip() for node in sitemap.findall("{*}url/{*}loc")}
    if SITE not in urls or any(not url.startswith(SITE) for url in urls):
        raise ValueError("Invalid production sitemap")
    pages = {}
    for url in sorted(urls):
        page = Page()
        page.feed(read(url))
        if page.canonical != url or page.noindex or not page.parts:
            raise ValueError(f"Unexpected canonical, noindex or missing content at {url}")
        pages[url] = hashlib.sha256(" ".join(page.parts).encode()).hexdigest()
    return pages


def changed_urls(previous, current):
    # Removed URLs also need to be reported.
    if any(not url.startswith(SITE) for url in previous):
        raise ValueError("Unexpected host in saved snapshot")
    return sorted(url for url in previous.keys() | current.keys()
                  if previous.get(url) != current.get(url))


def submit(urls):
    key_file, = [file for file in Path("public").glob("*.txt")
                 if re.fullmatch("[0-9a-f]{32}", file.stem)]
    key = key_file.stem
    if read(SITE + key_file.name).strip() != key:
        raise ValueError("Invalid live IndexNow key")
    payload = {"host": HOST, "key": key, "urlList": urls}
    request = Request(ENDPOINT, data=json.dumps(payload).encode(),
                      headers={"Content-Type": "application/json; charset=utf-8"})
    with urlopen(request, timeout=30) as response:
        if response.status not in (200, 202):
            raise ValueError(f"IndexNow HTTP {response.status}")
        return f"HTTP {response.status} for {len(urls)} URLs"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--submit", action="store_true")
    parser.add_argument("previous", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    previous = json.loads(args.previous.read_text()) if args.previous.exists() else {}
    if args.submit:
        # Give Vercel time to switch the production alias after deployment.
        time.sleep(10)
    pages = snapshot()
    urls = changed_urls(previous, pages)
    print("Changed URLs:", *urls, sep="\n")
    result = "No changes"
    if urls:
        result = submit(urls) if args.submit else "Dry run"
    print(result)
    args.output.write_text(json.dumps(pages, indent=2) + "\n")
    if os.getenv("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as out:
            print(f"result={result}", file=out)


if __name__ == "__main__":
    main()
