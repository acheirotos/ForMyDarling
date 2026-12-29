#!/usr/bin/env python3
"""Generate the app icons (192 / 512 / maskable / apple-touch / favicon) with PIL."""
from PIL import Image, ImageDraw, ImageFilter
import math, pathlib

OUT = pathlib.Path(__file__).parent / "assets/icons"
OUT.mkdir(parents=True, exist_ok=True)
S = 1024  # supersample

def lerp(a, b, t): return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))

DEEP = (23, 11, 19)
WINE = (100, 27, 53)
ROSE = (216, 143, 165)
BLUSH = (244, 198, 212)
IVORY = (255, 246, 240)
GOLD = (216, 183, 122)

def background(radius_ratio=0.22):
    """Midnight→wine vertical wash with a warm bloom, optionally rounded."""
    img = Image.new("RGBA", (S, S), DEEP + (255,))
    d = ImageDraw.Draw(img)
    for y in range(S):
        t = y / S
        d.line([(0, y), (S, y)], fill=lerp(WINE, DEEP, min(1, t * 1.25)) + (255,))
    # warm bloom top-left
    bloom = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bloom)
    bd.ellipse([-S*0.35, -S*0.45, S*0.85, S*0.6], fill=(150, 45, 85, 150))
    bloom = bloom.filter(ImageFilter.GaussianBlur(S//7))
    img = Image.alpha_composite(img, bloom)
    if radius_ratio:
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, S-1, S-1], radius=int(S*radius_ratio), fill=255)
        img.putalpha(mask)
    return img

def heart_path(cx, cy, w, h):
    pts = []
    for i in range(361):
        a = math.radians(i)
        x = 16 * math.sin(a) ** 3
        y = 13 * math.cos(a) - 5 * math.cos(2*a) - 2 * math.cos(3*a) - math.cos(4*a)
        pts.append((cx + x * w / 32, cy - y * h / 32))
    return pts

def draw_icon(radius_ratio=0.22, scale=1.0):
    img = background(radius_ratio)
    layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    w = S * 0.58 * scale
    h = S * 0.60 * scale
    cx, cy = S/2, S/2 + S*0.02

    # outer glow
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(glow).polygon(heart_path(cx, cy, w*1.14, h*1.14), fill=(244, 198, 212, 130))
    glow = glow.filter(ImageFilter.GaussianBlur(S//16))
    img = Image.alpha_composite(img, glow)

    # glass heart: vertical gradient through a mask
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).polygon(heart_path(cx, cy, w, h), fill=255)
    grad = Image.new("RGBA", (S, S))
    gd = ImageDraw.Draw(grad)
    top, bot = IVORY, ROSE
    for y in range(S):
        t = min(1, max(0, (y - (cy - h/2)) / (h * 1.1)))
        gd.line([(0, y), (S, y)], fill=lerp(top, bot, t) + (255,))
    img.paste(grad, (0, 0), mask)

    # rim + specular
    d = ImageDraw.Draw(img)
    d.line(heart_path(cx, cy, w, h) + [heart_path(cx, cy, w, h)[0]],
           fill=(255, 255, 255, 190), width=max(2, S//240), joint="curve")
    spec = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(spec).ellipse([cx - w*0.30, cy - h*0.34, cx - w*0.06, cy - h*0.02],
                                 fill=(255, 255, 255, 190))
    spec = spec.filter(ImageFilter.GaussianBlur(S//90))
    # keep the highlight inside the glass
    inner = Image.new("L", (S, S), 0)
    ImageDraw.Draw(inner).polygon(heart_path(cx, cy, w*0.98, h*0.98), fill=255)
    img.paste(Image.alpha_composite(img.convert("RGBA"), spec), (0, 0), inner)

    # champagne ring, inset (not on maskable — it would be clipped)
    if radius_ratio:
        ring = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        ImageDraw.Draw(ring).rounded_rectangle([S*0.055, S*0.055, S*0.945, S*0.945],
                                               radius=int(S*radius_ratio*0.86),
                                               outline=GOLD + (110,), width=max(2, S//210))
        img = Image.alpha_composite(img, ring)
    return img

def save(img, name, size, bg=None):
    out = img.resize((size, size), Image.LANCZOS)
    if bg:  # flatten transparency onto brand colour (apple/ favicon)
        flat = Image.new("RGB", (size, size), bg)
        flat.paste(out, (0, 0), out)
        out = flat
    path = OUT / name
    out.save(path, optimize=True)
    print(f"  {name:<26} {size}×{size}  {path.stat().st_size//1024 or 1} KB")

if __name__ == "__main__":
    rounded = draw_icon()
    full    = draw_icon(radius_ratio=0, scale=0.72)   # maskable: art inside the safe circle
    print("writing icons →", OUT)
    save(rounded, "icon-192.png", 192)
    save(rounded, "icon-512.png", 512)
    save(rounded, "icon-512-full.png", 512)
    save(full,    "maskable-512.png", 512)
    save(rounded, "apple-touch-icon.png", 180, bg=DEEP)
    save(rounded, "favicon-32.png", 32, bg=DEEP)
    save(rounded, "favicon-16.png", 16, bg=DEEP)
