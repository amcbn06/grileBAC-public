"""Pregătește un lot: randează enunțurile, le lipește câte 4 într-o imagine (data/mate/work/img/lot-N.png) și afișează baremurile (text)."""
import re
import sys
from pathlib import Path

from PIL import Image

from prepare import WORK
from render import main as render

keys = sys.argv[1:]
render(keys)
img = WORK / "img"
for n in range(0, len(keys), 4):
    ims = [Image.open(img / f"{k}-s.png") for k in keys[n:n + 4]]
    c = Image.new("RGB", (745, sum(i.height for i in ims)), "white")
    y = 0
    for i in ims:
        c.paste(i, (0, y)); y += i.height
    c.save(img / f"lot-{n // 4}.png")
for k in keys:
    p = k.split("_")
    f = WORK / f"{p[0]}_{p[1]}_M_mate-info_{'_'.join(p[2:])}.txt"
    t = f.read_text().split("## BAREM")[1]
    t = re.sub(r" {3,}", "  ", t)
    t = "\n".join(l.rstrip()[:-2].rstrip() if re.search(r"\s\dp$", l) else l.rstrip() for l in t.splitlines() if l.strip())
    print(f"#### {k}\n{t}")
