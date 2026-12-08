# Lecții (Resurse)

Fiecare materie poate avea lecții în `data/<materie>/lectii/<lecție>/`. Dacă există cel puțin una, în meniu apare „Resurse” (`/<materie>/resurse`). Pagina lecției (`/<materie>/resurse/<lecție>`) are cuprins, grile și demonstrații interactive, rezolvări care se deschid, programe cu copiere și două butoane pentru PDF (`/pdf` deschide, `/pdf?download=1` descarcă). Totul cere cont, inclusiv PDF-ul.

```
data/info/lectii/grafuri/
  lectie.md      textul lecției (format mai jos)
  figuri.json    grafurile desenate (coordonate, muchii)
  cod/*.cpp      programele, incluse cu ::cod
  lectie.pdf     fișierul de descărcat
```

Lecția „Grafuri” vine din `~/Dev/teaching/local/stefan/bac/pregatire/01-grafuri` (LaTeX). Pagina e o portare făcută de mână, deci la o modificare în `.tex` se actualizează și `lectie.md`, și se copiază din nou PDF-ul și `cod/`.

Lecție nouă: un director nou cu `lectie.md` (cadrul `---` cu `title`, `subtitle`, `summary`, `order`), iar restul după nevoie. Nu e nimic de înregistrat în altă parte. La dezvoltare modificările se văd la reîncărcarea paginii; în producție lecțiile se țin în memorie până la repornire.

## Formatul `lectie.md`

Markdown mic, cu formule KaTeX între `$…$`, `$$…$$` pe rând separat, `**aldin**`, `*cursiv*`, `` `cod` ``, `[text](/cale)`, liste cu `-` sau `1.` și tabele cu `|`. Un tabel cu antet gol (`| | |`) devine tabel de definiții.

| Sintaxă | Ce face |
|---|---|
| `# Titlu` | partea lecției (în cuprins) |
| `## 1. Titlu` | secțiune (în cuprins) |
| `### Titlu` | subsecțiune |
| `:::formule` / `:::retinut` / `:::atentie` | casete colorate; titlul poate fi schimbat: `:::formule Alt titlu` |
| `:::exemplu Titlu` | exemplu; ce urmează după un rând `---` se ascunde într-un „Arată rezolvarea” |
| `:::grila Titlu` | grilă interactivă, vezi mai jos |
| `:::pseudo` | pseudocod; indentarea contează (2 spații = un nivel), `**cuvânt**` pentru cuvintele cheie |
| `::cod fișier.cpp \| Titlu` | program din `cod/`, colorat, cu „Copiază” și închidere |
| `::fig Nume \| legendă` | figură din `figuri.json` |
| `::figs A B C \| legenda A \| legenda B \| legenda C` | mai multe figuri pe un rând |
| `::widget …` | demonstrație interactivă, vezi mai jos |

Containerele se închid cu un rând `:::` și nu se imbrică.

Grila: enunțul, apoi variantele, apoi `---` și explicația. Varianta corectă se marchează cu `(x)`, celelalte cu `( )`; trebuie să fie exact una, altfel pagina dă eroare. Titlul grilei e text simplu, fără formule. Pune răspunsul corect pe poziții diferite de la o grilă la alta.

```
:::grila Grilă: graf complementar
Un graf $G$ are 10 noduri și 30 de muchii. Câte muchii are $\overline G$?
( ) 30
( ) 45
(x) 15
( ) 60
---
$K_{10}$ are $45$ de muchii, deci $45-30=15$.
:::
```

## Figuri

`figuri.json`: un obiect cu grafuri. Coordonatele sunt în „cm”, ca în TikZ (y în sus). Câmpuri: `nodes` (`"id": [x, y]`), `edges` (`[u, v]` sau `[u, v, {"bend": 14, "dashed": true, "color": "red"}]`), `directed`, `labels` (text în nod), `fills` (`blue`, `grn`, `amb`, `red`), `texts` (text liber în figură) și `alt` (muchiile complementarului, pentru `complement`). `bend` curbează muchia, în pixeli, spre stânga sensului u→v.

## Demonstrații (`::widget`)

Toate calculează singure pașii din graful dat, deci merg pe orice figură.

