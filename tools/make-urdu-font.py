"""
Cuts a small Urdu font for the text that appears on every page (the footer line and the language link),
so the full 240 KB Nastaliq only loads on the Urdu page. Needs fonttools and brotli (pip install fonttools brotli).
Run from the project root: python3 tools/make-urdu-font.py
"""
import io
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

root = Path(__file__).resolve().parent.parent
source = root / "node_modules/@fontsource-variable/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-wght-normal.woff2"
target = root / "src/styles/fonts/urdu-footer.woff2"

# Every Urdu letter used outside the Urdu page.
text = ""
for name in ["src/app.config.ts", "src/components/core/NavBar.tsx", "src/components/core/Footer.tsx", "src/lib/practice.ts"]:
    text += "".join(re.findall(r"[؀-ۿ‌‍]", (root / name).read_text(encoding="utf8")))
text += " ۔،0123456789۰۱۲۳۴۵۶۷۸۹"
letters = sorted(set(text))

font = TTFont(source)
font = instancer.instantiateVariableFont(font, {"wght": 400})
options = subset.Options()
options.layout_features = ["ccmp", "locl", "init", "medi", "fina", "isol", "rlig", "liga", "calt", "rclt", "curs", "kern", "mark", "mkmk", "dist"]
options.flavor = "woff2"
options.notdef_outline = True
options.name_IDs = [1, 2]
options.drop_tables += ["DSIG"]
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=[ord(c) for c in letters])
subsetter.subset(font)
buffer = io.BytesIO()
font.flavor = "woff2"
font.save(buffer)
target.write_bytes(buffer.getvalue())
print(f"{len(letters)} characters -> {target.relative_to(root)} ({len(buffer.getvalue()) / 1024:.1f} KB)", file=sys.stderr)
