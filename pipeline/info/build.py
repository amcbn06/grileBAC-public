"""Compilează data/info/src/*.txt (format compact) în data/info/questions/{an}-{varianta}.json (formatul comun)
plus data/info/questions/sessions.json (variantele complete, pentru modul examen).

Format:
  === 2025 v01 | BAC 2025, varianta 1
  @ 1 capitol            (opțional: `@ 2 capitol | II.1`, eticheta itemului când nu e simplu numărul lui)
  Q: enunț, pe mai multe rânduri dacă e nevoie; codul între ```cpp și ```
  O: a ;; b ;; c ;; d        (variantele oficiale, în ordinea din subiect; nu se amestecă)
  K: b                       (litera din barem)
  S: explicație scurtă (scrisă de noi), poate continua pe rândurile următoare
Un rând care nu începe cu „@ ”, „Q:”, „O:”, „K:” sau „S:” continuă câmpul precedent (Q sau S).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DATA = ROOT / "data" / "info"


def parse(text: str):
    for block in re.split(r"^=== ", text, flags=re.M)[1:]:
        head, *body = block.rstrip().splitlines()
        head, label = (s.strip() for s in head.split("|", 1))
        year, var = head.split()
        items, cur, field = [], None, None
        for line in body:
            if line.startswith("@ "):
                _, n, chapter = line.split(None, 2)
                tag = None
                if "|" in chapter:
                    chapter, tag = (x.strip() for x in chapter.split("|", 1))
                cur = {"item": int(n), "chapter": chapter.strip(), "tag": tag, "Q": [], "S": []}
                items.append(cur)
                field = None
            elif line[:2] in ("Q:", "S:"):
                field = line[0]
                cur[field].append(line[2:].strip())
            elif line[:2] in ("O:", "K:"):
                cur[line[0]] = line[2:].strip()
                field = None
            elif field:
                cur[field].append(line)
        yield int(year), var, label, items


def main():
    check = "--check" in sys.argv  # doar validează sursele, fără să scrie nimic
    out = DATA / "questions"
    if not check:
        out.mkdir(exist_ok=True)
        for old in out.glob("*.json"):
            old.unlink()
    sessions, errors, total = {}, [], 0
    for src in sorted((DATA / "src").glob("*.txt")):
        for year, var, label, items in parse(src.read_text()):
            key = f"{year}-{var}"
            qs = []
            for it in items:
                qid = f"inf-{key}-{it['item']}"
                opts = [o.strip() for o in it.get("O", "").split(" ;; ")]
                k = it.get("K", "").lower()
                if len(opts) != 4 or k not in "abcd" or len(k) != 1:
                    errors.append(f"{src.name}: {qid}: variante sau cheie invalide")
                    continue
                qs.append({
                    "id": qid, "subject": "info", "chapter": it["chapter"], "format": "code", "type": "single",
                    "source": {"kind": "official", "year": year, "session": var, "item": it["tag"] or str(it["item"]),
                               "label": f"{label}, item {it['tag'] or it['item']}"},
                    "statement": "\n".join(it["Q"]).strip(),
                    "options": opts,
                    "answer": "abcd".index(k),
                    "explanation": "\n".join(it["S"]).strip(),
                    "review_status": "draft",
                })
            if not check:
                (out / f"{key}.json").write_text(json.dumps(qs, ensure_ascii=False, indent=1) + "\n")
            total += len(qs)
            if len(qs) == 5:
                sessions[key] = {"year": year, "session": var, "label": label, "items": [q["id"] for q in qs]}
    if not check:
        (out / "sessions.json").write_text(json.dumps(sessions, ensure_ascii=False, indent=1) + "\n")
    else:
        print(f"check: {total} grile, {len(sessions)} variante complete")
    for e in errors:
        print("!", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