| Widget | Ce arată |
|---|---|
| `::widget explore G1 dfs` / `bfs` | DFS sau BFS pas cu pas, din nodul ales (butoane sau clic pe nod), cu stivă sau coadă și ordinea vizitării |
| `::widget topsort T` | sortare topologică cu grade interioare, pentru un graf orientat aciclic |
| `::widget plusminus D1` | algoritmul plus–minus pentru un nod ales, apoi toate componentele tare conexe |
| `::widget repr G1` | matrice, liste și lista de muchii; clic pe un nod îi arată linia în fiecare |
| `::widget complement P4` | graful, complementarul lui sau amândouă (cere `alt` în figură) |
| `::widget components H` | componentele conexe, colorate la cerere |
| `::widget chains G1` | verificator de lanțuri: scrii sau apeși nodurile și afli dacă e lanț elementar, simplu, compus, ciclu sau nimic |
| `::widget strcells` / `stredit` / `words` / `caesar` / `rle` | lecția „Șiruri”, fără figură: șirul în memorie, ștergere și inserare pas cu pas, cuvinte și `strtok`, Cezar, comprimare (`widgets-str.tsx`) |
| `::widget stiva` / `ordine` / `fibtree` / `hanoi` | lecția „Recursivitate”, fără figură: stiva apelurilor la factorial, afișare înainte/după apel, arborele de apeluri la Fibonacci (clic pe nod luminează argumentele egale), Hanoi (`widgets-rec.tsx`) |
| `::widget bttree` / `kthcomb` / `queens` | lecția „Backtracking”, fără figură: arborele de căutare la permutări (nivelurile, încercările respinse, frunzele în ordine), al k-lea element la combinări prin sărirea ramurilor, problema reginelor până la prima soluție (`widgets-bt.tsx`) |
| `::widget shift` / `merge` / `sortdemo` | lecția „Vectori”, fără figură: inserare și ștergere cu deplasarea elementelor, interclasare cu doi indici (comparări numărate), selecție și bubble sort cu schimbări, comparări și inversiuni (`widgets-vec.tsx`) |
| `::widget zone` / `spiral` / `transf` | lecția „Matrici”, fără figură: zonele și diagonalele unei matrici pătratice (condiție, număr de elemente, sumă), parcurgerea în spirală cu marginile li/ls/ci/cs, transpusă/rotire/oglindire cu locul unde ajunge fiecare element (`widgets-mat.tsx`) |
| `::widget growth` / `loops` / `steps` | lecția „Eficiență”, fără figură: creșterea claselor de complexitate și ce încape în o secundă, numărul exact de execuții pentru modelele de cicluri, pașii la căutare binară, primalitate, Euclid, putere rapidă și Fibonacci (`widgets-eff.tsx`) |

Cod: `lib/lessons.ts` (citirea fișierelor), `components/lesson/parse.ts` (formatul), `render.tsx` (blocuri → React), `widgets.tsx` și `graph-algos.ts` (demonstrațiile), `Graph.tsx` (desenul SVG). Stilurile sunt în `app/globals.css`, la secțiunea „lecții”.

## De avut în vedere

- Pentru lecții din alte materii (mate, bio) widgeturile de grafuri nu ajută; formatul și restul componentelor merg la fel.
- Programele din lecții se colorează cu un colorator mic pentru C/C++ (`components/lesson/highlight.ts`), nu cu o bibliotecă.
- Grilele din lecții nu se salvează în progres și nu intră în clasament; sunt doar pentru învățat. Exersarea cu progres rămâne în `/<materie>/capitol/…`.

## Fluxul BUILD&PUBLISH (lecții noi sau actualizate)

Lecțiile vin de la o sesiune generatoare (`~/Dev/teaching/local/stefan/bac/pregatire/<NN>-<slug>/`), după verificare de către un al doilea model. Sesiunea aceasta primește mesajul `BUILD&PUBLISH: <cale>/HANDOFF.md`.

1. Citește `HANDOFF.md`: `STATUS: APPROVED`, slug propus, titlu, subtitlu, structura, figurile (`% FIG: <tip>`), grilele cu litera corectă, extensiile față de programă și îndoielile rămase, demonstrațiile propuse. Sursa e `<slug>.tex` cu `cod/*.cpp` și PDF-ul final.
2. Creează `data/<materie>/lectii/<slug>/` cu `lectie.md` (`title`, `subtitle`, `summary`, `order`), `figuri.json` (`{}` dacă nu sunt grafuri), `cod/*.cpp` copiat și `lectie.pdf` copiat. La actualizare se refac și textul, și `cod/`, și PDF-ul.
3. Portarea din `.tex`: `\section` → `## N.`, `\section*` de parte → `# Partea …`, `formule`/`retinut`/`atentie`/`exemplu` → `:::…`, `\lstinputlisting{cod/x.cpp}` → `::cod x.cpp | Titlu`, `\texttt` → cod inline, formule `$…$`.
4. Grilele: comentariile `% VARIANTE: a) … b) …` și `% CORECT: <literă>` devin variantele `( )`/`(x)`, în ordinea din sursă (generatorul a distribuit deja literele corecte). Codul din enunț se scrie ca rânduri separate de cod inline, fiindcă nu există blocuri de cod în grile. Explicația merge după `---`.
5. Figurile `% FIG:` care nu sunt grafuri se înlocuiesc cu un widget (vezi tabelul); demonstrațiile propuse în handoff se fac ca widgeturi proprii (`widgets-<temă>.tsx`, înregistrate în `render.tsx`).
6. Verificare: `npx tsc --noEmit`, pagina în `grilebac-dev` (grilele, programele, demonstrațiile cu valori comparate cu PDF-ul), apoi commit. Din 2026-12-08 se face și `git push` imediat, fără alt OK (Railway face deploy automat). Alte modificări rămân doar la cererea utilizatorului.
7. Raportează observațiile din handoff care rămân deschise (distractori scriși de generator, împărțirea pe părți dedusă fără programa oficială, figuri neportate).
