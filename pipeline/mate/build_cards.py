"""Compilează data/mate/flashcards/*.txt în data/mate/flashcards.json.

Format: o linie „## Capitol” începe un grup; fiecare card e „față || spate” (LaTeX între $...$).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent


def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower().translate(str.maketrans("ăâîșşțţ", "aaisstt"))).strip("-")


SEP = re.compile(r",?\s*\\q?quad\s*|,\s*\\ \\ ?\s*")


def split_relation(expr: str):
    """Împarte o formulă la prima relație din afara parantezelor: (stânga, relație+dreapta)."""
    depth, i = 0, 0
    while i < len(expr):
        ch = expr[i]
        if expr.startswith("\\begin", i):
            return None
        if expr.startswith("\\left", i):
            depth += 1; i += 5; continue
        if expr.startswith("\\right", i):
            depth -= 1; i += 6; continue
        if ch in "{(": depth += 1
        elif ch in "})": depth -= 1
        elif depth == 0:
            for rel in ("\\iff", "\\Rightarrow", "="):
                if expr.startswith(rel, i):
                    if rel == "=" and i and expr[i - 1] in "\\<>!:": break
                    left = expr[:i].strip()
                    return (left, expr[i:]) if left else None
        i += 1
    return None


def make_prompt(back: str):
    """Pentru carduri care sunt doar formule: „stânga = ?” pentru fiecare formulă din card. Altfel None."""
    rest = re.sub(r"\$[^$]+\$", "", back)
    if re.sub(r"[\s.,;]|și", "", rest):
        return None  # conține text explicativ: rămâne cardul cu descriere
    prompts = []
    for seg in re.findall(r"\$([^$]+)\$", back):
        for item in (s.strip() for s in SEP.split(seg) if s.strip()):
            sp = split_relation(item)
            if not sp:
                return None
            prompts.append(f"${sp[0]}=\\;?$")
    return " ".join(prompts) or None


def main():
    cards, group, n = [], None, {}
    for part in sorted((ROOT / "data" / "mate" / "flashcards").glob("*.txt")):
        for line in part.read_text().splitlines():
            if line.startswith("## "):
                group = line[3:].strip()
            elif "||" in line:
                front, back = (s.strip() for s in line.split("||", 1))
                g = slug(group)
                n[g] = n.get(g, 0) + 1
                card = {"id": f"{g}-{n[g]}", "group": group, "front": front, "back": back}
                prompt = make_prompt(back)
                if prompt:
                    card["prompt"] = prompt
                cards.append(card)
    (ROOT / "data" / "mate" / "flashcards.json").write_text(json.dumps({"cards": cards}, ensure_ascii=False, indent=1) + "\n")
    print(len(cards), "carduri,", len(n), "capitole,", sum("prompt" in c for c in cards), "cu prompt formulă")


if __name__ == "__main__":
    sys.exit(main())
