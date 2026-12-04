"""Extrage textul Subiectului I (enunț + barem) din PDF-uri în data/mate/work/{id}.txt, pentru extragerea cu Claude."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
RAW, WORK = ROOT / "data" / "mate" / "raw", ROOT / "data" / "mate" / "work"


def text(pdf: Path) -> str:
    return subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout


def subiect_one(t: str) -> str:
    m = re.search(r"SUBIECTUL\s+I\b(?!I)", t)
    e = re.search(r"SUBIECTUL\s+al\s+II", t)
    return t[m.start(): e.start() if e else None] if m else ""


def pairs():
    for sub in sorted(RAW.glob("*/*Subiect*.pdf")):
        bar = Path(str(sub).replace("Subiect", "Barem"))
        if bar.exists():
            yield sub, bar


def main():
    WORK.mkdir(exist_ok=True)
    for sub, bar in pairs():
        s, b = subiect_one(text(sub)), subiect_one(text(bar))
        if not s or not b:
            print("sar peste", sub.name)
            continue
        (WORK / (sub.stem.replace("_Subiect", "").replace("E_c_Matematica_", "").replace("_LRO", "") + ".txt")).write_text(
            f"# {sub.name}\n\n## ENUNȚ\n{s}\n## BAREM\n{b}")
    print(len(list(WORK.glob("*.txt"))), "fișiere în", WORK)


if __name__ == "__main__":
    sys.exit(main())
