# Matematică (M_mate-info, Subiectul I)

Importată din `subiectul-1`. Doar subiecte și bareme oficiale. Variantele din 2008 (cele 100 de variante M1) nu au barem
în sursă, deci răspunsurile lor sunt calculate de model; întrebările au `source.note` și afișează nota.

## Date

Exercițiile se scriu în format compact în `data/mate/src/*.txt` și se compilează în JSON (formatul comun, cu `format: "tex"`):

```bash
python3 pipeline/mate/build.py && python3 pipeline/validate.py
```

Formatul e descris în capul lui `pipeline/mate/build.py`. Răspunsul corect și cei 3 distractori se amestecă determinist
după id, deci cheia nu se mută între rulări. `data/mate/questions/*.json` nu se editează de mână.

Flashcardurile cu formule: `data/mate/flashcards/*.txt` → `python3 pipeline/mate/build_cards.py` → `data/mate/flashcards.json`.

Fluxul pentru subiecte noi:
1. `pipeline/mate/download.sh` descarcă PDF-urile din `data/mate/urls.txt` în `data/mate/raw/` (surse în `data/mate/sources.md`).
2. `python3 pipeline/mate/prepare.py` scoate textul Subiectului I + barem în `data/mate/work/`.
3. `python3 pipeline/mate/render.py <id>...` randează enunțurile ca imagini (textul PDF pierde radicalii și exponenții, deci se citește vizual).
4. Exercițiile se scriu în `data/mate/src/` (enunț, răspuns din barem, 3 distractori, rezolvare, temă) și se rulează build + validate.

Itemii de tip „Arătați că …” au fost rescriși ca întrebări cu răspuns („Calculați …”, „Determinați …”), ca să poată fi grilă.
Toate exercițiile sunt `draft`. Capitolele (11) sunt în `data/mate/taxonomy.json`; fiecare exercițiu are exact o temă.

Scripturile de randare (`render.py`, `batch.py`, `hundred.py`) cer `pdftoppm`/Pillow și PDF-urile din `data/mate/raw/`.
