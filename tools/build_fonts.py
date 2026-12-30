"""Rebuild fonts/ with only the characters the site uses.

Run it after adding Chinese or Japanese text to js/i18n.js or js/cases.js:

    pip install fonttools brotli
    python tools/build_fonts.py

The full fonts (about 40 MB) are downloaded once into tools/.cache, which git ignores.
"""
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "tools" / ".cache"
SOURCE = "https://raw.githubusercontent.com/google/fonts/main/ofl/"
FONTS = {
    "Gabarito.ttf": "gabarito/Gabarito%5Bwght%5D.ttf",
    "NotoSansSC.ttf": "notosanssc/NotoSansSC%5Bwght%5D.ttf",
    "NotoSansTC.ttf": "notosanstc/NotoSansTC%5Bwght%5D.ttf",
    "NotoSansJP.ttf": "notosansjp/NotoSansJP%5Bwght%5D.ttf",
}
LATIN = "".join(map(chr, range(32, 127))) + "©×–—‘’“”…"
PUNCTUATION = "、。，・ー：；！？（）《》「」『』～–—…→"


def characters(text):
    return "".join(sorted({c for c in text if ord(c) > 0x2010 and c != "\u200b"}))


def text_of(lang):
    """All text of one language: its block in i18n.js, and its entries in cases.js."""
    i18n = (ROOT / "js/i18n.js").read_text("utf-8")
    block = re.search(r"\n  %s: \{(.*?)\n  \}," % lang, i18n, re.S).group(1)
    cases = (ROOT / "js/cases.js").read_text("utf-8")
    entries = re.findall(r'"%s": (\[.*?\]|"(?:[^"\\]|\\.)*")' % lang, cases, re.S)
    return re.sub(r"\\u200b", "", block) + "".join(entries)


def main():
    CACHE.mkdir(exist_ok=True)
    for name, path in FONTS.items():
        if not (CACHE / name).exists():
            print("downloading", name)
            urllib.request.urlretrieve(SOURCE + path, CACHE / name)
    jobs = {
        "latin": ("Gabarito.ttf", LATIN),
        "sc": ("NotoSansSC.ttf", characters(text_of("zh")) + PUNCTUATION),
        "tc": ("NotoSansTC.ttf", characters(text_of("hant")) + PUNCTUATION),
        "jp": ("NotoSansJP.ttf", characters(text_of("jp")) + PUNCTUATION),
        # the language buttons and the names of the Japanese documents, shown in every language
        "ui": ("NotoSansSC.ttf", "简繁日履歴書職務経"),
    }
    for out, (font, text) in jobs.items():
        target = ROOT / "fonts" / f"{out}.woff2"
        subprocess.run([sys.executable, "-m", "fontTools.subset", str(CACHE / font), f"--text={text}",
                        "--flavor=woff2", "--layout-features=*", f"--output-file={target}"],
                       check=True, stderr=subprocess.DEVNULL)
        print(f"{target.name:12} {len(set(text)):4} characters  {target.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
