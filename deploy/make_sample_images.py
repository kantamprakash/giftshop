#!/usr/bin/env python3
"""Generates the sample product/kit illustrations in frontend/public/samples/.

These are placeholders until real product photos are uploaded through /admin.
Run: python3 deploy/make_sample_images.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "frontend" / "public" / "samples"

INK, INK2, MARIGOLD, CREAM, SAND = "#13293d", "#2a4560", "#e8a33d", "#fbf7f0", "#f1e8da"

DEFS = f"""<defs>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.4" fill="{MARIGOLD}" opacity=".35"/></pattern>
<linearGradient id="steel" x1="0" x2="1"><stop offset="0" stop-color="#b9c3cc"/><stop offset=".35" stop-color="#eef2f5"/><stop offset=".7" stop-color="#a7b2bd"/><stop offset="1" stop-color="#cfd7de"/></linearGradient>
<linearGradient id="dark" x1="0" x2="1"><stop offset="0" stop-color="#18222b"/><stop offset=".4" stop-color="#3a4752"/><stop offset="1" stop-color="#1c252e"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d39a62"/><stop offset="1" stop-color="#a96c3a"/></linearGradient>
<linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#b8892b"/><stop offset=".5" stop-color="#f1d27a"/><stop offset="1" stop-color="#b8892b"/></linearGradient>
<pattern id="jute" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#d6b88a"/><path d="M0 3h6M3 0v6" stroke="#c4a372" stroke-width="1"/></pattern>
<pattern id="wicker" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#b07a45"/><path d="M0 5q3.5-4 7 0t7 0" stroke="#8a5a2e" stroke-width="2" fill="none"/></pattern>
</defs>"""


def frame(inner: str, shadow_w: int = 110) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" font-family="Helvetica, Arial, sans-serif">
{DEFS}
<rect width="400" height="300" fill="{SAND}"/><rect width="400" height="300" fill="url(#dots)"/>
<ellipse cx="200" cy="264" rx="{shadow_w}" ry="11" fill="{INK}" opacity=".13"/>
{inner}
<text x="390" y="292" text-anchor="end" font-size="10" fill="#5b6b7a" opacity=".75">Sample image</text>
</svg>"""


def logo(cx, cy, r=14, bg=MARIGOLD, fg=INK) -> str:
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{bg}"/>'
            f'<text x="{cx}" y="{cy + r * 0.2}" text-anchor="middle" font-size="{r * 0.55:.1f}" '
            f'font-weight="700" fill="{fg}" letter-spacing=".5">LOGO</text>')


def g(inner, x=0, y=0, s=1.0, rot=0):
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">{inner}</g>'


# ---------- items (drawn around their own origin) ----------

def bottle(name="Arun", body="url(#steel)", cap="#2b3640", led=False):
    # 60 wide, 222 tall, origin top-left
    lid = (f'<rect x="8" y="0" width="44" height="30" rx="5" fill="{cap}"/>'
           f'<rect x="15" y="8" width="30" height="13" rx="3" fill="#0b1a22"/>'
           f'<text x="30" y="18.5" text-anchor="middle" font-size="10" font-weight="700" fill="#5ee6ff">45°C</text>'
           if led else f'<rect x="12" y="0" width="36" height="26" rx="5" fill="{cap}"/>')
    return (lid + '<rect x="9" y="25" width="42" height="10" fill="#c9d1d8"/>'
            f'<rect x="0" y="33" width="60" height="189" rx="16" fill="{body}"/>'
            '<rect x="10" y="48" width="6" height="150" rx="3" fill="#fff" opacity=".45"/>'
            + logo(30, 110, 13)
            + (f'<text x="30" y="148" text-anchor="middle" font-size="11" font-style="italic" fill="{INK}" opacity=".8">{name}</text>' if name else ""))


def mug(body="#ffffff", band=MARIGOLD):
    return (f'<path d="M110 30h16a32 32 0 0 1 0 64h-16" fill="none" stroke="{body}" stroke-width="14"/>'
            f'<rect x="0" y="0" width="118" height="140" rx="12" fill="{body}"/>'
            f'<rect x="0" y="0" width="118" height="12" rx="6" fill="#e6e1d8"/>'
            f'<rect x="0" y="108" width="118" height="12" fill="{band}"/>'
            + logo(59, 62, 20)
            + '<rect x="92" y="18" width="10" height="86" rx="5" fill="#000" opacity=".05"/>')


def steam():
    return ''.join(f'<path d="M{x} 0q-10 -14 0 -28t0 -28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>' for x in (0, 22, 44))


