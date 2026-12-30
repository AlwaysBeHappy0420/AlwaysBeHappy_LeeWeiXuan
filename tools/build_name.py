"""Rebuild js/name.js: the outlines of the name in each language, without the dot.

Only needed if the name or its typeface changes. Run build_fonts.py first, which downloads the fonts.

    pip install fonttools uharfbuzz skia-pathops
    python tools/build_name.py

The dot of the i, and the first stroke of 方 inside 旋, are left out and their place is recorded in "dot":
that is where the character stands.
"""
import json
from pathlib import Path

import pathops
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "tools" / ".cache"
DOT = 78  # radius of the dot on 旋, in 1000 units per em


def black(name):
    """The heaviest weight of a variable font."""
    out = CACHE / f"{name}-900.ttf"
    if not out.exists():
        instantiateVariableFont(TTFont(CACHE / f"{name}.ttf"), {"wght": 900}).save(out)
    return out


def shape(path, text):
    font = hb.Font(hb.Face(hb.Blob.from_file_path(str(path))))
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True})
    return [(i.codepoint, p.x_advance) for i, p in zip(buf.glyph_infos, buf.glyph_positions)]


def outline(font, glyph):
    glyphs, path = font.getGlyphSet(), pathops.Path()
    glyphs[glyph].draw(path.getPen(glyphSet=glyphs))
    path.simplify()
    return path


def number(v):
    v = round(v, 1)
    return str(int(v)) if v == int(v) else str(v)


def svg(path, k):
    pen = SVGPathPen(None, ntos=number)
    path.draw(TransformPen(pen, (k, 0, 0, -k, 0, 0)))
    return pen.getCommands()


def box(x0, y0, x1, y1):
    path = pathops.Path()
    pen = path.getPen()
    pen.moveTo((x0, y0))
    for point in ((x1, y0), (x1, y1), (x0, y1)):
        pen.lineTo(point)
    pen.closePath()
    return path


def row(name, text):
    path = black(name)
    font = TTFont(path)
    k, x, glyphs, dot = 1000 / font["head"].unitsPerEm, 0, [], None
    for char, (gid, advance) in zip(text, shape(path, text)):
        if char != " ":
            p = outline(font, font.getGlyphName(gid))
            if char == "ı":
                c = max(outline(font, font.getBestCmap()[ord("i")]).contours, key=lambda c: c.bounds[1]).bounds
                dot = [x + (c[0] + c[2]) / 2 * k, -(c[1] + c[3]) / 2 * k, (c[2] - c[0]) / 2 * k]
            if char == "旋":
                # the top of the horizontal stroke, read at its far left; what rises above it there is the dot
                top = pathops.op(p, box(30, 500, 60, 900), pathops.PathOp.INTERSECTION).bounds[3]
                above = pathops.op(p, box(0, top, 470, 900), pathops.PathOp.INTERSECTION)
                c = min(above.contours, key=lambda c: c.bounds[0]).bounds
                p = pathops.op(p, box(0, top, c[2] + 2, 900), pathops.PathOp.DIFFERENCE)
                dot = [x + (c[0] + c[2]) / 2, -(top + DOT + 14), DOT]
            b = p.bounds
            glyphs.append({"c": "i" if char == "ı" else char, "x": round(x, 1), "d": svg(p, k), "l": round(b[0] * k), "r": round(b[2] * k)})
        x += advance * k
    return {"w": round(x), "g": glyphs, "dot": [round(v, 1) for v in dot] if dot else None}


name = {
    "en": {"wide": [row("Gabarito", "Lee Weı Xuan")], "tall": [row("Gabarito", w) for w in ("Lee", "Weı", "Xuan")]},  # tall: phones
    "zh": {"wide": [row("NotoSansSC", "李维旋")]},
    "hant": {"wide": [row("NotoSansTC", "李維旋")]},
    "jp": {"wide": [row("NotoSansJP", "李維旋")]},
}
(ROOT / "js/name.js").write_text(
    "/* The outlines of the name, made by tools/build_name.py. 1000 units per em, baseline at y = 0.\n"
    "   The dot is left out: the character in js/app.js plays it. */\n"
    "window.NAME = " + json.dumps(name, ensure_ascii=False, separators=(",", ":")) + ";\n", "utf-8")
