#!/usr/bin/env python3
"""
Build a single-file version of Forever, My Darling.

    python3 build.py

Inlines style.css, config.js, script.js, the embedded webfonts and every
image (as base64 data URIs) into standalone.html — one file you can email,
AirDrop or upload anywhere.
"""
import base64, pathlib, re, sys

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / "standalone.html"

MIME = {".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}


def data_uri(path: pathlib.Path) -> str:
    mime = MIME.get(path.suffix.lower(), "application/octet-stream")
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


IMG_RE = re.compile(r"assets/(?:images|icons)/[\w\-]+\.(?:jpg|png|webp)")


def inline_images(text: str) -> str:
    def sub(m):
        rel = m.group(0)
        p = ROOT / rel
        return data_uri(p) if p.exists() else rel
    return IMG_RE.sub(sub, text)


html = (ROOT / "index.html").read_text(encoding="utf-8")
fonts = (ROOT / "assets/fonts/fonts-inline.css").read_text(encoding="utf-8")
css   = (ROOT / "style.css").read_text(encoding="utf-8")
config = inline_images((ROOT / "config.js").read_text(encoding="utf-8"))
script = (ROOT / "script.js").read_text(encoding="utf-8")

# PWA bits only mean something when served over http(s); the single file is for
# email / AirDrop / double-click, so the manifest link is dropped (the icons stay inlined)
html = html.replace('<link rel="manifest" href="manifest.webmanifest" />',
                    '<!-- single-file build: no manifest (open the folder over http for the installable PWA) -->')
html = html.replace('<link rel="stylesheet" href="assets/fonts/fonts-inline.css" />', "")
html = html.replace('<link rel="stylesheet" href="style.css" />',
                    "<style>\n" + fonts + "\n" + css + "\n</style>")
html = html.replace('<script src="config.js"></script>', "<script>\n" + config + "\n</script>")
html = html.replace('<script src="script.js"></script>', "<script>\n" + script + "\n</script>")
html = inline_images(html)

# the secret-room <audio> (if a voice note exists) is inlined too
for audio in ROOT.glob("assets/music/*.mp3"):
    html = html.replace(f"assets/music/{audio.name}", data_uri(audio))

OUT.write_text(html, encoding="utf-8")
print(f"✓ {OUT.name} — {len(html.encode())/1024:.0f} KB (single file, fully offline)")
