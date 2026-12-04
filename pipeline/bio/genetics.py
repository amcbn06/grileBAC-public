"""Probleme de genetică moleculară generate (tipul de la Subiectul al II-lea A), ca grile cu 4 variante.

Răspunsul e calculat, deci e corect prin construcție; distractorii vin din greșelile tipice
(A=T confundat cu G≡C, uitată împărțirea la 2, catena citită invers, T în loc de U).
Generarea e deterministă: același număr dă mereu aceeași problemă, deci id-urile rămân stabile.
"""
import random

CHAPTER = "genetica-moleculara"
LABEL = "Problemă generată, tip Subiectul al II-lea"
PER_KIND = 8
DNA_PAIR = {"A": "T", "T": "A", "G": "C", "C": "G"}
RNA_PAIR = {"A": "U", "T": "A", "G": "C", "C": "G"}


def _options(rng, correct, wrong, spare=None):
    """4 variante distincte, amestecate determinist; întoarce (variante, indexul celei corecte).
    `spare` produce distractori de rezervă când cei tipici coincid (de ex. o secvență palindromică)."""
    seen, opts = {correct}, [correct]
    for w in wrong:
        if w not in seen and len(opts) < 4:
            seen.add(w)
            opts.append(w)
    while len(opts) < 4:
        w = spare()
        if w not in seen:
            seen.add(w)
            opts.append(w)
    rng.shuffle(opts)
    return opts, opts.index(correct)


