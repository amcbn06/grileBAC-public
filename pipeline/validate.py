"""Verifică datele fiecărei materii disponibile (data/subjects.json): câmpuri, capitole existente, chei valide,
id-uri unice (global, între materii), variante de examen, flashcarduri."""
import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"


def check_subject(sid, errors, ids, n_options):
    base = DATA / sid
    chapters = {c["id"] for c in json.loads((base / "taxonomy.json").read_text())["chapters"]}
    per, total = Counter(), 0
    qids = set()
    for f in sorted((base / "questions").glob("*.json")):
        if f.name == "sessions.json":
            continue
        for q in json.loads(f.read_text()):
            total += 1
            where = f"{sid}/{f.name}:{q.get('id')}"
            ids[q["id"]] += 1
            qids.add(q["id"])
            per[q["chapter"]] += 1
            if q.get("subject") != sid:
                errors.append(f"{where}: materie {q.get('subject')!r}, se așteaptă {sid!r}")
            if q["chapter"] not in chapters:
                errors.append(f"{where}: capitol necunoscut {q['chapter']}")
            if not q["statement"]:
                errors.append(f"{where}: enunț gol")
            fmt = q.get("format", "text")
            if fmt not in ("text", "tex", "code"):
                errors.append(f"{where}: format necunoscut {fmt}")
            if fmt == "code":
                texts = [q["statement"], q.get("explanation", ""), *q.get("options", [])]
                if any(t.count("```") % 2 for t in texts):
                    errors.append(f"{where}: ``` neechilibrate")
            if fmt == "tex":
                texts = [q["statement"], q.get("explanation", ""), *q.get("options", [])]
                if any(t.count("$") % 2 for t in texts):
                    errors.append(f"{where}: $ neechilibrați")
            if q["type"] == "single":
                o = q["options"]
                ok_n = n_options if isinstance(n_options, list) else [n_options]
                if len(o) not in ok_n or any(not x for x in o) or len(set(o)) != len(o):
                    errors.append(f"{where}: variante invalide {o}")
                if not 0 <= q["answer"] < len(o):
                    errors.append(f"{where}: cheie invalidă")
            elif q["type"] == "truefalse":
                if not isinstance(q["answer"], bool):
                    errors.append(f"{where}: cheie A/F invalidă")
            else:
                errors.append(f"{where}: tip necunoscut {q['type']}")
    sessions = json.loads((base / "questions" / "sessions.json").read_text())
    for key, sess in sessions.items():
        missing = [i for i in sess["items"] if i not in qids]
        if missing:
            errors.append(f"{sid}: varianta {key}: itemi inexistenți {missing}")
        if len(set(sess["items"])) != len(sess["items"]):
            errors.append(f"{sid}: varianta {key}: același item apare de două ori")
    print(f"{sid}: {total} întrebări, {len(sessions)} variante;", ", ".join(f"{c} {n}" for c, n in per.most_common()))
    empty = chapters - set(per)
    if empty:
        print(f"  capitole fără întrebări: {', '.join(sorted(empty))}")


def check_cards(sid, errors):
    seen = set()
    for c in json.loads((DATA / sid / "flashcards.json").read_text())["cards"]:
        if c["id"] in seen:
            errors.append(f"{sid}: card cu id duplicat {c['id']}")
        seen.add(c["id"])
        if not c.get("front", "").strip() or not c.get("back", "").strip():
            errors.append(f"{sid}: cardul {c['id']} are față sau spate gol")
    print(f"{sid}: {len(seen)} carduri")


def main():
    errors, ids = [], Counter()
    for s in json.loads((DATA / "subjects.json").read_text()):
        if not s["available"]:
            continue
        check_subject(s["id"], errors, ids, s.get("options", 4))
        if s.get("cards"):
            check_cards(s["id"], errors)
    errors += [f"id duplicat: {i}" for i, c in ids.items() if c > 1]
    for e in errors:
        print("!", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
