#!/usr/bin/env python3
"""
Builds the site's illustrations from Pablo Stanley's Humaaans (free library, CC0).

  python3 scripts/illustrations.py "D:/opensource/Flat Assets" public/illustrations

Every figure is recoloured into the AsclepXCare palette (slate blues, clinical teal,
white coats, one muted warm accent), skin tones are varied across the cast, and a few
people are composed from single pieces (head + body + bottom) the way the Humaaans
library stacks them: head at (82, 0), body at (22, 82), bottom at (0, 187) inside a
380 × 480 figure, offset by (40, 27).
"""
import re
import sys
from pathlib import Path

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else "Flat Assets")
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "public/illustrations")
OUT.mkdir(parents=True, exist_ok=True)

# Humaaans colour → AsclepXCare palette (design system 1.0 accents + a clinical teal).
PALETTE = {
    "#2B44FF": "#4A6F95", "#1F28CF": "#3D5B7C", "#2026A2": "#2F4A66", "#2F3676": "#263A50",
    "#5C63AB": "#6F8FAE", "#8991DC": "#A4BDD4", "#191847": "#1B2B3C",
    "#FF4133": "#D9826C", "#DB2721": "#B8654F",          # red → muted coral (the one warm accent)
    "#FF9B21": "#E2B066", "#E87613": "#C99141",          # orange → muted amber
    "#89C5CC": "#8CC4C3", "#69A1AC": "#5F9C9E",          # teal stays clinical
}
SCRUBS = {"#FF4133": "#7DB8B4", "#DB2721": "#5F9C9E"}    # turn red trousers into teal scrubs
SKINS = {  # (base, shadow) replacing Humaaans' default #B28B67 / #997659
    "light": ("#E7BFA0", "#CFA383"),
    "medium": ("#B28B67", "#997659"),
    "tan": ("#A0714F", "#86593B"),
    "deep": ("#6E4630", "#573522"),
}


def inner(path: Path) -> str:
    s = path.read_text(encoding="utf-8")
    s = re.sub(r"<\?xml.*?\?>|<!--.*?-->|<title>.*?</title>|<desc>.*?</desc>", "", s, flags=re.S)
    s = s[s.index(">", s.index("<svg")) + 1 : s.rindex("</svg>")]
    s = re.sub(r'\sxmlns(:\w+)?="[^"]*"', "", s)
    # Sketch exports masks that point at <defs> by id; give every inclusion its own ids.
    global _n
    _n += 1
    p = f"i{_n}-"
    s = re.sub(r'\sid="([^"]*)"', lambda m: f' id="{p}{re.sub(r"[^A-Za-z0-9_-]", "-", m.group(1))}"', s)
    s = re.sub(r'(?:xlink:)?href="#([^"]*)"', lambda m: f'href="#{p}{re.sub(r"[^A-Za-z0-9_-]", "-", m.group(1))}"', s)
    s = re.sub(r"url\(#([^)]*)\)", lambda m: f"url(#{p}{re.sub(r'[^A-Za-z0-9_-]', '-', m.group(1))})", s)
    return re.sub(r"\n\s*", "", s).strip()


_n = 0


def recolor(s: str, extra: dict | None = None, skin: str = "medium") -> str:
    mapping = {**PALETTE, **(extra or {})}
    base, shade = SKINS[skin]
    mapping.update({"#B28B67": base, "#997659": shade})
    pattern = re.compile("|".join(re.escape(k) for k in mapping), re.I)
    return pattern.sub(lambda m: mapping[m.group(0).upper()], s)


def human(name: str, **kw) -> str:
    return recolor(inner(SRC / "Humaaans" / f"{name}.svg"), **kw)


def piece(rel: str) -> str:
    return inner(SRC / "Single Pieces" / rel)


def compose(head: str, body: str, bottom: str, **kw) -> str:
    g = (
        '<g transform="translate(40 27)">'
        f'<g transform="translate(82 0)">{piece(f"Head/Front/{head}.svg")}</g>'
        f'<g transform="translate(0 187)">{piece(f"Bottom/{bottom}.svg")}</g>'
        f'<g transform="translate(22 82)">{piece(f"Body/{body}.svg")}</g>'
        "</g>"
    )
    return recolor(g, **kw)


def scene(name: str) -> str:
    return recolor(inner(SRC / "Single Pieces" / "Scene" / f"{name}.svg"))


