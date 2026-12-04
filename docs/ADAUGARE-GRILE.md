# Cum adăugăm grile

Doar pentru biologie (mate: `docs/MATE.md`). Stare la 2026-11-29: **413 grile**, toate din subiectele oficiale de BAC 2015–2027 (Subiectul I.C și I.D). Lipsesc
complet *Genetică moleculară* și *Genetică umană*, iar *Alcătuirea corpului uman* are doar 3 grile.

## 1. Cum intră o grilă în aplicație

```
PDF oficial ──prepare.py──► data/bio/src/*.txt ──build.py──► data/bio/questions/*.json ──► aplicația (la repornire)
                            (aici se editează)            (generat, nu se editează)
```

Formatul din `data/bio/src/` (detalii în capul fișierului `pipeline/bio/build.py`):

```
=== 2024 V04 | 2024/E_d_anat_fiz_gen_ec_um_2024_var_04_LRO.pdf
@ C1 digestia
Q: Bila:
O: are rol în emulsionarea grăsimilor ;; conține enzime ;; e secretată de pancreas ;; digeră proteinele
K: a
E: (opțional) explicație
@ D1 excretia ok
T: Urina este depozitată în uretere.
K: F
E: Urina este depozitată în vezica urinară.
```

- `@ <item> <capitol>`: capitolul e un `id` din `data/bio/taxonomy.json`. Un `?` în fața capitolului înseamnă „ghicit,
  de verificat”. `build.py` refuză să compileze până nu e șters.
- `ok` la finalul rândului `@` = grilă revizuită de un om (`review_status: approved`). Fără `ok` rămâne `draft`.
- `K:` litera corectă (a–d), sau `A`/`F` la adevărat-fals. La `F`, `E:` e afirmația corectată, schimbată parțial,
  fără negație (regula de la BAC).

După orice modificare:

```bash
npm run data        # build.py + validate.py
npm run build       # apoi repornește aplicația; întrebările se citesc la pornire
```

## 2. Surse, în ordinea utilității

### A. Subiecte oficiale de BAC, încă neimportate (cel mai sigur: cheia vine din barem)

Fiecare pereche subiect + barem dă 5 grile (I.C) + 3 adevărat/fals (I.D).

| Ce | Unde | Note |
|---|---|---|
| 2015 var. 2 | avem doar baremul | caută subiectul (hotnews.ro, ebacalaureat.ro) |
| Sesiunea specială 2026 | alba24.ro (`Subiect-Anatomie-Bac-special-2026.pdf` + barem) | |
| 2010–2014 | hotnews.ro, stirileprotv.ro, ebacalaureat.ro | numele fișierelor diferă de la an la an |
| 2008–2009 | de căutat | ar fi existat seturi mari de variante; neconfirmat |

Pași: adaugă URL-urile în `data/bio/urls.txt`, descarcă PDF-urile în `data/bio/raw/<an>/`, rulează
`python3 pipeline/bio/prepare.py`. Scriptul adaugă doar sesiunile noi la `data/bio/src/official-<an>.txt` (nu atinge ce e
deja editat) și marchează capitolele cu `?`. Apoi: verifici capitolele, scrii corecturile pentru afirmațiile false
și rulezi `npm run data`.

`prepare.py` recunoaște formatul obișnuit (variante `a)`–`d)` și „1c; 2b; …” în barem) și pe cel din 2027 (`A.`–`D.`,
câte un rând pe cheie). Dacă un PDF nu se extrage curat, scriptul spune ce lipsește; atunci blocul se scrie de mână.

### B. Teste de antrenament oficiale (CNEE, 2020 și 2021)

Ministerul a publicat seturi de teste numerotate cu bareme, în același format ca BAC-ul, de exemplu
`E_d_anat_fiz_gen_ec_um_2020_test_09.pdf` (alba24.ro) și `E_d_anat_fiz_gen_ec_um_2021_Test_09.pdf` (ziarulunirea.ro).
De verificat câte sunt. Intră exact ca la A, cu o sesiune nouă (de ex. `=== 2020 T09`). Pentru asta `prepare.py`
trebuie învățat să recunoască `test_NN` în numele fișierului, ca pe `model` și `simulare`.

### C. Teste de antrenament ale inspectoratelor (ISJ)

ISJ Constanța publică teste și bareme de antrenament pentru BAC (2025, 2026; adunate pe edupedu.ro), iar ISJ
Dâmbovița are teste lunare (isj-db.ro, „Teste de antrenament”). Sunt publice și în formatul BAC, dar nu sunt
subiecte oficiale. În aplicație eticheta sursei trebuie să spună asta (de ex. „Test de antrenament, ISJ Constanța
2025”), iar calitatea se verifică mai atent.

### D. Ce n-am folosit încă din subiectele pe care le avem

- **I.A (completare, 4p)**: o afirmație cu două spații libere. Devine grilă cu 4 variante dacă îi scriem 3
  distractori (răspunsul vine din barem). Aduce încă ~55 de grile.
- **I.B (numiți / asociați)**: se poate transforma doar parțial; mai bine ca adevărat-fals scrise de noi.

### E. Probleme generate din cod (Subiectul al II-lea)

Pentru genetică moleculară, singura cale bună: un generator care inventează un fragment de ADN (număr de
nucleotide, câte au A sau C, o secvență pe o catenă) și calculează răspunsul (numărul de G, catena complementară,
legăturile duble și triple). Distractorii vin din greșelile tipice: A=T confundat cu G≡C, uitat înmulțirea cu 2,
catena citită invers. Răspunsul e corect prin construcție, iar numărul de grile e nelimitat. Același tip de
generator merge pentru grupe sanguine (cine poate dona cui), volume respiratorii și debit cardiac.

### F. Grile scrise de noi pe programă

Pentru *Genetică umană*, *Ecologie umană* și *Alcătuirea corpului uman*: grile scrise pe fiecare temă din
`data/bio/taxonomy.json`, verificate pe manual (Corint) și pe ghidul Ene (`data/bio/sources.md`). Intră în fișiere
`data/bio/src/generated-<capitol>.txt` cu antetul `=== gen <capitol>` și itemi `@ G1 <capitol>`, `@ G2 <capitol>`, …
Rămân `draft` până le citește cineva care știe materia.

### G. Olimpiada de biologie, clasa a XI-a (etapa județeană)

Subiecte și bareme publice (edupedu.ro, pe ani). Grile mai grele decât la BAC, cu complement simplu și multiplu,
bune pentru un nivel „avansat”. Aplicația nu știe încă grile cu mai multe răspunsuri corecte; până atunci se pot
folosi doar cele cu complement simplu. Atenție: programa olimpiadei e mai largă decât cea de BAC.

### Ce nu folosim

- **Culegeri și ghiduri** (ghidul Ene, Paralela 45, Corint etc.) și **platforme** (ginamed.ro): drepturi de autor.
  Le folosim doar ca referință pentru fapte, nu copiem grile sau text.
- **Subiectele din Republica Moldova** (ANCE): altă programă.

## 3. Înainte să marchezi o grilă cu `ok`

- Capitolul e cel corect (enunțul, nu variantele, decide capitolul).
- Exact un răspuns corect; distractorii sunt plauzibili, dar clar greșiți conform programei.
- La adevărat-fals fals: corectura schimbă un singur element și nu folosește negația.
- Fără figuri: itemii care cer o imagine se sar deocamdată.
- Duplicatele exacte le elimină `build.py`. Cele aproape identice (aceeași întrebare, alte variante) rămân,
  pentru că sunt grile diferite.
