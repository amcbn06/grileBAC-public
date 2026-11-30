"""Verifică data/questions/*.json: câmpuri, capitole existente, chei valide, id-uri unice."""
import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    chapters = {c["id"] for c in json.loads((ROOT / "data" / "taxonomy.json").read_text())["chapters"]}
    errors, ids, per = [], Counter(), Counter()
    total = 0
    for f in sorted((ROOT / "data" / "questions").glob("*.json")):
        if f.name == "sessions.json":
            continue
        for q in json.loads(f.read_text()):
            total += 1
            where = f"{f.name}:{q.get('id')}"
            ids[q["id"]] += 1
            per[q["chapter"]] += 1
            if q["chapter"] not in chapters:
                errors.append(f"{where}: capitol necunoscut {q['chapter']}")
            if not q["statement"]:
                errors.append(f"{where}: enunț gol")
            if q["type"] == "single":
                o = q["options"]
                if len(o) != 4 or any(not x for x in o) or len(set(o)) != 4:
                    errors.append(f"{where}: variante invalide {o}")
                if not 0 <= q["answer"] < len(o):
                    errors.append(f"{where}: cheie invalidă")
            elif q["type"] == "truefalse":
                if not isinstance(q["answer"], bool):
                    errors.append(f"{where}: cheie A/F invalidă")
            else:
                errors.append(f"{where}: tip necunoscut {q['type']}")
    errors += [f"id duplicat: {i}" for i, c in ids.items() if c > 1]
    sessions = json.loads((ROOT / "data" / "questions" / "sessions.json").read_text())
    for key, sess in sessions.items():
        missing = [i for i in sess["items"] if i not in ids]
        if missing:
            errors.append(f"varianta {key}: itemi inexistenți {missing}")
        if len(set(sess["items"])) != len(sess["items"]):
            errors.append(f"varianta {key}: același item apare de două ori")
    for e in errors:
        print("!", e)
    print(total, "întrebări;", ", ".join(f"{c} {n}" for c, n in per.most_common()))
    missing = chapters - set(per)
    if missing:
        print("capitole fără întrebări:", ", ".join(sorted(missing)))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