def place(fig: str, x: float, y: float, scale: float = 1.0, flip: bool = False) -> str:
    if flip:
        return f'<g transform="translate({x + 380 * scale} {y}) scale({-scale} {scale})">{fig}</g>'
    return f'<g transform="translate({x} {y}) scale({scale})">{fig}</g>'


# Tight crops, measured once with getBBox(). Team figures all get a 470-unit-tall box that
# ends at their own floor, so at the same CSS height they share one scale and one ground line.
CROP = {
    "team-provider": (60, -17, 252), "team-nurse": (20, 10, 345), "team-coordinator": (105, 1, 243),
    "team-billing": (92, -9, 224), "team-caregiver": (48, 0, 321), "team-patient": (30, -91, 282),
    "patient-home": (10, 0, 710, 620), "start-demo": (-6, 40, 712, 580), "start-enroll": (16, 0, 724, 676),
    "start-lock": (10, 0, 710, 620), "start-setup": (4, 50, 698, 600), "faq-reader": (30, 44, 276, 340),
    "cta-team": (32, 10, 727, 474),
}


def write(name: str, content: str, w: int, h: int, label: str) -> None:
    c = CROP.get(name)
    if c and len(c) == 3:
        x, y, w = c
        h = 470
    elif c:
        x, y, w, h = c
    else:
        x = y = 0
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-label="{label}"><g fill="none" fill-rule="evenodd">{content}</g></svg>\n'
    )
    (OUT / f"{name}.svg").write_text(svg, encoding="utf-8")


# ---------------- the care team (scale figures, one per role) ----------------
team = {
    "team-provider": (human("standing-11", skin="tan"), False, "A provider in a white coat"),
    "team-nurse": (human("standing-14", extra=SCRUBS, skin="medium"), False, "A nurse in a white coat and teal scrubs"),
    "team-coordinator": (human("standing-3", skin="deep"), False, "A care coordinator"),
    "team-billing": (human("standing-12", skin="light"), False, "A billing specialist"),
    "team-caregiver": (human("standing-1", skin="light"), True, "A family caregiver"),
    "team-patient": (human("sitting-3", skin="tan"), False, "A patient in a wheelchair"),
}
for name, (fig, flip, label) in team.items():
    write(name, place(fig, 0, 0, 1, flip), 380, 480, label)

# ---------------- portal: a patient at home ----------------
write(
    "patient-home",
    scene("Home") + place(human("sitting-7", skin="deep"), 120, 190, 1.0),
    740, 680, "A patient in a wheelchair at home",
)

# ---------------- getting started vignettes ----------------
write(
    "start-demo",
    scene("Wireframe") + place(human("sitting-2", skin="tan"), -40, 205, 0.95),
    740, 680, "Someone looking through the product's screens",
)
presenter = compose("Hijab2", "Pointing Up", "Standing/Skirt", skin="medium")
write(
    "start-setup",
    scene("Whiteboard") + place(presenter, -30, 190, 1.0),
    740, 680, "A practice manager planning roles and queues at a whiteboard",
)
write(
    "start-enroll",
    scene("Plants")
    + place(human("standing-17", skin="deep"), 10, 190, 1.0)
    + place(human("standing-7", skin="light"), 330, 190, 1.0, flip=True),
    740, 680, "A clinician enrolling a pregnant patient",
)
write(
    "start-lock",
    scene("Home") + place(human("sitting-6", skin="light"), 200, 180, 1.0),
    740, 680, "A care manager at ease at month end",
)

# ---------------- FAQ and closing call to action ----------------
write("faq-reader", place(human("sitting-5", skin="tan"), 0, 0, 1), 380, 480, "A practice manager reading")
nurse_scrubs = compose("Pony", "Lab Coat", "Standing/Skinny Jeans", extra={"#2B44FF": "#7DB8B4", "#1F28CF": "#5F9C9E"}, skin="tan")
write(
    "cta-team",
    place(human("standing-17", skin="medium"), 0, 0, 1)
    + place(nurse_scrubs, 210, 0, 1)
    + place(human("standing-19", skin="deep"), 420, 0, 1),
    800, 480, "A provider, a nurse and a patient walking together",
)
print("wrote", len(list(OUT.glob("*.svg"))), "illustrations to", OUT)
