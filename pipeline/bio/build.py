"""Compilează data/bio/src/*.txt în data/bio/questions/{fișier}.json.

Format (un bloc per subiect):
  === 2024 V04 | 2024/E_d_..._var_04_LRO.pdf      (an, sesiune, pdf sursă)
  @ C1 digestia                                    (item, capitol din taxonomy.json; „ok” la final = revizuită)
  Q: enunț                                         grilă: enunț
  O: a ;; b ;; c ;; d                              grilă: variante, în ordinea din subiect
  K: b                                             grilă: litera corectă / A-F: A sau F
  E: explicație                                    opțional
  @ D1 excretia
  T: afirmație                                     adevărat/fals
  K: F
  E: afirmația corectată (pentru F) sau explicație
Fișierele generated-*.txt folosesc același format, cu `=== gen <capitol>` și sursa „generată”.
"""
import json
import re
import sys
from pathlib import Path

import genetics

ROOT = Path(__file__).resolve().parent.parent.parent
SESSIONS = {"MOD": "Model", "SIM": "Simulare"}


def label(year, sess):
    if sess in SESSIONS:
        return f"BAC {year}, {SESSIONS[sess].lower()}"
    return f"BAC {year}, varianta {int(sess[1:])}"


def parse(text):
    for block in re.split(r"^=== ", text, flags=re.M)[1:]:
        head, *body = block.strip().split("\n")
        head, _, pdf = (s.strip() for s in head.partition("|"))
        items, cur = [], None
        for line in body:
            if line.startswith("@ "):
                _, item, chapter, *flags = line.split()
                if chapter == "?":
                    sys.exit(f"capitol nerevizuit (marcat cu ?) la: {line}  — verifică-l și șterge semnul ?")
                cur = {"item": item, "chapter": chapter, "approved": "ok" in flags}
                items.append(cur)
            elif line[:2] in ("Q:", "O:", "K:", "E:", "T:"):
                cur[line[0]] = line[2:].strip()
        yield head.split(), pdf, items


def to_question(head, pdf, it):
    if head[0] == "gen":
        qid, source = f"gen-{head[1]}-{it['item']}", {"kind": "generated", "label": "Generată"}
    else:
        year, sess = int(head[0]), head[1]
        qid = f"{year}-{sess.lower()}-{it['item'].lower()}"
        source = {"kind": "official", "year": year, "session": sess, "item": it["item"],
                  "label": f"{label(year, sess)}, I.{it['item'][0]}.{it['item'][1:]}", "pdf": pdf}
    q = {"id": qid, "subject": "bio", "chapter": it["chapter"], "source": source}
    if "T" in it:
        q |= {"type": "truefalse", "statement": it["T"], "answer": it["K"] == "A"}
    else:
        opts = [o.strip() for o in it["O"].split(";;")]
        q |= {"type": "single", "statement": it["Q"], "options": opts, "answer": "abcde".index(it["K"])}
    q["explanation"] = it.get("E", "")
    q["review_status"] = "approved" if it.get("approved") else "draft"
    return q


def main():
    out = ROOT / "data" / "bio" / "questions"
    out.mkdir(exist_ok=True)
    for old in out.glob("*.json"):
        old.unlink()
    seen, n, dup = {}, 0, 0  # cheie de conținut -> id-ul păstrat
    sessions = {}  # varianta oficială -> id-urile celor 8 itemi (I.C + I.D), cu duplicatele trimise la id-ul păstrat
    for src in sorted((ROOT / "data" / "bio" / "src").glob("*.txt"), reverse=True):  # cele mai noi întâi
        qs = []
        for head, pdf, items in parse(src.read_text()):
            for it in items:
                q = to_question(head, pdf, it)
                key = re.sub(r"\W+", "", (q["statement"] + "|".join(q.get("options", []))).lower())
                if q["source"]["kind"] == "official":
                    src_ = q["source"]
                    s_ = sessions.setdefault(f'{src_["year"]}-{src_["session"].lower()}', {
                        "year": src_["year"], "session": src_["session"], "label": label(src_["year"], src_["session"]),
                        "pdf": src_["pdf"], "items": []})
                    s_["items"].append(seen.get(key, q["id"]))
                if key in seen:
                    dup += 1
                    continue
                seen[key] = q["id"]
                qs.append(q)
        (out / f"{src.stem}.json").write_text(json.dumps(qs, ensure_ascii=False, indent=1) + "\n")
        n += len(qs)
    complete = {k: v for k, v in sorted(sessions.items()) if len(v["items"]) == 8}
    (out / "sessions.json").write_text(json.dumps(complete, ensure_ascii=False, indent=1) + "\n")
    # probleme de genetică moleculară generate din cod (pipeline/genetics.py)
    gen = genetics.questions()
    (out / "gen-genetica-moleculara.json").write_text(json.dumps(gen, ensure_ascii=False, indent=1) + "\n")
    print(n, "întrebări,", dup, "duplicate omise, plus", len(gen), "probleme de genetică generate;", len(complete), "variante complete pentru examen")


if __name__ == "__main__":
    sys.exit(main())
