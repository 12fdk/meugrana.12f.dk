"""Checks the built site in dist/. Run after `pnpm build`: python3 tools/check_dist.py

Every page: Portuguese, one <h1>, valid JSON-LD, working internal links, App Store
links with ct and pt. Every indexable page: canonical, description, and a line in
sitemap.xml. Every sitemap URL must exist.
"""
import glob
import json
import os
import re
import sys
from html.parser import HTMLParser

DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist")
SITE = "https://meugrana.12f.dk"


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = self.title = self.canonical = self.description = None
        self.noindex = False
        self.h1 = 0
        self.links, self.assets, self.ids, self.jsonld, self.unsized = [], [], set(), [], []
        self._in = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a.get("lang")
        elif tag == "h1":
            self.h1 += 1
        elif tag == "title" and self.title is None:
            self._in, self.title = "title", ""
        elif tag == "meta" and a.get("name") == "description":
            self.description = a.get("content")
        elif tag == "meta" and a.get("name") == "robots":
            self.noindex = "noindex" in a.get("content", "")
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        elif tag == "link" and a.get("rel") in ("stylesheet", "icon"):
            self.assets.append(a["href"])
        elif tag == "a" and a.get("href"):
            self.links.append(a["href"])
        elif tag == "img":
            self.assets.append(a.get("src", ""))
            if not (a.get("width") and a.get("height")):
                self.unsized.append(a.get("src"))
        elif tag == "script":
            if a.get("src"):
                self.assets.append(a["src"])
            if a.get("type") == "application/ld+json":
                self._in = "ld"
                self.jsonld.append("")

    def handle_endtag(self, tag):
        if tag in ("title", "script"):
            self._in = None

    def handle_data(self, data):
        if self._in == "title":
            self.title += data
        elif self._in == "ld":
            self.jsonld[-1] += data


def dist_file(path):
    path = path.split("?")[0].split("#")[0]
    return os.path.join(DIST, path.lstrip("/") + ("index.html" if path.endswith("/") else ""))


def main():
    pages, errors = {}, []
    for f in glob.glob(os.path.join(DIST, "**", "*.html"), recursive=True):
        p = Page()
        with open(f, encoding="utf-8") as fh:
            p.feed(fh.read())
        pages[os.path.normpath(f)] = p
    with open(os.path.join(DIST, "sitemap.xml"), encoding="utf-8") as fh:
        sitemap = re.findall(r"<loc>([^<]+)</loc>", fh.read())
    titles = {}

    for f, p in sorted(pages.items()):
        name = os.path.relpath(f, DIST)
        bad = lambda msg: errors.append(f"{name}: {msg}")
        if p.lang != "pt-BR":
            bad(f"lang={p.lang}")
        if p.h1 != 1:
            bad(f"{p.h1} h1")
        for src in p.unsized:
            bad(f"image without width/height: {src}")
        for block in p.jsonld:
            try:
                json.loads(block)
            except ValueError as e:
                bad(f"JSON-LD: {e}")
        for href in p.links + p.assets:
            if href.startswith("https://apps.apple.com/"):
                if "ct=" not in href or "pt=127521693" not in href:
                    bad(f"untagged App Store link {href}")
                continue
            if href.startswith(SITE):
                href = href[len(SITE):] or "/"
            if href.startswith("/") and not href.startswith("//"):
                target = dist_file(href)
                if not os.path.isfile(target):
                    bad(f"broken link {href}")
                    continue
                page = pages.get(os.path.normpath(target))
            elif href.startswith("#"):
                page = p
            else:
                continue
            anchor = href.partition("#")[2]
            if anchor and page and anchor not in page.ids:
                bad(f"missing anchor {href}")
        if p.noindex:
            continue
        if not p.canonical or p.canonical not in sitemap:
            bad(f"canonical not in sitemap: {p.canonical}")
        if not p.description or len(p.description) > 160:
            bad(f"description length {len(p.description or '')}")
        if p.title in titles:
            bad(f"same title as {titles[p.title]}")
        titles[p.title] = name

    for url in sitemap:
        if not os.path.isfile(dist_file(url[len(SITE):])):
            errors.append(f"sitemap.xml: {url} does not exist")

    print("\n".join(errors) or f"OK: {len(pages)} pages, {len(sitemap)} sitemap URLs")
    return bool(errors)


if __name__ == "__main__":
    sys.exit(main())