def diary(cover=INK, band=MARIGOLD, emboss="#1f3a55", w=150, h=200):
    return (f'<rect x="6" y="4" width="{w}" height="{h}" rx="6" fill="{CREAM}"/>'
            f'<rect x="0" y="0" width="{w}" height="{h}" rx="6" fill="{cover}"/>'
            f'<rect x="0" y="0" width="16" height="{h}" rx="6" fill="#000" opacity=".22"/>'
            f'<rect x="{w - 28}" y="0" width="9" height="{h}" fill="{band}"/>'
            f'<path d="M{w * 0.45} {h} v26 l7 -7 l7 7 v-26" fill="#b8322a"/>'
            f'<circle cx="{w * 0.48}" cy="{h * 0.42}" r="24" fill="{emboss}"/>'
            f'<text x="{w * 0.48}" y="{h * 0.42 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="{SAND}" opacity=".85">LOGO</text>'
            f'<rect x="{w * 0.25}" y="{h * 0.62}" width="{w * 0.46}" height="5" rx="2" fill="{emboss}"/>')


def pen(body="url(#dark)", clip="#cfd7de", w=230):
    return (f'<path d="M0 7 L22 0 V14 Z" fill="#8a96a2"/>'
            f'<rect x="20" y="0" width="{w}" height="14" rx="7" fill="{body}"/>'
            f'<rect x="{w - 70}" y="-4" width="64" height="6" rx="3" fill="{clip}"/>'
            f'<rect x="{w * 0.38}" y="0" width="5" height="14" fill="{clip}"/>'
            f'<text x="{w * 0.62}" y="10.5" font-size="8" font-weight="700" fill="{clip}" letter-spacing="1">LOGO</text>')


def card(text="Welcome!", w=110, h=74):
    return (f'<rect width="{w}" height="{h}" rx="6" fill="#fff"/>'
            f'<rect x="8" y="8" width="{w - 16}" height="{h - 16}" rx="3" fill="none" stroke="{MARIGOLD}" stroke-width="1.5"/>'
            f'<text x="{w / 2}" y="{h / 2 + 6}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="17" fill="{INK}">{text}</text>')


def notebook():
    return (f'<rect x="5" y="4" width="120" height="160" rx="5" fill="{CREAM}"/>'
            f'<rect width="120" height="160" rx="5" fill="{MARIGOLD}"/>'
            + ''.join(f'<circle cx="9" cy="{y}" r="3" fill="{CREAM}"/>' for y in range(14, 160, 16))
            + logo(64, 64, 22, bg=INK, fg=MARIGOLD))


def box_open(back, front, inner, label="", label_fill=MARIGOLD, x=70, w=260, top=150, h=110):
    return (f'<rect x="{x - 8}" y="{top - 26}" width="{w + 16}" height="34" rx="4" fill="{back}"/>'
            + inner
            + f'<rect x="{x}" y="{top}" width="{w}" height="{h}" rx="6" fill="{front}"/>'
            + (f'<text x="{x + w / 2}" y="{top + h / 2 + 8}" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-style="italic" fill="{label_fill}">{label}</text>' if label else ""))


# ---------- images ----------

IMAGES = {}

IMAGES["insulated-steel-bottle"] = frame(g(bottle(), 170, 40), 60)
IMAGES["temperature-display-bottle"] = frame(g(bottle(name="", body="url(#dark)", cap="#11181f", led=True), 170, 40), 60)
IMAGES["ceramic-coffee-mug"] = frame(g(steam(), 182, 108) + g(mug(), 130, 120), 95)
IMAGES["hardbound-diary"] = frame(g(diary(), 125, 40), 95)
IMAGES["metal-pen"] = frame(g(pen(), 75, 190, 1.15, -22), 120)
IMAGES["id-card-holder-lanyard"] = frame(
    f'<path d="M140 -5 L196 150 M262 -5 L206 150" stroke="{MARIGOLD}" stroke-width="20" stroke-linecap="square"/>'
    f'<text font-size="9" font-weight="700" fill="{INK}" transform="translate(150 30) rotate(70)">LOGO • LOGO</text>'
    f'<text font-size="9" font-weight="700" fill="{INK}" transform="translate(246 18) rotate(110)">LOGO • LOGO</text>'
    '<rect x="188" y="140" width="26" height="22" rx="4" fill="url(#steel)"/>'
    '<rect x="140" y="158" width="122" height="98" rx="8" fill="#fff" stroke="#c7d0d8" stroke-width="2"/>'
    f'<rect x="140" y="158" width="122" height="24" rx="8" fill="{INK}"/>' + logo(158, 170, 9)
    + '<circle cx="168" cy="210" r="16" fill="#d9dee3"/><circle cx="168" cy="205" r="6" fill="#b3bcc5"/>'
    f'<rect x="192" y="198" width="56" height="7" rx="3" fill="{INK}"/><rect x="192" y="212" width="40" height="6" rx="3" fill="#b3bcc5"/>'
    '<rect x="154" y="236" width="94" height="8" rx="2" fill="#e5e9ec"/>', 70)