def _fragment(rng):
    """N nucleotide (bicatenar), X perechi A-T; N par, cu destule perechi de ambele feluri."""
    n = rng.randrange(120, 1200, 2)
    x = rng.randrange(n // 10, n // 2 - n // 10)
    return n, x


def count_bases(rng):
    n, x = _fragment(rng)
    given, asked = rng.choice([("adenină", "guanină"), ("timină", "citozină"), ("citozină", "adenină"), ("guanină", "timină")])
    ans = n // 2 - x
    partner = {"adenină": "timina", "timină": "adenina", "citozină": "guanina", "guanină": "citozina"}[given]
    q = (f"Un fragment de ADN bicatenar este alcătuit din {n} de nucleotide, dintre care {x} conțin {given}. "
         f"Câte nucleotide cu {asked} conține fragmentul?")
    opts, k = _options(rng, str(ans), [str(n - 2 * x), str(x), str((n - x) // 2), str(n // 2 + x)],
                       lambda: str(ans + rng.choice([-1, 1]) * rng.randrange(2, 40)))
    articled = {"adenină": "Adenina", "timină": "Timina", "citozină": "Citozina", "guanină": "Guanina"}[given]
    expl = (f"{articled} e complementară cu {partner}, deci și {partner} apare de {x} de ori. Celelalte două baze "
            f"însumează {n} − 2·{x} = {n - 2 * x} de nucleotide, în număr egal: {n - 2 * x} : 2 = {ans} de nucleotide cu {asked}.")
    return q, opts, k, expl


def bonds(rng):
    n, x = _fragment(rng)
    triple = n // 2 - x
    q = (f"Un fragment de ADN bicatenar are {n} de nucleotide, dintre care {x} conțin timină. "
         "Câte legături duble și câte legături triple de hidrogen există între cele două catene?")
    fmt = lambda d, t: f"{d} duble și {t} triple"
    opts, k = _options(rng, fmt(x, triple), [fmt(triple, x), fmt(2 * x, 2 * triple), fmt(x, n - 2 * x), fmt(x // 2, triple // 2)],
                       lambda: fmt(x + rng.randrange(1, 30), triple))
    expl = (f"Fiecare pereche A=T are o legătură dublă, fiecare pereche G≡C una triplă. Timina apare de {x} de ori, deci sunt "
            f"{x} de perechi A=T, adică {x} de legături duble. Perechile G≡C sunt ({n} − 2·{x}) : 2 = {triple}, "
            f"adică {triple} de legături triple.")
    return q, opts, k, expl


def _seq(rng, length=None):
    return "".join(rng.choice("ATGC") for _ in range(length or rng.choice([6, 7, 8])))


def _mutate(rng, seq, alphabet="ATGC"):
    i = rng.randrange(len(seq))
    return seq[:i] + rng.choice([b for b in alphabet if b != seq[i]]) + seq[i + 1:]


def complement(rng):
    s = _seq(rng)
    ans = "".join(DNA_PAIR[b] for b in s)
    q = f"Pe catena 3'–5' a unui fragment de ADN, secvența de nucleotide este {s}. Care este secvența catenei complementare, 5'–3'?"
    opts, k = _options(rng, ans, [ans[::-1], "".join(RNA_PAIR[b] for b in s), s, s[::-1]], lambda: _mutate(rng, ans))
    expl = f"Complementaritate A–T și G–C, bază cu bază, în aceeași ordine: {s} → {ans}. Fiind ADN, conține T, nu U."
    return q, opts, k, expl


def mrna(rng):
    s = _seq(rng)
    ans = "".join(RNA_PAIR[b] for b in s)
    q = (f"Catena 3'–5' a unui fragment de ADN, folosită ca matriță la transcripție, are secvența {s}. "
         "Ce secvență are ARN-ul mesager sintetizat (5'–3')?")
    wrong = ["".join(DNA_PAIR[b] for b in s), ans[::-1], s.replace("T", "U"), "".join(RNA_PAIR[b] for b in s[::-1])]
    opts, k = _options(rng, ans, wrong, lambda: _mutate(rng, ans, "AUGC"))
    expl = f"ARNm e complementar cu catena matriță, dar în locul timinei are uracil: A→U, T→A, G→C, C→G. {s} → {ans}."
    return q, opts, k, expl


def nucleotides_from_bonds(rng):
    d = rng.randrange(20, 300)
    t = rng.randrange(20, 300)
    ans = 2 * (d + t)
    q = (f"Un fragment de ADN bicatenar conține {d} legături duble și {t} legături triple de hidrogen. "
         "Din câte nucleotide este alcătuit fragmentul?")
    q = q.replace(f"{d} legături duble și {t} legături triple", f"{d} de legături duble și {t} de legături triple")
    opts, k = _options(rng, str(ans), [str(d + t), str(2 * d + 3 * t), str(3 * (d + t)), str(4 * (d + t))],
                       lambda: str(ans + 2 * rng.randrange(1, 20)))
    expl = (f"Fiecare legătură (dublă sau triplă) ține unită o pereche de nucleotide: {d} + {t} = {d + t} de perechi, deci "
            f"2 · {d + t} = {ans} de nucleotide.")
    return q, opts, k, expl


def codons(rng):
    n = 12 * rng.randrange(20, 250)
    ans = n // 6
    q = (f"Sinteza unei proteine se realizează pe baza informației unui fragment de ADN bicatenar alcătuit din {n} de "
         "nucleotide. Câți codoni are ARN-ul mesager format prin transcripție (fără maturare)?")
    opts, k = _options(rng, str(ans), [str(n // 3), str(n // 2), str(n // 12), str(n // 6 + 1)], lambda: str(ans + rng.randrange(2, 30)))
    expl = (f"Se transcrie o singură catenă: {n} : 2 = {n // 2} de nucleotide în ARNm. Un codon are 3 nucleotide: "
            f"{n // 2} : 3 = {ans} de codoni.")
    return q, opts, k, expl


KINDS = {"baze": count_bases, "legaturi": bonds, "complementara": complement, "arnm": mrna,
         "nucleotide": nucleotides_from_bonds, "codoni": codons}


def _ro_numbers(text):
    """„de” apare după numerale de la 20 în sus, cu excepția celor terminate în 01–19 (101 nucleotide, 120 de nucleotide)."""
    import re

    def fix(m):
        n = int(m.group(1))
        r = n % 100
        return f"{n} " if n < 20 or 1 <= r <= 19 else f"{n} de "
    return re.sub(r"(\d+) de ", fix, text)


def questions():
    out = []
    for kind, make in KINDS.items():
        for i in range(1, PER_KIND + 1):
            rng = random.Random(f"{kind}-{i}")
            q, opts, k, expl = make(rng)
            out.append({
                "id": f"gen-adn-{kind}-{i}",
                "subject": "bio",
                "chapter": CHAPTER,
                "source": {"kind": "generated", "label": LABEL},
                "type": "single",
                "statement": _ro_numbers(q),
                "options": opts,
                "answer": k,
                "explanation": _ro_numbers(expl),
                "review_status": "draft",
            })
    return out


if __name__ == "__main__":
    for q in questions()[:: PER_KIND]:
        print(q["statement"]); print("  ", q["options"], "->", q["options"][q["answer"]]); print("  ", q["explanation"])
