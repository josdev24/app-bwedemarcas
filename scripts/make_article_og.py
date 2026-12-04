"""Gera /frontend/public/og/<slug>.png (1200x630) para cada matéria em src/data/articles.js."""
import io
import re
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(__file__).resolve().parent / "fonts"
OUT = ROOT / "frontend/public/og"
NAVY, BLUE, CYAN, WHITE = (10, 31, 68), (37, 99, 235), (0, 194, 255), (255, 255, 255)
LABELS = {"marcas": "MARCAS", "negocios": "NEGÓCIOS", "mercado": "MERCADO"}
W, H = 1200, 630


def font(name, size, weight):
    f = ImageFont.truetype(str(FONTS / name), size)
    f.set_variation_by_axes([weight])
    return f


def mark(d, x, y, s):
    k = s / 32
    d.rounded_rectangle([x, y, x + s, y + s], radius=7 * k, fill=NAVY)
    d.rectangle([x + 8 * k, y + 6 * k, x + 12.5 * k, y + 26 * k], fill=WHITE)
    d.rectangle([x + 12.5 * k, y + 6 * k, x + 15.25 * k, y + 15.5 * k], fill=BLUE)
    d.pieslice([x + 10.5 * k, y + 6 * k, x + 20 * k, y + 15.5 * k], -90, 90, fill=BLUE)
    d.rectangle([x + 12.5 * k, y + 15.5 * k, x + 16.25 * k, y + 26 * k], fill=CYAN)
    d.pieslice([x + 11 * k, y + 15.5 * k, x + 21.5 * k, y + 26 * k], -90, 90, fill=CYAN)


def wrap(d, text, f, max_w):
    lines, cur = [], ""
    for word in text.split():
        test = f"{cur} {word}".strip()
        if d.textlength(test, font=f) <= max_w:
            cur = test
        else:
            lines.append(cur)
            cur = word
    return lines + [cur]


def cover(photo):
    r = max(W / photo.width, H / photo.height)
    photo = photo.resize((round(photo.width * r), round(photo.height * r)), Image.LANCZOS)
    left, top = (photo.width - W) // 2, (photo.height - H) // 2
    return photo.crop((left, top, left + W, top + H))


def overlay():
    grad = Image.new("L", (W, H))
    px = grad.load()
    for y in range(H):
        for x in range(W):
            px[x, y] = int(min(255, 70 + 185 * (y / H) ** 1.2 + 60 * (1 - x / W)))
    layer = Image.new("RGBA", (W, H), NAVY + (0,))
    layer.putalpha(grad)
    return layer


def render(a, shade):
    req = urllib.request.Request(a["image"], headers={"User-Agent": "Mozilla/5.0"})
    photo = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=30).read())).convert("RGB")
    img = Image.alpha_composite(cover(photo).convert("RGBA"), shade)
    d = ImageDraw.Draw(img)
    mark(d, 64, 56, 56)
    d.text((136, 66), "Bwe de Marcas", font=font("sg.ttf", 34, 700), fill=WHITE)

    size = 64
    while True:
        f = font("sg.ttf", size, 800)
        lines = wrap(d, a["title"], f, W - 140)
        if len(lines) <= 3 or size <= 44:
            break
        size -= 4
    lh = int(size * 1.1)
    y = H - 72 - lh * len(lines)
    d.rectangle([64, y - 46, 80, y - 30], fill=CYAN)
    d.text((96, y - 52), LABELS[a["category"]], font=font("jb.ttf", 22, 600), fill=WHITE)
    for line in lines:
        d.text((64, y), line, font=f, fill=WHITE)
        y += lh
    d.text((W - 64, 74), "bwedemarcas.com.br", font=font("jb.ttf", 18, 500), fill=(203, 213, 225), anchor="ra")
    OUT.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(OUT / f"{a['slug']}.jpg", quality=84, optimize=True, progressive=True)


def articles():
    src = (ROOT / "frontend/src/data/articles.js").read_text(encoding="utf-8").split("export const ARTICLES")[1]
    for block in src.split("slug: ")[1:]:
        yield {
            "slug": block.split('"')[1],
            "category": re.search(r'category: "(\w+)"', block).group(1),
            "title": re.search(r'title: "(.*?)",', block).group(1),
            "image": "https://images.unsplash.com/photo-%s?auto=format&fit=crop&w=1600&q=80" % re.search(r'img\("(.*?)"\)', block).group(1),
        }


if __name__ == "__main__":
    shade = overlay()
    for art in articles():
        render(art, shade)
        print("ok", art["slug"])
