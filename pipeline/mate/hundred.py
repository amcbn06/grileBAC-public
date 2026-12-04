"""Cele 100 de variante M1 (model 2008): randează Subiectul I al fiecărei pagini și lipește câte 5 într-o imagine (data/mate/work/img/h-{a}-{b}.png)."""
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent.parent
PDF = ROOT / "data/mate/raw/vm/proba-d/Proba D - Matematica M1.pdf"
OUT = ROOT / "data/mate/work/img"


def crop(n: int) -> Path:
    OUT.mkdir(parents=True, exist_ok=True)
    base = OUT / f"h{n:03d}"
    subprocess.run(["pdftoppm", "-r", "100", "-f", str(n), "-l", str(n), "-png", "-singlefile", "-x", "30", "-y", "85",
                    "-W", "800", "-H", "300", str(PDF), str(base)], check=True)
    return base.with_suffix(".png")


def main(a: int, b: int):
    ims = [Image.open(crop(n)) for n in range(a, b + 1)]
    c = Image.new("RGB", (800, sum(i.height for i in ims)), "white")
    y = 0
    for i in ims:
        c.paste(i, (0, y)); y += i.height
    c.save(OUT / f"h-{a}-{b}.png")


if __name__ == "__main__":
    main(int(sys.argv[1]), int(sys.argv[2]))
