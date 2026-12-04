"""Compilează data/mate/src/*.txt (format compact) în data/mate/questions/{an}-{sesiune}-{varianta}.json (formatul bioBAC)
plus data/mate/questions/sessions.json (variantele complete, pentru modul examen).

Format:
  === 2025 SS 03
  @ 1 tema
  Q: enunț cu $formule$
  A: răspuns corect
  D: distractor ;; distractor ;; distractor
  S: rezolvare (din barem)
Variantele de răspuns se amestecă determinist după id, ca poziția cheii să fie stabilă.
"""
import hashlib
import json
import random
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
LABELS = {"S1": "Sesiunea 1", "S1R": "Sesiunea 1, rezervă", "S2": "Sesiunea 2", "S2R": "Sesiunea 2, rezervă",
          "SS": "Sesiune specială", "SM": "Model", "SIM": "Simulare"}


def parse(text: str):
    for block in re.split(r"^=== ", text, flags=re.M)[1:]:
        head, *body = block.strip().splitlines()
        label = None
        if "|" in head:
            head, label = (s.strip() for s in head.split("|", 1))
        year, sess, var = head.split()
        items, cur = [], None
        for line in body:
            if line.startswith("@ "):
                _, n, topics = line.split(None, 2)
                cur = {"item": int(n), "topics": [t.strip() for t in topics.split(",")]}
                items.append(cur)
            elif line[:2] in ("Q:", "A:", "D:", "S:"):
                cur[line[0]] = line[2:].strip()
        yield int(year), sess, var, items, label


def session_label(year, sess, var, custom):
    """Eticheta variantei, cu anul în față („BAC 2024, Sesiunea 1, varianta 3”)."""
    base = custom or (f"{LABELS[sess]}, varianta {int(var)}" if var.isnumeric() else var)
    base = base.replace(f" {year}", "")  # etichetele de tip „Model 2008, …” conțin deja anul
    return f"BAC {year}, {base}"


def shuffled(qid, answer, distractors):
    opts = [answer, *distractors]
    random.Random(hashlib.sha1(qid.encode()).hexdigest()).shuffle(opts)
    return opts, opts.index(answer)


def main():
    out = ROOT / "data" / "mate" / "questions"
    out.mkdir(exist_ok=True)
    for old in out.glob("*.json"):
        old.unlink()
    n = dropped = 0
    seen = set()
    sessions = {}
    for src in sorted((ROOT / "data" / "mate" / "src").glob("*.txt")):
        for year, sess, var, items, custom in parse(src.read_text()):
            slug = f"{year}-{sess.lower()}-{var.lower()}"
            label = session_label(year, sess, var, custom)
            qs = []
            for it in items:
                key = re.sub(r"[\s$]+", "", it["Q"])
                if key in seen:
                    dropped += 1
                    continue
                seen.add(key)
                qid = f"{slug}-{it['item']}"
                options, answer = shuffled(qid, it["A"], [d.strip() for d in it["D"].split(";;")])
                source = {"kind": "official", "year": year, "session": sess, "item": str(it["item"]),
                          "label": f"{label}, item {it['item']}"}
                if year == 2008:
                    source["note"] = "răspuns calculat, fără barem oficial"
                qs.append({"id": qid, "subject": "mate", "format": "tex", "chapter": it["topics"][0], "source": source,
                           "type": "single", "statement": it["Q"], "options": options, "answer": answer,
                           "explanation": it["S"], "review_status": "draft"})
            if not qs:
                continue
            (out / f"{slug}.json").write_text(json.dumps(qs, ensure_ascii=False, indent=1) + "\n")
            n += len(qs)
            if [q["source"]["item"] for q in qs] == ["1", "2", "3", "4", "5", "6"]:
                sessions[slug] = {"year": year, "session": sess, "label": label, "items": [q["id"] for q in qs]}
    (out / "sessions.json").write_text(json.dumps(dict(sorted(sessions.items())), ensure_ascii=False, indent=1) + "\n")
    print(n, "exerciții,", dropped, "duplicate omise,", len(sessions), "variante complete pentru examen")


if __name__ == "__main__":
    sys.exit(main())
