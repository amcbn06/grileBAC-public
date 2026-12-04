"""Marchează grile ca revizuite (adaugă „ok” pe rândul @ din data/bio/src/official-*.txt).

  python3 pipeline/approve.py 2024-v04-c1 2024-v04-d2     id-uri exacte
  python3 pipeline/approve.py 2024-                        tot ce începe cu prefixul (un an, o sesiune)
  python3 pipeline/approve.py --undo 2024-v04-c1           scoate „ok”

Apoi: npm run data.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent


def main(args):
    undo = "--undo" in args
    targets = [a.lower() for a in args if a != "--undo"]
    if not targets:
        sys.exit(__doc__)
    changed = 0
    for f in sorted((ROOT / "data" / "bio" / "src").glob("official-*.txt")):
        lines = f.read_text().split("\n")
        year = sess = None
        for i, line in enumerate(lines):
            m = re.match(r"=== (\d{4}) (\w+)", line)
            if m:
                year, sess = m.groups()
                continue
            if not line.startswith("@ ") or year is None:
                continue
            parts = line.split()
            qid = f"{year}-{sess.lower()}-{parts[1].lower()}"
            if not any(qid == t or (t.endswith("-") and qid.startswith(t)) for t in targets):
                continue
            has = parts[-1] == "ok"
            if undo and has:
                lines[i] = " ".join(parts[:-1]); changed += 1
            elif not undo and not has:
                lines[i] = line + " ok"; changed += 1
        f.write_text("\n".join(lines))
    print(f"{changed} grile {'scoase din' if undo else 'marcate ca'} revizuite")


if __name__ == "__main__":
    main(sys.argv[1:])
