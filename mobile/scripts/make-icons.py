"""Icônes et écrans de lancement Android / iOS : l'haltère en points de Coach Live."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROWS = ["..#.......#..", ".##.......##.", ".##.......##.", "###ooooooo###", ".##.......##.", ".##.......##.", "..#.......#.."]
BG, INK, ACC = "#000000", "#f4f3f1", "#e2582f"
root = Path(__file__).resolve().parent.parent
res, ios = root / "android/app/src/main/res", root / "ios/App/App/Assets.xcassets"

def art(size, width, bg=BG, radius=0.0):
    s = 4 if size <= 1100 else 1
    n = size * s
    im = Image.new("RGBA", (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if bg and radius: d.rounded_rectangle((0, 0, n - 1, n - 1), radius=n * radius, fill=bg)
    elif bg: d.rectangle((0, 0, n, n), fill=bg)
    p = n * width / 13; r = p * .42; x0, y0 = (n - 12 * p) / 2, (n - 6 * p) / 2
    for j, row in enumerate(ROWS):
        for i, c in enumerate(row):
            if c != ".":
                x, y = x0 + i * p, y0 + j * p
                d.ellipse((x - r, y - r, x + r, y + r), fill=ACC if c == "o" else INK)
    return im if s == 1 else im.resize((size, size), Image.LANCZOS)

for dens, k in {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}.items():
    d = res / f"mipmap-{dens}"
    art(int(48 * k), .78, radius=.22).save(d / "ic_launcher.png")
    art(int(48 * k), .70, radius=.5).save(d / "ic_launcher_round.png")
    art(int(108 * k), .46, bg=None).save(d / "ic_launcher_foreground.png")      # zone sûre : 66 dp sur 108
(res / "drawable-xxhdpi").mkdir(exist_ok=True)
art(864, .46, bg=None).save(res / "drawable-xxhdpi/ic_splash.png")              # 288 dp, visible dans un cercle de 192
art(1024, .74).convert("RGB").save(ios / "AppIcon.appiconset/AppIcon-512@2x.png")
sp = art(2732, .16).convert("RGB")
for f in ("splash-2732x2732.png", "splash-2732x2732-1.png", "splash-2732x2732-2.png"):
    sp.save(ios / "Splash.imageset" / f, optimize=True)
print("icônes ok")
