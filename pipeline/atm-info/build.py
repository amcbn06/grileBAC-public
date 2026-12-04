"""Compilează data/atm-info/src/*.txt (format compact) în data/atm-info/questions/{cheie}.json (formatul comun)
plus data/atm-info/questions/sessions.json (chestionarele complete, pentru modul examen).

Format:
  === book usor | Culegere ATM 2025, ușor-mediu          (probleme din culegere; fără an, nu intră în examen)
  === official iulie-2021 2021 | Admitere ATM, iulie 2021  (chestionar oficial; al treilea cuvânt = anul)
  @ 1 capitol            (opțional: `@ 2 capitol | 7`, eticheta itemului când nu e simplu numărul lui)
  Q: enunț, pe mai multe rânduri dacă e nevoie; codul între ```cpp și ```
  O: a ;; b ;; c ;; d [;; e]  (4 variante la culegere și din 2023, 5 la chestionarele 2021–2022)
  K: b                       (litera din barem)
  S: explicație scurtă (scrisă de noi), poate continua pe rândurile următoare
Un rând care nu începe cu „@ ”, „Q:”, „O:”, „K:” sau „S:” continuă câmpul precedent (Q sau S).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DATA = ROOT / "data" / "atm-info"


def parse(text: str):
    for block in re.split(r"^=== ", text, flags=re.M)[1:]:
        head, *body = block.rstrip().splitlines()
        head, label = (s.strip() for s in head.split("|", 1))
        kind, key, *year = head.split()
        year = int(year[0]) if year else None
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
            elif line[:2] in ("O:", "K:", "N:"):
                cur[line[0]] = line[2:].strip()
                field = None
            elif field:
                cur[field].append(line)
        yield kind, key, year, label, items


def main():
    check = "--check" in sys.argv  # doar validează sursele, fără să scrie nimic
    out = DATA / "questions"
    if not check:
        out.mkdir(exist_ok=True)
        for old in out.glob("*.json"):
            old.unlink()
    sessions, errors, total = {}, [], 0
    for src in sorted((DATA / "src").glob("*.txt")):
        for kind, key, year, label, items in parse(src.read_text()):
            qs = []
            for it in items:
                qid = f"atm-{key}-{it['item']}"
                opts = [o.strip() for o in it.get("O", "").split(" ;; ")]
                k = it.get("K", "").lower()
                if len(opts) not in (4, 5) or k not in "abcde"[:len(opts)] or len(k) != 1:
                    errors.append(f"{src.name}: {qid}: variante sau cheie invalide")
                    continue
                qs.append({
                    "id": qid, "subject": "atm-info", "chapter": it["chapter"], "format": "code", "type": "single",
                    "source": {"kind": kind, **({"year": year} if year else {}), "session": key,
                               "item": it["tag"] or str(it["item"]), "label": f"{label}, problema {it['tag'] or it['item']}",
                               **({"note": it["N"]} if it.get("N") else {})},
                    "statement": "\n".join(it["Q"]).strip(),
                    "options": opts,
                    "answer": "abcde".index(k),
                    "explanation": "\n".join(it["S"]).strip(),
                    "review_status": "draft",
                })
            if not check:
                (out / f"{key}.json").write_text(json.dumps(qs, ensure_ascii=False, indent=1) + "\n")
            total += len(qs)
            if kind == "official" and len(qs) == 9:
                sessions[key] = {"year": year, "session": key, "label": label, "items": [q["id"] for q in qs]}
    if not check:
        (out / "sessions.json").write_text(json.dumps(sessions, ensure_ascii=False, indent=1) + "\n")
    else:
        print(f"check: {total} grile, {len(sessions)} variante complete")
    for e in errors:
        print("!", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
