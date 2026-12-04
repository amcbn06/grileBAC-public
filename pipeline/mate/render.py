"""Randează Subiectul I (enunț + barem) ca imagini în data/mate/work/img/{id}-{s,b}.png, ca să fie citite vizual (PDF-ul pierde radicalii și exponenții în text)."""
import subprocess
import sys
from pathlib import Path

from prepare import RAW, WORK, pairs

OUT = WORK / "img"


def crop(pdf: Path, out: Path, y: int, h: int, page: int = 1):
    subprocess.run(["pdftoppm", "-r", "90", "-f", str(page), "-l", str(page), "-png", "-singlefile",
                    "-x", "0", "-y", str(y), "-W", "745", "-H", str(h), str(pdf), str(out)], check=True)


def main(only: list[str]):
    OUT.mkdir(parents=True, exist_ok=True)
    for sub, bar in pairs():
        key = sub.stem.replace("_Subiect", "").replace("E_c_Matematica_", "").replace("_M_mate-info", "").replace("_LRO", "")
        if only and key not in only:
            continue
        crop(sub, OUT / f"{key}-s", 170, 340)
        crop(bar, OUT / f"{key}-b", 170, 560)
        print(key)


if __name__ == "__main__":
    main(sys.argv[1:])
