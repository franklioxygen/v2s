#!/usr/bin/env python3
"""Put a fingerprint of each website script and stylesheet into the pages that load it.

Browsers keep these files for a while. Without the fingerprint, a returning
visitor can get the new page with an old script or stylesheet, which breaks it.

Run it after changing anything in docs/css or docs/js: scripts/stamp_docs.py
"""

import hashlib
import pathlib
import re

DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"
REFERENCE = re.compile(r'(href|src)="((?:css|js)/[\w.-]+)(?:\?v=[0-9a-f]*)?"')


def stamp(match: re.Match) -> str:
    fingerprint = hashlib.sha256((DOCS / match[2]).read_bytes()).hexdigest()[:10]
    return f'{match[1]}="{match[2]}?v={fingerprint}"'


for page in sorted(DOCS.glob("*.html")):
    text = page.read_text(encoding="utf-8")
    stamped = REFERENCE.sub(stamp, text)
    if stamped != text:
        page.write_text(stamped, encoding="utf-8")
        print(f"stamped {page.name}")
