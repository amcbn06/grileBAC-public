"""Extrage cele 6 chestionare oficiale (iulie 2021 – sept. 2024) din ultimul capitol al culegerii ATM 2025
în data/atm-info/src/chestionare.txt; cheile vin din tabelul „SOLUȚII LA CHESTIONARELE PENTRU ADMITERE”.

Folosire: python3 pipeline/atm-info/extract_chestionare.py <culegere.pdf>
Chestionarele nu au explicații în carte: câmpul S rămâne gol și se completează de mână (sau se elimină).
"""
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from extract_culegere import OUT, build_statement, norm  # noqa: E402

SETS = [("iulie-2021", 2021, "iulie 2021", 5), ("iulie-2022", 2022, "iulie 2022", 5),
        ("iulie-2023", 2023, "iulie 2023", 4), ("septembrie-2023", 2023, "septembrie 2023", 4),
        ("iulie-2024", 2024, "iulie 2024", 4), ("septembrie-2024", 2024, "septembrie 2024", 4)]
# capitolul fiecărui item (atribuit după conținut), pe chestionare, problemele 1–9
CHAP = {
    "iulie-2021": "expresii expresii expresii expresii expresii tablouri grafuri-orientate expresii subprograme",
    "iulie-2022": "algoritmi subprograme grafuri-neorientate arbori tablouri tablouri expresii algoritmi subprograme",
    "iulie-2023": "expresii tablouri expresii subprograme expresii subprograme subprograme grafuri-neorientate grafuri-neorientate",
    "septembrie-2023": "subprograme arbori expresii backtracking tablouri tablouri algoritmi tablouri backtracking",
    "iulie-2024": "expresii algoritmi tablouri backtracking siruri algoritmi grafuri-neorientate tablouri subprograme",
    "septembrie-2024": "subprograme grafuri-neorientate tablouri tablouri tablouri siruri subprograme tablouri expresii",
}
# enunțuri și variante cu matrici, puteri sau fracții, pe care textul extras nu le păstrează: refăcute după imaginea paginii
MANUAL_Q = {
    ("iulie-2021", 6): """Matricea pătratică B având n × n elemente de tip întreg (cu liniile și coloanele indexate de la 0 la n–1) se obține din matricea pătratică A prin rotirea matricei A spre stânga cu 90° (în sensul invers al acelor de ceasornic). De exemplu, dacă matricea A este
```
1  2  3  4
5  6  7  8
9  10 11 12
13 14 15 16
```
atunci matricea B obținută în urma rotirii este:
```
4  8  12 16
3  7  11 15
2  6  10 14
1  5  9  13
```
Menționați linia de program care trebuie să fie completată în locul liniei punctate din cadrul secvenței de cod precizată mai jos pentru a realiza în mod corect generarea matricei B:
```cpp
for (i = 0; i < n; i++)
    for (j = 0; j < n; j++)
        ........................ ;
```""",
    ("iulie-2022", 5): """Precizați care este structura tabloului bidimensional A după execuția următoarei secvențe de program C:
```cpp
int A[3][3];
int i, j;
for (i = 0; i < 3; i++)
    for (j = 0; j < 3; j++)
        if ((i + j) % 3 == 0) A[i][j] = 1;
        else A[i][j] = 0;
```
(Variantele sunt matrici 3×3, rândurile separate prin „/”.)""",
    ("iulie-2023", 8): """Fie un graf neorientat dat prin matricea de adiacență de mai jos:
```
0 1 1 0 0 0
1 0 0 1 1 0
1 0 0 0 0 1
0 1 0 0 0 0
0 1 0 0 0 0
0 0 1 0 0 0
```
Care dintre afirmațiile de mai jos este corectă?""",
}
OPTIONS = {
    ("iulie-2022", 1): ["O(N)", "O(log(N))", "O(N!)", "O(N²)", "O(√N)"],
    ("iulie-2022", 5): ["1 0 0 / 0 0 0 / 0 0 0", "0 1 1 / 1 1 0 / 1 0 1", "1 1 1 / 1 1 0 / 1 0 0", "1 0 0 / 0 0 1 / 0 1 0",
                        "0 0 0 / 0 0 1 / 0 1 1"],
    ("iulie-2023", 9): ["2³⁶", "2²¹", "2¹⁰", "2¹⁵"],
}
TEXT_FIX = {("iulie-2022", 3): [(" x 2", " x²")]}
# literele variantelor tipărite greșit în carte (e–h în loc de a–d)
LETTERS = {("septembrie-2023", 1): "efgh"}


