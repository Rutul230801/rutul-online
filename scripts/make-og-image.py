"""Generate public/og.png (1200x630) — the social/link preview image.

Run after `npm install` (uses the Geist TTFs shipped in node_modules/geist):
    python scripts/make-og-image.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "node_modules" / "geist" / "dist" / "fonts" / "geist-sans"
OUT = ROOT / "public" / "og.png"

BG, INK, SOFT, MUTE = "#FAFAF7", "#16181D", "#3A3E46", "#5A5F69"
ACCENT, LINE = "#2E4FA3", "#E6E4DE"


def font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / f"Geist-{weight}.ttf"), size)


img = Image.new("RGB", (1200, 630), BG)
d = ImageDraw.Draw(img)

# Monogram + domain
d.rounded_rectangle((80, 72, 144, 136), radius=14, fill=INK)
d.text((112, 104), "RP", font=font("SemiBold", 24), fill=BG, anchor="mm")
d.text((168, 104), "rutul.online", font=font("Regular", 30), fill=SOFT, anchor="lm")

# Name, role, line
d.text((80, 250), "Rutul Patel", font=font("Bold", 88), fill=INK, anchor="ls")
d.text((80, 318), "AI Engineer & Data Scientist", font=font("Medium", 42), fill=ACCENT, anchor="ls")
d.text((80, 372), "Production GenAI, RAG, AI agents and ML — with case studies and results.",
       font=font("Regular", 27), fill=MUTE, anchor="ls")

# Results
d.line((80, 452, 1120, 452), fill=LINE, width=2)
x = 80
for value, label in [("40%", "AI call conversion"), ("91→96%", "monthly loan recovery"), ("~99%", "transaction tagging")]:
    d.text((x, 520), value, font=font("Bold", 48), fill=INK, anchor="ls")
    d.text((x, 556), label, font=font("Regular", 22), fill=MUTE, anchor="ls")
    x += 330

img.save(OUT, optimize=True)
print(f"wrote {OUT} ({OUT.stat().st_size // 1024} KB)")
