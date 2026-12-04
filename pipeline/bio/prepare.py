"""Extrage Subiectul I.C (grile) și I.D (adevărat/fals) din PDF-urile oficiale din data/bio/raw/
și scrie data/bio/src/official-{an}.txt în formatul compact (vezi build.py).

Cheile vin din barem. Capitolul e ghicit după cuvinte-cheie (`? ` în fața lui = de verificat),
iar corecturile afirmațiilor false (E:) rămân goale: baremul nu le conține.
Fișierele existente din data/bio/src/ nu se suprascriu (acolo se editează de mână): li se adaugă doar sesiunile noi.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
RAW, SRC = ROOT / "data" / "bio" / "raw", ROOT / "data" / "bio" / "src"

# cuvinte-cheie -> capitol (id din taxonomy.json); primul capitol cu cele mai multe potriviri câștigă
KEYWORDS = {
    "corpul-uman": ["plan", "axa", "axul", "cavitat", "topograf", "torac", "abdomen"],
    "sistemul-nervos": ["nerv", "reflex", "măduv", "encefal", "simpatic", "meningit", "comă", "cerebr", "neuron", "bulb", "cerebel"],
    "analizatori": ["analizator", "retin", "cristalin", "ureche", "cohle", "vestibul", "receptor", "cataract", "glaucom", "conjunctiv", "otit", "herpes", "vedere", "auz"],
    "glande-endocrine": ["hormon", "hipofiz", "tiroid", "insulin", "glucagon", "suprarenal", "adrenalin", "nanism", "gigantism", "acromegal", "diabet", "basedow", "mixedem", "gușă", "guşă", "stH", "adh", "tiroxin", "cortizol"],
    "sistemul-osos": ["os ", "osul", "oase", "femur", "humerus", "tibi", "fibul", "radius", "ulna", "stern", "coaste", "vertebr", "schelet", "fractur", "luxați", "luxaţi", "entors", "craniu", "scapul", "clavicul", "bazin"],
    "sistemul-muscular": ["mușchi", "muşchi", "muscul", "contracți", "contracţi", "tetanos", "biceps", "triceps", "diafragm", "sternocleidomastoid"],
    "digestia": ["digesti", "absorbți", "absorbţi", "stomac", "intestin", "ficat", "bil", "pancreatic", "salivă", "saliv", "enzim", "lipaz", "amilaz", "pepsin", "carii", "stomatit", "enterocolit", "ciroz", "litiaz", "esofag", "faringe", "colon"],
    "circulatia": ["sânge", "sange", "sanguin", "inim", "atri", "ventricul", "arter", "ven", "cardiac", "aort", "puls", "tensiune", "leucemi", "anemi", "hemoragi", "imunit", "anticorp", "aglutin", "rh "],
    "respiratia": ["respir", "plămân", "plamân", "pulmonar", "inspir", "expir", "alveol", "gripă", "grip", "emfizem", "fibroz", "trahe", "bronh", "laringe", "capacitate vital"],
    "excretia": ["urin", "rinichi", "renal", "nefron", "ureter", "uretr", "vezic", "cistit", "nefrit", "glomerul", "micțiun", "micţiun"],
    "reproducerea": ["reproduc", "ovar", "testicul", "ovul", "spermat", "uter", "prostat", "anexit", "sarcin", "naștere", "naştere", "contracep", "concepți", "fecundați", "gamet", "folicul", "menstr"],
    "genetica-moleculara": ["adn", "arn", "nucleotid", "virus", "procariot", "eucariot", "replicaț", "replicaţ", "transcripț", "transcripţ", "cromatin", "plasmid", "dezoxiriboz", "riboz", "codon"],
    "genetica-umana": ["mutați", "mutaţi", "mutagen", "teratogen", "cancer", "carcinogen", "cromozom", "genom", "sindrom", "terapie genic", "clonare", "fertilizare", "diagnostic prenatal", "sfat genetic"],
    "ecologie-umana": ["ecosistem", "biocenoz", "biotop", "poluar", "antropi", "habitat", "specii", "supraexploat", "urbaniz", "interspecific", "agroecosistem"],
}


def text(pdf: Path) -> str:
    return subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout


def key(pdf: Path, t: str):
    """(an, cod sesiune) pentru o pereche subiect/barem."""
    year = int(pdf.parent.name)
    name = pdf.name.lower()
    if "simulare" in name:
        return year, "SIM"
    if "model" in name:
        return year, "MOD"
    m = re.search(r"Varianta\s+(\d+)", t)
    if m:
        return year, f"V{int(m.group(1)):02d}"
    if re.search(r"^\s*Model\s*$", t, re.M):
        return year, "MOD"
    return year, None


def chapter(stem: str, opts=()) -> str:
    """Enunțul cântărește triplu: variantele (ex. „sistemului: circulator, excretor…”) induc des în eroare."""
    low, rest = " " + stem.lower() + " ", " " + " ".join(opts).lower() + " "
    best, score = None, 0
    for ch, kws in KEYWORDS.items():
        n = sum(3 * low.count(k.lower()) + rest.count(k.lower()) for k in kws)
        if n > score:
            best, score = ch, n
    return best or "necunoscut"


def clean(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def section(t: str, start: str, end: str) -> str:
    # sfârșitul e tot un antet de secțiune ("D   10 puncte"), nu varianta "D. zigomatic" (format 2027)
    m = re.search(rf"^\s*{start}\s+\d+\s+puncte(.*?)^\s*{end}(?:\s+\d+\s+puncte|\b)", t, re.S | re.M)
    return m.group(1) if m else ""


def parse_subject(t: str):
    t = re.sub(r"^.*(Probă scrisă|Pagina \d+ din|Ministerul|Centrul Na|Examenul na).*$", "", t, flags=re.M)
    c = section(t, "C", "D")
    d = section(t, "D", "SUBIECTUL")
    c = section(t, "C", r"D(?=\s+\d+\s+puncte)") or c
    grile = []
    # itemii încep cu "1." ... "5." la început de rând; variantele cu a)/A. la început de rând sau pe același rând
    for m in re.finditer(r"^\s*([1-5])\.\s+(.*?)(?=^\s*[1-5]\.\s|\Z)", c, re.S | re.M):
        body = m.group(2)
        parts = re.split(r"(?:^|\s{2,}|\s)([a-dA-D])[.)]\s+", body)
        stem, opts = clean(parts[0]), [clean(p) for p in parts[2::2]]
        grile.append((int(m.group(1)), stem, opts))
    tf = []
    for m in re.finditer(r"^\s*([1-3])\.\s+(.*?)(?=^\s*[1-3]\.\s|\Z)", d, re.S | re.M):
        tf.append((int(m.group(1)), clean(m.group(2))))
    return grile, tf


def parse_barem(t: str):
    c = re.search(r"C\s.*?r[ăa]spuns corect:\s*((?:\d\s*[a-dA-D][;.\s]*){5})", t, re.S)
    d = re.search(r"D\s.*?r[ăa]spuns corect:\s*((?:\d\s*[AF][;.\s]*){3})", t, re.S)
    if not c:  # format 2027: câte un rând "1. D.   2p"
        sc, sd = section(t, "C", "D"), section(t, "D", "SUBIECTUL")
        return ({int(n): k.lower() for n, k in re.findall(r"^\s*(\d)\.\s*([A-D])\.?\s", sc, re.M)},
                {int(n): k for n, k in re.findall(r"^\s*(\d)\.\s*([AF])\b", sd, re.M)})
    ck = dict(re.findall(r"(\d)\s*([a-dA-D])", c.group(1))) if c else {}
    dk = dict(re.findall(r"(\d)\s*([AF])", d.group(1))) if d else {}
    return {int(k): v.lower() for k, v in ck.items()}, {int(k): v for k, v in dk.items()}


def main():
    SRC.mkdir(parents=True, exist_ok=True)
    subj, bar = {}, {}
    for pdf in sorted(RAW.glob("20*/*.pdf")):
        t = text(pdf)
        k = key(pdf, t)
        if k[1] is None:
            print("fără cheie:", pdf.relative_to(ROOT)); continue
        (bar if "BAREM DE EVALUARE" in t.upper() else subj)[k] = (pdf, t)
    by_year, problems = {}, []
    for k in sorted(subj):
        if k not in bar:
            problems.append(f"{k}: lipsește baremul"); continue
        (spdf, st), (bpdf, bt) = subj[k], bar[k]
        grile, tf = parse_subject(st)
        ck, dk = parse_barem(bt)
        if len(grile) != 5 or any(len(o) != 4 for _, _, o in grile) or len(ck) != 5:
            problems.append(f"{k}: C nu s-a extras curat ({len(grile)} itemi, chei {len(ck)})")
        if len(tf) != 3 or len(dk) != 3:
            problems.append(f"{k}: D nu s-a extras curat ({len(tf)} itemi, chei {len(dk)})")
        lines = [f"=== {k[0]} {k[1]} | {spdf.relative_to(RAW)}"]
        for n, stem, opts in grile:
            lines += [f"@ C{n} ? {chapter(stem, opts)}", f"Q: {stem}",
                      f"O: {' ;; '.join(opts)}", f"K: {ck.get(n, '?')}", "E:"]
        for n, s in tf:
            lines += [f"@ D{n} ? {chapter(s)}", f"T: {s}", f"K: {dk.get(n, '?')}", "E:"]
        by_year.setdefault(k[0], []).append("\n".join(lines))
    for y, blocks in by_year.items():
        out = SRC / f"official-{y}.txt"
        # fișierele existente au fost editate de mână: se adaugă doar sesiunile care lipsesc
        existing = out.read_text() if out.exists() else ""
        have = set(re.findall(r"^=== (\d{4} \w+)", existing, re.M))
        new = [b for b in blocks if re.match(r"=== (\d{4} \w+)", b).group(1) not in have]
        if not new:
            continue
        out.write_text((existing.rstrip() + "\n\n" if existing else "") + "\n\n".join(new) + "\n")
        print(f"{out.relative_to(ROOT)}: {len(new)} sesiuni noi")
    print(f"{len(subj)} subiecte, {len(bar)} bareme, {sum(len(b) for b in by_year.values())} perechi")
    for p in problems:
        print("!", p)
    for k in sorted(set(bar) - set(subj)):
        print(f"! {k}: barem fără subiect")


if __name__ == "__main__":
    sys.exit(main())