def split_problems(lines):
    """Împarte în chestionare după numerotarea 1..9 repetată; întoarce [[(n, linii)]]."""
    sets, cur, expect = [], None, 1
    for l in lines:
        m = re.match(r"^\s{0,3}(\d)\.\s+(.*)", l)
        if m and int(m.group(1)) == expect:
            if expect == 1:
                sets.append([])
            cur = [m.group(2)]
            sets[-1].append((expect, cur))
            expect = expect % 9 + 1
        elif cur is not None:
            cur.append(l)
    return sets


def parse_options(lines, n_opts):
    start = next((i for i, l in enumerate(lines) if re.match(r"^\s*a[.)]\s", l)), None)
    if start is None:
        return lines, None
    text = " ".join(l.strip() for l in lines[start:] if l.strip())
    pos, at = [], 0
    for ch in "abcde"[:n_opts]:
        m = re.compile(r"(?:^|\s)" + ch + r"[.)]\s").search(text, at)
        if not m:
            return lines, None
        pos.append((m.start(), m.end()))
        at = m.end()
    opts = []
    for i, (s, e) in enumerate(pos):
        end = pos[i + 1][0] if i + 1 < len(pos) else len(text)
        opts.append(text[e:end].strip().rstrip(";.").strip())
    return lines[:start], opts


def main():
    raw = subprocess.run(["pdftotext", "-layout", sys.argv[1], "-"], capture_output=True, text=True, check=True).stdout
    lines = [norm(l) for l in raw.split("\n")]
    lines = [l for l in lines if not re.fullmatch(r"\s*\d{1,3}\s*", l)
             and not re.fullmatch(r"\s*(IULIE|SEPTEMBRIE) 20\d\d\s*", l)]
    a = next(i for i, l in enumerate(lines) if l.startswith("COLECȚIE DE CHESTIONARE") and "...." not in l)
    b = next(i for i, l in enumerate(lines) if "SOLUȚII LA CHESTIONARELE" in l)
    sets = split_problems(lines[a + 1:b])
    assert len(sets) == 6 and all(len(s) == 9 for s in sets), [len(s) for s in sets]
    sol = lines[b + 1:]
    keys, name = {}, None
    for l in sol:
        m = re.match(r"^\s*(Iulie|Septembrie) (\d{4})\s*$", l)
        if m:
            name = f"{m.group(1).lower()}-{m.group(2)}"
            keys[name] = {}
        elif name:
            for n, k in re.findall(r"(\d)\s+([a-e])\)", l):
                keys[name][int(n)] = k
    out = []
    for (key, year, label, n_opts), items in zip(SETS, sets):
        assert len(keys[key]) == 9, key
        out.append(f"=== official {key} {year} | Admitere ATM, {label}")
        for n, blk in items:
            if (key, n) in LETTERS:
                blk = [re.sub(r"^(\s*)([e-h])\.", lambda m: m.group(1) + "abcd"["efgh".index(m.group(2))] + ".", l) for l in blk]
            for a_, b_ in TEXT_FIX.get((key, n), []):
                blk = [l.replace(a_, b_) for l in blk]
            stm, opts = parse_options(blk, n_opts)
            opts = OPTIONS.get((key, n), opts)
            if opts is None:
                print(f"! {key} {n}: variante lipsă")
                continue
            body = MANUAL_Q[key, n].split("\n") if (key, n) in MANUAL_Q else build_statement(stm, 4)
            out.append(f"@ {n} {CHAP[key].split()[n - 1]}")
            out.append("Q: " + body[0])
            out += body[1:]
            out.append("O: " + " ;; ".join(opts))
            out.append(f"K: {keys[key][n]}")
            out.append("S:")
    (OUT / "chestionare.txt").write_text("\n".join(out) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