IMAGES["wooden-desk-organizer"] = frame(
    '<rect x="128" y="70" width="10" height="100" rx="3" fill="#2a4560" transform="rotate(-8 133 170)"/>'
    f'<rect x="146" y="60" width="10" height="110" rx="3" fill="{MARIGOLD}" transform="rotate(4 151 170)"/>'
    '<rect x="162" y="78" width="10" height="92" rx="3" fill="#b8322a" transform="rotate(10 167 170)"/>'
    '<rect x="232" y="62" width="62" height="118" rx="9" fill="#1c252e" transform="rotate(-12 263 180)"/>'
    '<rect x="238" y="70" width="50" height="100" rx="5" fill="#4b6a88" transform="rotate(-12 263 180)"/>'
    '<rect x="105" y="150" width="200" height="108" rx="8" fill="url(#wood)"/>'
    '<path d="M110 172h190M110 200h190" stroke="#8f5a2e" stroke-width="1" opacity=".35"/>'
    '<circle cx="205" cy="208" r="22" fill="none" stroke="#7a4a22" stroke-width="2"/>'
    '<text x="205" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#7a4a22">LOGO</text>', 110)
IMAGES["acrylic-nameplate"] = frame(
    '<rect x="95" y="232" width="210" height="26" rx="4" fill="#d2d9df"/>'
    '<path d="M110 236 L290 236 L278 96 L122 96 Z" fill="#ffffff" opacity=".6" stroke="#aebac5" stroke-width="2"/>'
    '<path d="M130 104 L150 104 L136 228 L118 228 Z" fill="#fff" opacity=".6"/>'
    + logo(200, 130, 18)
    + f'<text x="200" y="182" text-anchor="middle" font-size="20" font-weight="700" fill="{INK}">Priya Raman</text>'
    '<text x="200" y="204" text-anchor="middle" font-size="13" fill="#5b6b7a">HR Manager</text>', 115)
IMAGES["logo-mousepad"] = frame(
    f'<rect x="80" y="70" width="240" height="180" rx="18" fill="{INK}"/>'
    f'<rect x="90" y="80" width="220" height="160" rx="12" fill="none" stroke="{MARIGOLD}" stroke-width="2" stroke-dasharray="2 6"/>'
    + logo(150, 160, 30)
    + '<path d="M236 118 q30 0 30 40 v34 q0 26 -30 26 q-30 0 -30 -26 v-34 q0 -40 30 -40z" fill="#eef2f5"/>'
    '<path d="M236 118 v40 M206 158 h60" stroke="#b3bcc5" stroke-width="2"/>', 130)
IMAGES["jute-tote-bag"] = frame(
    '<path d="M160 120 C160 40 240 40 240 120" fill="none" stroke="#a9875a" stroke-width="10"/>'
    '<path d="M120 112 L280 112 L292 258 L108 258 Z" fill="url(#jute)"/>'
    '<path d="M120 112 L280 112 L281 124 L119 124 Z" fill="#b8996a"/>'
    + logo(200, 178, 34, bg=INK, fg="#d6b88a")
    + f'<text x="200" y="238" text-anchor="middle" font-size="14" font-weight="700" fill="{INK}">YOUR BRAND</text>', 100)
IMAGES["laptop-backpack"] = frame(
    '<path d="M180 48 q20 -22 40 0" fill="none" stroke="#1c2d40" stroke-width="8"/>'
    f'<rect x="125" y="52" width="150" height="208" rx="34" fill="{INK2}"/>'
    f'<rect x="125" y="52" width="150" height="60" rx="34" fill="{INK}"/>'
    '<path d="M138 98 h124" stroke="#8a96a2" stroke-width="3" stroke-dasharray="3 3"/>'
    f'<rect x="148" y="150" width="104" height="92" rx="18" fill="{INK}"/>'
    '<path d="M160 170 h80" stroke="#8a96a2" stroke-width="3" stroke-dasharray="3 3"/>'
    + logo(200, 206, 20), 90)
