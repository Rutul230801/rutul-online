"""Generate per-project Open Graph images and PNG favicons/app icons.

Run after `npm install` (uses the Geist TTFs shipped in node_modules/geist):
    python scripts/make-assets.py
"""
from pathlib import Path
import textwrap

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "node_modules" / "geist" / "dist" / "fonts" / "geist-sans"
PUBLIC = ROOT / "public"
OG_DIR = PUBLIC / "og"

BG, INK, SOFT, MUTE = "#FAFAF7", "#16181D", "#3A3E46", "#5A5F69"
ACCENT, LINE = "#2E4FA3", "#E6E4DE"

PROJECTS = [
    {
        "slug": "multilingual-real-estate-ai-assistant",
        "kicker": "RAG & AI AGENTS · REAL ESTATE",
        "title": "Multilingual real estate AI assistant & admin copilot",
        "metric": "EN · PL · TH",
        "metric_label": "one grounded assistant, three languages",
    },
    {
        "slug": "enterprise-ai-voice-calling-platform",
        "kicker": "AGENTIC VOICE AI · FINTECH",
        "title": "Enterprise AI voice calling platform",
        "metric": "40%",
        "metric_label": "conversion on connected loan-acceptance calls",
    },
    {
        "slug": "real-time-bank-statement-analyzer",
        "kicker": "ML CLASSIFICATION · UNDERWRITING",
        "title": "Real-time bank statement analyzer",
        "metric": "~99%",
        "metric_label": "transaction-tagging accuracy",
    },
    {
        "slug": "credit-risk-foir-capacity-engine",
        "kicker": "CREDIT RISK ML · FINTECH",
        "title": "Credit risk & FOIR capacity engine",
        "metric": "91→96%",
        "metric_label": "monthly recovery after models went live",
    },
    {
        "slug": "document-intelligence-fraud-detection",
        "kicker": "DOCUMENT AI & OCR · KYC",
        "title": "Document intelligence & fraud detection",
        "metric": "OCR + Forensics",
        "metric_label": "automated KYC & tampering checks",
    },
    {
        "slug": "football-match-analytics",
        "kicker": "COMPUTER VISION · SPORTS ANALYTICS",
        "title": "Football match analytics from video",
        "metric": "YOLO + ByteTrack",
        "metric_label": "automated player tracking & metrics",
    },
]


def font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / f"Geist-{weight}.ttf"), size)


def make_og_images() -> None:
    OG_DIR.mkdir(parents=True, exist_ok=True)
    for i, p in enumerate(PROJECTS, start=1):
        img = Image.new("RGB", (1200, 630), BG)
        d = ImageDraw.Draw(img)

        # Subtle architectural top border
        d.rectangle((0, 0, 1200, 8), fill=ACCENT)

        # Monogram + domain
        d.rounded_rectangle((80, 68, 140, 128), radius=14, fill=INK)
        d.text((110, 98), "RP", font=font("SemiBold", 22), fill=BG, anchor="mm")
        d.text((162, 98), "rutul.online", font=font("Regular", 28), fill=SOFT, anchor="lm")
        d.text((1120, 98), f"CASE STUDY {i:02d}", font=font("Medium", 20), fill=MUTE, anchor="rm")

        # Kicker & wrapped title
        d.text((80, 210), p["kicker"], font=font("Medium", 22), fill=ACCENT, anchor="ls")
        lines = textwrap.wrap(p["title"], width=28)[:3]
        y = 285
        for line in lines:
            d.text((80, y), line, font=font("Bold", 62), fill=INK, anchor="ls")
            y += 74

        # Bottom metric band
        d.line((80, 470, 1120, 470), fill=LINE, width=2)
        d.text((80, 540), p["metric"], font=font("Bold", 48), fill=INK, anchor="ls")
        d.text((80, 578), p["metric_label"], font=font("Regular", 24), fill=MUTE, anchor="ls")
        d.text((1120, 558), "Rutul Patel", font=font("Medium", 24), fill=SOFT, anchor="rm")

        out = OG_DIR / f"{p['slug']}.png"
        img.save(out, optimize=True)
        print(f"wrote {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")


def make_icon(size: int, out_name: str, radius_ratio: float = 0.22) -> None:
    # Render at 4x for crisp antialiasing
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    r = int(s * radius_ratio)
    d.rounded_rectangle((0, 0, s - 1, s - 1), radius=r, fill=INK)
    d.text((s // 2, s // 2 + int(s * 0.02)), "RP", font=font("SemiBold", int(s * 0.42)), fill=BG, anchor="mm")
    final = img.resize((size, size), Image.Resampling.LANCZOS)
    out = PUBLIC / out_name
    final.save(out, optimize=True)
    print(f"wrote {out.relative_to(ROOT)} ({size}x{size})")


if __name__ == "__main__":
    make_og_images()
    make_icon(32, "favicon-32x32.png")
    make_icon(180, "apple-touch-icon.png", radius_ratio=0.0)
    make_icon(192, "icon-192.png")
    make_icon(512, "icon-512.png")