IMAGES["logo-tshirt"] = frame(
    f'<path d="M168 52 L110 80 L88 132 L128 148 L138 126 V260 H262 V126 L272 148 L312 132 L290 80 L232 52 Q200 82 168 52 Z" fill="{INK}"/>'
    f'<path d="M168 52 Q200 82 232 52" fill="none" stroke="{MARIGOLD}" stroke-width="5"/>'
    + logo(232, 118, 16), 95)
IMAGES["metal-keychain"] = frame(
    '<circle cx="200" cy="78" r="30" fill="none" stroke="url(#steel)" stroke-width="7"/>'
    '<rect x="193" y="104" width="14" height="26" rx="7" fill="none" stroke="#a7b2bd" stroke-width="5"/>'
    '<rect x="148" y="126" width="104" height="128" rx="16" fill="url(#steel)"/>'
    '<circle cx="200" cy="140" r="6" fill="#8a96a2"/>'
    '<circle cx="200" cy="192" r="28" fill="none" stroke="#6b7782" stroke-width="2"/>'
    '<text x="200" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="#5b6773">LOGO</text>'
    '<text x="200" y="240" text-anchor="middle" font-size="11" font-style="italic" fill="#5b6773">Arun</text>', 70)
IMAGES["wireless-charger-pad"] = frame(
    '<ellipse cx="200" cy="200" rx="120" ry="52" fill="#11181f"/>'
    '<ellipse cx="200" cy="190" rx="120" ry="52" fill="url(#dark)"/>'
    '<ellipse cx="200" cy="190" rx="92" ry="38" fill="none" stroke="#5ee6ff" stroke-width="3" opacity=".8"/>'
    '<ellipse cx="200" cy="190" rx="34" ry="15" fill="#cfd7de"/>'
    f'<text x="200" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="{INK}">LOGO</text>', 125)

# Kits
IMAGES["starter-welcome-kit"] = frame(box_open(
    "#c9a678", "#d9b98c",
    g(notebook(), 92, 40, 0.8) + g(mug(), 196, 70, 0.62) + g(pen(w=150), 150, 132, 0.9, -8) + g(card(), 228, 116, 0.8),
    label="Welcome to the team", label_fill=INK), 150)
IMAGES["premium-welcome-kit"] = frame(box_open(
    "#0e1f2f", INK,
    g(bottle(name=""), 100, 20, 0.62) + g(diary(cover=INK2, band=MARIGOLD, emboss="#3c5a78"), 150, 46, 0.62)
    + g(pen(body="url(#steel)", clip=INK, w=120), 252, 64, 0.85, 70),
    label="Welcome, Arun"), 150)
IMAGES["executive-gift-box"] = frame(
    '<rect x="58" y="40" width="284" height="96" rx="6" fill="#0b141c" transform="rotate(-6 200 136)"/>'
    '<rect x="58" y="96" width="284" height="10" fill="url(#gold)" transform="rotate(-6 200 136)"/>'
    + box_open("#0b141c", "#16212b",
               g(bottle(name="", body="url(#dark)", cap="#11181f", led=True), 104, 34, 0.56)
               + g(diary(cover="#6b4226", band="url(#gold)", emboss="#57351d"), 152, 58, 0.58)
               + g(pen(body="url(#gold)", clip=INK, w=120), 252, 72, 0.85, 70),
               label="Thank you", label_fill="#e2c26a")
    + '<rect x="70" y="150" width="260" height="6" fill="url(#gold)"/>', 150)
IMAGES["diwali-corporate-hamper"] = frame(
    '<path d="M110 150 C110 70 290 70 290 150" fill="none" stroke="#8a5a2e" stroke-width="10"/>'
    + '<rect x="118" y="96" width="96" height="66" rx="6" fill="#b8322a"/>'
      '<rect x="160" y="96" width="12" height="66" fill="url(#gold)"/>'
      '<rect x="118" y="122" width="96" height="10" fill="url(#gold)"/>'
    + g(mug(body="#fff", band="#b8322a"), 222, 98, 0.5)
    + ''.join(f'<path d="M{x} 138 q16 18 32 0 z" fill="#c0703a"/><path d="M{x + 16} 135 q-6 -10 0 -20 q6 10 0 20z" fill="#ffb648"/>' for x in (108, 252))
    + '<path d="M100 150 H300 L284 258 H116 Z" fill="url(#wicker)"/>'
      '<rect x="96" y="144" width="208" height="14" rx="6" fill="#8a5a2e"/>'
    + g(card("Happy Diwali", 120, 52), 140, 186), 130)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for slug, svg in IMAGES.items():
        (OUT / f"{slug}.svg").write_text(svg)
    print(f"wrote {len(IMAGES)} images to {OUT}")


if __name__ == "__main__":
    main()
