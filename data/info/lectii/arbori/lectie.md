---
title: Arbori
subtitle: Arbori și arbori cu rădăcină, vector de tați, parcurgeri, arbori binari; fișă de pregătire pentru BAC
summary: Definiție și proprietăți, terminologie, vectorul de tați, parcurgeri, schimbarea rădăcinii și lanțul maxim, arbori binari și arbori parțiali. Cu 21 de grile, programe rezolvate și demonstrații interactive.
order: 3
---

### Cum este organizată fișa

- **Partea I — Arbori** (în programă): definiție și proprietăți, arbori cu rădăcină (terminologie), reprezentări (în special *vectorul de tați*), parcurgeri, schimbarea rădăcinii, lanțul de lungime maximă.
- **Partea II — Extensii.** **Arbori binari** (parcurgeri în preordine, inordine, postordine) și arbori cu aceeași ramificație la fiecare nod apar în culegeri și grile, dar nu sunt tratați explicit în programa pentru mate-info; **arborele parțial** leagă acest capitol de grafuri. Părțile sunt marcate clar.
- **Partea III — Probleme de tip BAC rezolvate** (grile și programe), apoi recapitularea formulelor și greșelile frecvente.
- Capitolul 1 ([grafuri](/info/resurse/grafuri)) e prerequisit: DFS, BFS, componente conexe, matrice de adiacență.

### Legenda casetelor

:::formule
Definiții și formule de învățat.
:::

:::retinut
Ideea esențială sau trucul care scutește de calcule.
:::

:::atentie
Greșeli frecvente la lucrare.
:::

:::exemplu
Exemple rezolvate pas cu pas. Încearcă să le rezolvi singur înainte să deschizi rezolvarea.
---
Rezolvările se deschid și se închid cu butonul, sau toate odată, din butonul de la începutul paginii.
:::

### Convenții folosite în toată fișa

- Nodurile se numerotează $1,\dots,n$. **Rădăcina are tatăl $0$** în vectorul de tați (așa apare în subiectele de BAC; unele culegeri folosesc $-1$ sau numerotare de la $0$, atenție la enunț).
- **Nivelul** rădăcinii este $0$; **înălțimea** arborelui este cel mai mare nivel, deci *numărul de muchii* al celui mai lung lanț de la rădăcină la o frunză. **Numărul de niveluri** este înălțimea$+1$. (Verifică mereu enunțul: unele probleme numără nodurile sau nivelurile, nu muchiile.)
- Programele C++ citesc din `arbore.in` (sau `graf.in`, `binar.in`; formatul e descris lângă fiecare program) și au fost verificate pe multe exemple, comparate cu o soluție de referință.
- Pseudocodul folosește notațiile din subiectele de BAC: `x ← y` pentru atribuire, `[a/b]` pentru câtul întreg, `a%b` pentru rest.

# Partea I — Arbori

## 1. Arbori: definiție și proprietăți

:::formule
**Arbore** (liber) = graf neorientat **conex** și **fără cicluri**. Un graf neorientat **fără cicluri** (nu neapărat conex) se numește **pădure**; fiecare componentă conexă a unei păduri este un arbore.

Pentru un graf $G$ cu $n$ noduri și $m$ muchii, următoarele afirmații sunt **echivalente**:
1. $G$ este arbore (conex și aciclic);
2. $G$ este conex și $m=n-1$;
3. $G$ este aciclic și $m=n-1$;
4. între oricare două noduri există **exact un** lanț elementar;
5. $G$ este conex, dar prin ștergerea oricărei muchii devine neconex (conex minimal);
6. $G$ este aciclic, dar prin adăugarea oricărei muchii noi apare exact un ciclu (aciclic maximal).

**Consecințe:** orice arbore cu $n\ge2$ noduri are cel puțin $2$ **frunze** (noduri de grad $1$); $\sum d(x)=2(n-1)$; o pădure cu $c$ componente conexe are $m=n-c$ muchii.
:::

::widget treecheck

:::grila Grilă: numărul de muchii al unui arbore
Câte muchii are un arbore cu 25 de noduri?
( ) 25
( ) 23
(x) 24
( ) 26
---
$m=n-1=25-1=\mathbf{24}$.
:::

:::grila Grilă: n=7, m=6, dar este arbore?
Un graf are 7 noduri și 6 muchii. Ce se poate afirma *sigur* despre el: este arbore, este conex, are cicluri, sau altceva?
(x) dacă este conex, atunci este arbore
( ) graful este conex
( ) graful este arbore
( ) graful are cel puțin un ciclu
---
Numărul $n-1$ de muchii este doar o condiție *necesară*: un graf cu $n-1$ muchii *conex* este arbore, la fel și unul *aciclic*, dar altfel graful poate avea un ciclu și să fie neconex: de exemplu triunghiul $1,2,3$ ($3$ muchii) împreună cu lanțul $4-5-6-7$ ($3$ muchii) are $7$ noduri, $6$ muchii și $2$ componente, deci nu e arbore (e ultimul exemplu din demonstrația de mai sus). Deci singura afirmație sigură este: **dacă graful este conex, atunci este arbore** (nu putem spune că e arbore, nici că e conex, nici că are cicluri).
:::

:::atentie
$m=n-1$ *nu* este suficient pentru a fi arbore: trebuie și conexitatea (sau aciclicitatea). Un graf cu $n-1$ muchii și un ciclu are neapărat cel puțin două componente conexe.
:::

:::retinut
**Test rapid pentru arbore:** citești $n$ și $m$; dacă $m\ne n-1$, răspunsul e `NU`; altfel verifici conexitatea cu un DFS (programul `a8_este_arbore.cpp`, secțiunea 7).
:::

## 2. Arbori cu rădăcină: terminologie

:::formule
**Arbore cu rădăcină** = arbore în care un nod este ales ca **rădăcină**. Atunci orice nod $x\ne$ rădăcină are un unic **tată** (părinte): nodul vecin cu $x$ aflat pe lanțul de la $x$ la rădăcină.
- **fiu** (descendent direct) al lui $x$: nod $y$ cu tatăl $x$; **frați**: noduri cu același tată;
- **frunză** (nod terminal): nod fără fii; **nod intern**: nod cu cel puțin un fiu;
- **ascendenți** ai lui $x$: nodurile de pe lanțul de la $x$ la rădăcină (fără $x$); **descendenți**: nodurile $y$ pentru care $x$ este ascendent al lui $y$;
- **nivelul** unui nod = numărul de muchii de la rădăcină la el (rădăcina: nivel $0$);
- **înălțimea** arborelui = nivelul maxim; **subarborele** lui $x$ = $x$ cu toți descendenții săi (arbore cu rădăcina $x$);
- **gradul** unui nod: $d(x)=$ (număr de fii) $+\,1$ dacă $x$ nu e rădăcină (gradul din graf!); **gradul arborelui**: numărul maxim de fii ai unui nod.
:::

Arborele $T_1$ (rădăcina $1$): $n=11$, înălțimea $3$, **frunze** $5,6,7,9,10,11$; noduri interne: $1,2,3,4,8$. Pentru nodul $4$: **tată** $1$; **frați** $2,3$; **fii** $8,9,10$; **descendenți** $8,9,10,11$ (11 e fiu al lui 8, deci descendent, nu fiu al lui 4); **ascendent**: doar $1$. Nivelul lui $4$ este $1$, gradul său în graf este $3+1=4$, iar subarborele lui $4$ are $5$ noduri. În demonstrația de mai jos poți verifica asta pe orice nod, apoi poți schimba rădăcina.

::widget treeexplorer T1

:::grila Grilă: câte noduri sunt pe un nivel?
În arborele $T_1$ (rădăcina $1$), câte noduri sunt pe nivelul $2$?
( ) 4
( ) 5
( ) 7
(x) 6
---
Nivelul 2 conține fiii nodurilor de nivel 1 ($2,3,4$): $5,6$ (fiii lui 2), $7$ (fiul lui 3) și $8,9,10$ (fiii lui 4), deci **6** noduri.
:::

:::atentie
Gradul unui nod din arbore (ca graf) *include* muchia către tată: rădăcina are gradul egal cu numărul de fii, orice alt nod are gradul egal cu numărul de fii$+1$. O **frunză** are gradul $1$, *cu excepția rădăcinii*: dacă rădăcina are un singur fiu, ea are tot gradul $1$ în graf, dar *nu* este frunză a arborelui cu rădăcină. Un arbore cu rădăcină cu un singur nod are rădăcina frunză.
:::

## 3. Reprezentări în memorie

:::formule
- **Vectorul de tați** $t[1..n]$: $t[i]=$ tatăl lui $i$, iar $t[r]=0$ pentru rădăcina $r$. E reprezentarea tipică la BAC pentru arbori cu rădăcină; memoria este $O(n)$.
- **Matricea de adiacență** (ca la grafuri): $a[i][j]=1\iff[i,j]$ muchie. Nu spune cine e rădăcina; rădăcina se dă separat.
- **Listele de fii**: pentru fiecare nod, lista fiilor (în C++: `vector<int> f[101]`).
- **Lista de muchii**: $n-1$ perechi $(x,y)$.
:::

Exemplu: vectorul $t=(0,1,1,2,2,3)$ descrie arborele cu rădăcina $1$, fiii lui 1: $2,3$; fiii lui 2: $4,5$; fiul lui 3: $6$; muchii: $[1,2],[1,3],[2,4],[2,5],[3,6]$. Scrie-ți propriul vector și vezi arborele:

::widget parents

**Citirea vectorului de tați, rădăcina, frunzele, gradul maxim, înălțimea.** Intrare `arbore.in`: $n$, apoi $t[1],\dots,t[n]$. Un nod este frunză dacă nu apare în $t$; gradul unui nod este numărul de apariții în $t$ (fiii), plus $1$ dacă nu e rădăcină.

::cod a1_tati.cpp | Vectorul de tați: rădăcină, frunze, grad maxim, înălțime

**De la muchii și rădăcină la vectorul de tați.** Intrare: $n$ și rădăcina $r$, apoi $n-1$ muchii. Se parcurge arborele în adâncime din $r$; când mergem de la $x$ la $y$, tatăl lui $y$ este $x$. Pentru muchiile lui $T_1$ cu $r=1$ se obține `0 1 1 1 2 2 3 4 4 4 8`; pentru $r=11$ se obține `4 1 1 8 2 2 3 11 4 4 0`.

::cod a3_muchii_tati.cpp | Din muchii și rădăcină în vectorul de tați

:::grila Grilă: vectorul de tați la schimbarea rădăcinii
Arborele cu muchiile $[1,2],[1,3],[2,4],[2,5],[3,6]$ are rădăcina $2$. Care este vectorul de tați?
( ) 0 1 1 2 2 3
(x) 2 0 1 2 2 3
( ) 2 0 2 2 2 3
( ) 2 0 1 1 1 3
---
Tatăl lui $2$ este $0$. Vecinii lui $2$ sunt $1,4,5$, deci $t[1]=t[4]=t[5]=2$. Vecinul lui $1$ diferit de $2$ este $3$, deci $t[3]=1$; apoi $t[6]=3$. Rezultat: $t=\mathbf{(2,0,1,2,2,3)}$. Atenție: vectorul pentru rădăcina $1$ ar fi $(0,1,1,2,2,3)$, deci un vector nemodificat ar fi greșit.
:::

:::retinut
**Recunoașterea din vector:** rădăcina este singura poziție cu $t[i]=0$; frunzele sunt numerele $1..n$ care *nu apar* în vector; numărul fiilor lui $x$ este numărul de apariții ale lui $x$ în vector; nivelul lui $i$ = câți pași $i\to t[i]\to\dots$ până la $0$.
:::

:::atentie
Un vector de tați valid are *exact un* $0$ și nu conține cicluri (urcând din orice nod se ajunge la rădăcină). La grile verifică asta înainte de a socoti: vectorul $(5,5,2,0,2,5,4,4)$ *nu* este un arbore ($2\to5\to2\to\dots$). Îl poți încerca mai sus, la „Exemple”.
:::

## 4. Parcurgeri, subarbori, înălțime

:::formule
Pentru un arbore cu rădăcină, DFS și BFS din rădăcină (fără tablou `viz`, fiindcă nu există cicluri: nu revenim spre tată):
- **în adâncime, în preordine**: se vizitează nodul, apoi, pe rând, subarborii fiilor (în ordinea crescătoare a numerelor);
- **pe niveluri** (BFS): nivel $0$, apoi nivel $1$ etc., fiecare nivel de la stânga la dreapta;
- $\mathrm{inalt}(x)=0$ dacă $x$ e frunză, altfel $1+\max\bigl(\mathrm{inalt}(y)\bigr)$ pentru $y$ fiu al lui $x$;
- $\mathrm{dim}(x)=1+\sum\mathrm{dim}(y)$ pentru fiii $y$ ai lui $x$ (numărul de noduri din subarbore).
:::

Pe $T_1$, pornind din rădăcina $1$, parcurgerea în adâncime (preordine) dă $1,2,5,6,3,7,4,8,11,9,10$, iar pe niveluri $1,2,3,4,5,6,7,8,9,10,11$ (aici coincide cu numerotarea, fiindcă fiii au fost numerotați crescător pe niveluri). Rulează-le pas cu pas: ia DFS, apoi BFS, din nodul 1.

::widget explore T1 dfs

::widget explore T1 bfs

$\mathrm{dim}$ pe $T_1$: $11,3,2,5,1,1,1,2,1,1,1$.

**Program:** din vectorul de tați se construiesc listele de fii; apoi preordine recursivă, parcurgere pe niveluri cu coadă, înălțime și mărimea subarborilor.

::cod a2_parcurgeri.cpp | Preordine, pe niveluri, înălțime, dimensiunea subarborilor

:::exemplu Exemplu: urmărire pentru subarborele lui 4
Calculăm $\mathrm{inalt}$ și $\mathrm{dim}$ de jos în sus.
---
$\mathrm{inalt}(11)=0$, $\mathrm{inalt}(9)=\mathrm{inalt}(10)=0$, $\mathrm{inalt}(8)=1+\mathrm{inalt}(11)=1$, $\mathrm{inalt}(4)=1+\max(1,0,0)=2$; $\ \mathrm{dim}(8)=1+1=2$, $\mathrm{dim}(4)=1+2+1+1=5$. Înălțimea lui $T_1$ este $1+\max(\mathrm{inalt}(2),\mathrm{inalt}(3),\mathrm{inalt}(4))=1+\max(1,1,2)=3$.
:::

:::atentie
Preordinea cu fiii în ordine crescătoare depinde de convenție (stânga la dreapta). La arbori binari (partea II) ordinea e dată de *fiul stâng* / *fiul drept*, nu de numere.
:::

## 5. Schimbarea rădăcinii, lanțul maxim, rădăcina optimă

:::formule
Un arbore *fără* rădăcină se poate privi cu orice nod ca rădăcină, iar înălțimea depinde de alegere:
- $h(r)$ = cea mai mare distanță (în muchii) de la $r$ la un alt nod (*excentricitatea* lui $r$);
- **diametrul** $D$ = lungimea (în muchii) a celui mai lung lanț elementar din arbore; capetele lui sunt frunze; $D=\max_r h(r)$;
- înălțimea **minimă** este $\left\lceil D/2\right\rceil$, atinsă dacă rădăcina este la mijlocul unui lanț de lungime $D$ (*centrul*); arborele are 1 centru dacă $D$ e par, 2 centre vecine dacă $D$ e impar;
- înălțimea **maximă** este $D$ și se atinge când rădăcina este o extremitate a unui lanț de lungime $D$; într-un arbore cu $n$ noduri, $D\le n-1$, cu egalitate exact când arborele este un singur lanț.
:::

Același $T_1$, cu rădăcina $1$, are înălțimea $3$; lanțul $5-2-1-4-8-11$ are $D=5$. Cu rădăcina $11$ înălțimea devine $5$. În demonstrația de mai sus, la „Schimbă rădăcina”, poți încerca orice nod: vezi înălțimea, lanțul maxim (roșu) și centrele (verde).

:::retinut
**Metoda rapidă la grilă:** găsește un lanț cel mai lung (de lungime $D$) și ia nodul din *mijlocul* lui ca rădăcină. Pentru $T_1$: lanțul $5-2-1-4-8-11$ are $5$ muchii, mijlocul este muchia $[1,4]$, deci rădăcina $1$ sau $4$ dă înălțimea minimă $\lceil5/2\rceil=3$.
:::

**Lungimea lanțului maxim (diametrul) cu două parcurgeri BFS.** Se pornește din orice nod $s$, se găsește cel mai îndepărtat nod $u$ (capăt al unui lanț maxim), apoi cel mai îndepărtat de $u$ este celălalt capăt $v$, iar distanța $u\to v$ este diametrul. Intrare: $n$, apoi $n-1$ muchii.

::cod a4_diametru.cpp | Diametrul cu două BFS

**Rădăcina care minimizează înălțimea** (varianta simplă: $O(n^3)$ cu matrice de adiacență ($O(n^2)$ cu liste), suficientă la BAC pentru $n\le100$): se încearcă pe rând fiecare nod ca rădăcină și se calculează înălțimea cu un BFS; se reține cea mai mică.

::cod a5_radacina_optima.cpp | Rădăcina care minimizează înălțimea

:::grila Grilă: lanțul maxim
Care este lungimea maximă (în muchii) a unui lanț elementar din arborele $T_1$?
( ) 6
( ) 4
(x) 5
( ) 3
---
Un lanț maxim are drept capete două frunze; aici $5-2-1-4-8-11$ are $5$ muchii și $6$ noduri. Altă variantă (de ex. $5-2-1-4-9$) are doar $4$ muchii. Răspuns: $\mathbf5$ ($6$ ar fi numărul de *noduri* de pe lanț, nu de muchii).
:::

# Partea II — Extensii față de programă

## 6. Arbori binari și arbori cu ramificație fixă

:::formule
**Arbore binar** = arbore cu rădăcină în care fiecare nod are cel mult $2$ fii, numiți **fiul stâng** și **fiul drept** (un fiu unic poate fi stâng sau drept: contează).
- pe nivelul $k$ sunt cel mult $2^k$ noduri; un arbore binar de înălțime $h$ are cel mult $2^{h+1}-1$ noduri;
- cu $n$ noduri: număr minim de niveluri $=\lceil\log_2(n+1)\rceil$; înălțimea maximă este $n-1$ (fiecare nod intern are un singur fiu);
- notând $n_0,n_1,n_2$ numărul de noduri cu $0,1,2$ fii: $n=n_0+n_1+n_2$ și $n_0=n_2+1$; deci numărul maxim de frunze este $\lceil n/2\rceil$ (pentru $n$ impar, toate nodurile interne au $2$ fii);
- **arbore binar plin**: fiecare nod are $0$ sau $2$ fii.

**Parcurgeri:** *preordine* (rădăcină, stâng, drept), *inordine* (stâng, rădăcină, drept), *postordine* (stâng, drept, rădăcină).

**Arbore cu ramificație fixă:** dacă fiecare nod intern are *exact* $k$ fii și $i$ este numărul nodurilor interne, atunci $n=k\,i+1$ și numărul de frunze este $(k-1)\,i+1$.
:::

Arborele binar $B_1$: $n=9$, înălțimea $3$, $4$ frunze. Nodul $1$ are fiul stâng $2$ și fiul drept $3$; $2$ are stâng $4$, drept $5$; $3$ are doar fiul drept $6$; $5$ are doar fiul stâng $7$; $6$ are stâng $8$, drept $9$.

::widget bintraversal B1

| Parcurgere | Rezultat pe $B_1$ |
|---|---|
| preordine | $1\ 2\ 4\ 5\ 7\ 3\ 6\ 8\ 9$ |
| inordine | $4\ 2\ 7\ 5\ 1\ 3\ 8\ 6\ 9$ |
| postordine | $4\ 7\ 5\ 2\ 8\ 9\ 6\ 3\ 1$ |

**Program** (intrare `binar.in`: $n$, apoi pentru nodurile $1..n$ câte o linie cu fiul stâng și fiul drept; $0$ = lipsește; rădăcina e nodul $1$):

::cod a6_binar.cpp | Parcurgeri pe arbore binar

:::grila Grilă: parcurgere în preordine
Care este parcurgerea în preordine a arborelui binar $B_1$ din figură?
( ) 4 7 5 2 8 9 6 3 1
( ) 1 2 3 4 5 6 7 8 9
( ) 4 2 7 5 1 3 8 6 9
(x) 1 2 4 5 7 3 6 8 9
---
Rădăcina $1$, apoi subarborele stâng al lui $1$ (rădăcina $2$, apoi $4$, apoi subarborele lui $5$: $5,7$), apoi subarborele drept ($3$, $6$, $8$, $9$): $\mathbf{1\ 2\ 4\ 5\ 7\ 3\ 6\ 8\ 9}$. (Postordinea ar fi $4\ 7\ 5\ 2\ 8\ 9\ 6\ 3\ 1$, iar inordinea $4\ 2\ 7\ 5\ 1\ 3\ 8\ 6\ 9$.)
:::

:::grila Grilă: niveluri și frunze la arbori binari
Un arbore binar are 40 de noduri. Care este numărul minim de niveluri și numărul maxim de frunze?
(x) 6 niveluri, 20 de frunze
( ) 5 niveluri, 20 de frunze
( ) 6 niveluri, 25 de frunze
( ) 5 niveluri, 25 de frunze
---
Minim de niveluri: $2^5-1=31<40\le2^6-1=63$, deci $6$ niveluri. Maximum de frunze: $\lceil40/2\rceil=\mathbf{20}$ (cu $n_1=1$, $n_2=19$, $n_0=n_2+1=20$).
:::

:::atentie
Numărul de niveluri $=$ înălțimea$+1$. Un arbore binar cu $31$ de noduri are cel puțin $5$ niveluri, dar înălțimea minimă este $4$. Citește dacă enunțul cere *niveluri* sau *înălțime*.
:::

## 7. Arbori parțiali; legătura cu grafurile

:::formule
**Arbore parțial** al unui graf conex $G=(X,U)$: graf parțial al lui $G$ (aceleași noduri, o parte din muchii) care este arbore; are $n-1$ muchii. Orice graf conex are cel puțin un arbore parțial (se obține, de exemplu, prin DFS sau BFS: muchiile prin care descoperim noduri noi).

Numărul de muchii de eliminat pentru a obține un arbore parțial: $m-n+1$. Pentru un graf cu $c$ componente conexe: $m-n+c$ muchii de eliminat și rezultă o *pădure parțială* (câte un arbore parțial pe componentă). Pentru a face arbore o pădure cu $c$ componente se adaugă $c-1$ muchii.
:::

Graful $n=6$, $m=8$ (conex) de mai jos: DFS din $1$ adaugă (în roșu) muchiile $[1,2],[2,3],[3,5],[5,4],[4,6]$, arborele parțial. Cele neroșii, $[1,3],[2,4],[5,6]$, sunt eliminate: $m-n+1=3$. Rulează DFS-ul pas cu pas.

::widget explore S dfs

**Arbore parțial prin DFS** (intrare `graf.in`: $n\ m$, apoi muchiile; graful e conex). Programul scrie muchiile arborelui și numărul de muchii eliminate.

::cod a7_partial.cpp | Arbore parțial prin DFS

**Testul „este arbore?”** (conex și $m=n-1$):

::cod a8_este_arbore.cpp | Este arbore?

:::grila Grilă: muchii de eliminat
Un graf conex are 6 noduri și 8 muchii. Câte muchii trebuie eliminate, cel puțin, ca să devină arbore?
( ) 4
(x) 3
( ) 5
( ) 14
---
$m-n+1=8-6+1=\mathbf3$ (rămân $5=n-1$ muchii).
:::

:::atentie
*Subarbore* (al unui arbore cu rădăcină) $\ne$ *arbore parțial* (al unui graf): subarborele lui $x$ conține $x$ și descendenții săi; arborele parțial conține *toate* nodurile grafului.
:::

# Partea III — Probleme de tip BAC rezolvate

## 8. Grile

Vectorul de tați folosit la mai multe grile: $t=(2,0,2,2,2,3,3,6,6)$ ($n=9$, rădăcina $2$; fiii lui $2$: $1,3,4,5$; ai lui $3$: $6,7$; ai lui $6$: $8,9$). Îl poți desena în demonstrația de la secțiunea 3, la „vectorul din G3”.

:::grila G1. Pădure
O pădure are 12 noduri și 3 arbori (componente conexe). Câte muchii are?
( ) 12
( ) 3
( ) 15
(x) 9
---
$m=n-c=12-3=\mathbf9$.
:::

:::grila G2. Frunze din gradele nodurilor
Un arbore cu 8 noduri are un nod de grad 4, un nod de grad 3, un nod de grad 2, iar restul nodurilor sunt frunze. Câte frunze are?
( ) 4
( ) 3
(x) 5
( ) 6
---
Nodurile de grad $>1$ sunt $3$, deci frunzele sunt $8-3=\mathbf5$. Verificare: $4+3+2+5\cdot1=14=2(n-1)$.
:::

:::grila G3. Frunze din vectorul de tați
Un arbore cu 9 noduri are vectorul de tați $(2,0,2,2,2,3,3,6,6)$. Câte frunze are?
(x) 6
( ) 5
( ) 7
( ) 4
---
Nodurile care apar în vector: $2,3,6$ (și $0$ nu e nod). Frunzele sunt nodurile $1,4,5,7,8,9$ care *nu apar*: $\mathbf6$.
:::

:::grila G4. Înălțimea din vectorul de tați
Care este înălțimea arborelui din G3?
( ) 4
(x) 3
( ) 2
( ) 9
---
Cel mai adânc nod: $9\to6\to3\to2$, deci $3$ muchii. Răspuns: $\mathbf3$.
:::

:::grila G5. Nodul de grad maxim
Care este nodul de grad maxim în arborele din G3?
( ) 3
( ) 6
(x) 2
( ) 4
---
Nodul $2$ apare de $4$ ori în vector și e rădăcină: grad $4$. Nodul $3$ apare de $2$ ori, nu e rădăcină: grad $3$. Nodul $6$: $2+1=3$. Răspuns: $\mathbf2$.
:::

:::grila G6. Rădăcina care minimizează înălțimea
Arborele din G3 se reorientează alegând altă rădăcină. Care nod, ales rădăcină, dă înălțimea minimă?
( ) 6
( ) 2
( ) 8
(x) 3
---
Cel mai lung lanț: $8-6-3-2-1$ (4 muchii), cu mijlocul în $3$. Cu rădăcina $3$, nivelurile sunt: $3$; $2,6,7$; $1,4,5,8,9$: înălțimea $2$, minimă ($\lceil4/2\rceil=2$). Răspuns: $\mathbf3$.
:::

:::grila G7. Descendenți direcți și înălțime de subarbore
În arborele $T_1$ (rădăcina $1$, muchiile $[1,2],[1,3],[1,4],[2,5],[2,6],[3,7],[4,8],[4,9],[4,10],[8,11]$), câți descendenți direcți are nodul $4$ și care este înălțimea subarborelui cu rădăcina $4$?
( ) 4 descendenți direcți, h=2
(x) 3 descendenți direcți, h=2
( ) 5 descendenți direcți, h=1
( ) 3 descendenți direcți, h=3
---
Fiii lui $4$: $8,9,10$ (**3**). Subarborele: $4\to8\to11$ are $2$ muchii, deci $h=\mathbf2$.
:::

:::grila G8. Niveluri minime
Un arbore binar are 50 de noduri. Care este numărul minim de niveluri?
(x) 6
( ) 7
( ) 5
( ) 25
---
$2^5-1=31<50\le2^6-1=63$, deci $\mathbf6$ niveluri.
:::

:::grila G9. Frunze maxime
Un arbore binar (fiecare nod are $0$, $1$ sau $2$ fii) are 50 de noduri. Care este numărul maxim de frunze?
( ) 26
( ) 24
( ) 20
(x) 25
---
$n_0=n_2+1$, $n=n_0+n_1+n_2=2n_0-1+n_1$, deci $n_0=\frac{n+1-n_1}2$, maxim când $n_1$ e cât mai mic ($n_1=1$ pentru $n$ par): $n_0=\frac{50}2=\mathbf{25}$.
:::

:::grila G10. Ramificație fixă
Într-un arbore cu 31 de noduri fiecare nod intern are exact 3 fii. Câte frunze are?
( ) 10
(x) 21
( ) 30
( ) 11
---
$n=3i+1\Rightarrow i=10$ noduri interne, frunze $=31-10=\mathbf{21}$ (sau $(k-1)i+1=2\cdot10+1=21$).
:::

:::grila G11. Postordine
Care este parcurgerea în postordine a arborelui $B_1$ din secțiunea 6?
( ) 1 2 4 5 7 3 6 8 9
( ) 4 2 7 5 1 3 8 6 9
(x) 4 7 5 2 8 9 6 3 1
( ) 1 3 6 9 8 2 5 7 4
---
Stâng, drept, apoi rădăcina: subarborele lui $2$ dă $4\ 7\ 5\ 2$, subarborele lui $3$ dă $8\ 9\ 6\ 3$, apoi $1$: $\mathbf{4\ 7\ 5\ 2\ 8\ 9\ 6\ 3\ 1}$.
:::

:::grila G12. Arbore parțial
Un graf conex are 9 noduri și 14 muchii. Câte muchii trebuie eliminate ca să se obțină un arbore parțial?
(x) 6
( ) 5
( ) 14
( ) 9
---
$m-n+1=14-9+1=\mathbf6$.
:::

:::grila G13. Muchii de adăugat
Un graf cu 10 noduri este aciclic și are 3 componente conexe. Câte muchii trebuie adăugate, minim, ca să devină arbore?
( ) 3
( ) 7
( ) 1
(x) 2
---
Are $m=n-c=7$ muchii; arborele are $9$. Se adaugă $\mathbf{c-1=2}$ muchii (câte una între componente).
:::

## 9. Probleme cu programe

:::exemplu P1. Subprograme pe vectorul de tați
**Enunț.** Se dă un arbore prin vectorul de tați și două noduri $x,y$. Scrieți subprogramele care determină nivelul lui $x$, înălțimea arborelui și dacă $x$ este ascendent al lui $y$.
---
**Idee.** Nivelul se obține urcând din $x$ până la tatăl $0$. Înălțimea este maximul nivelurilor. $x$ este ascendent al lui $y$ dacă, urcând din $y$ (fără a începe cu $y$ însuși), ajungem la $x$. Intrare: $n$, vectorul de tați, apoi $x\ y$.

::cod a9_subprograme.cpp | Subprograme pe vectorul de tați
:::

### P2. Pseudocod: ce număr se afișează?

**Enunț.** Se consideră algoritmul, unde $t[1..n]$ este vectorul de tați al unui arbore.

:::pseudo
citește n, t[1..n]
k ← 0
pentru i ← 1, n execută
  p ← 0
  pentru j ← 1, n execută
    dacă t[j] = i atunci p ← p + 1
  dacă p = 0 atunci k ← k + 1
scrie k
:::

a) Ce se afișează pentru $n=9$, $t=(2,0,2,2,2,3,3,6,6)$? b) Ce reprezintă $k$ în general?

:::raspuns Rezolvarea
**Rezolvare.** Bucla interioară numără în $p$ câți fii are nodul $i$. Dacă $p=0$, nodul $i$ nu e tată pentru nimeni, deci e frunză. Pentru $i=1,\dots,9$: $p$ ia valorile $0,4,2,0,0,2,0,0,0$ (nodul $2$ apare de 4 ori, $3$ de 2 ori, $6$ de 2 ori), deci $p=0$ pentru $i=1,4,5,7,8,9$: $\mathbf{k=6}$. În general, **$k$ este numărul de frunze**. Algoritmul e $O(n^2)$; programul `a1_tati.cpp` face același lucru în $O(n)$ cu un vector de numărare.
:::

::widget leafcount

:::exemplu P3. Rădăcina optimă și lanțul maxim
Soluțiile sunt programele din secțiunea 5 (`a4_diametru.cpp`, `a5_radacina_optima.cpp`).
---
Observă legătura: dacă diametrul este $D$, înălțimea minimă este $\lceil D/2\rceil$, iar rădăcinile optime sunt nodurile din mijlocul lanțului.
:::

:::exemplu P4. Este arbore? Arbore parțial
Soluțiile sunt programele din secțiunea 7 (`a8_este_arbore.cpp`, `a7_partial.cpp`).
---
La BAC, aceeași idee apare ca „câte muchii trebuie eliminate / adăugate”, calculate direct cu $m-n+1$ sau $c-1$.
:::

## 10. Recapitulare: formule și greșeli frecvente

:::formule
| | |
|---|---|
| $m=n-1$ (+ conex sau aciclic) | arbore |
| $m=n-c$ | pădure cu $c$ componente |
| $\ge2$ frunze, $\sum d=2(n-1)$ | arbore cu $n\ge2$ noduri |
| nivel$(r)=0$, înălțime $=$ nivel maxim | arbore cu rădăcină |
| frunze $=$ noduri care nu apar în $t$ | vector de tați |
| $d(x)=$ (de câte ori apare $x$ în $t$) $+\,1$ dacă $t[x]\ne0$ | gradul unui nod |
| $D\le n-1$, $h_{\min}=\lceil D/2\rceil$, $h_{\max}=D$ | diametru și înălțime la schimbarea rădăcinii |
| $\le2^k$ noduri pe nivelul $k$, $\le2^{h+1}-1$ în total | arbore binar |
| niveluri minime $=\lceil\log_2(n+1)\rceil$ | arbore binar cu $n$ noduri |
| $n_0=n_2+1$, frunze max $=\lceil n/2\rceil$ | arbore binar |
| $n=k\,i+1$, frunze $=(k-1)i+1$ | fiecare nod intern are exact $k$ fii |
| $m-n+1$ / $m-n+c$ | muchii de eliminat pentru arbore / pădure parțială |
| $c-1$ | muchii de adăugat unei păduri pentru a deveni arbore |
:::

:::atentie
- $m=n-1$ *nu* înseamnă arbore: trebuie și conex (sau aciclic).
- Rădăcina are tatăl $0$ în vector; verifică dacă enunțul folosește $0$ sau $-1$ și numerotare de la $1$ sau $0$.
- Gradul din graf $\ne$ numărul de fii: pentru nodurile nerădăcină adaugă $1$ (muchia spre tată).
- Înălțime (muchii) $\ne$ număr de niveluri (muchii$+1$) $\ne$ număr de noduri pe lanț.
- Descendenți $\ne$ descendenți direcți (fii); subarbore $\ne$ arbore parțial.
- La arbori binari, un singur fiu poate fi stâng sau drept: preordinea/inordinea diferă.
- Vectorul de tați trebuie să fie un arbore (un singur $0$, fără cicluri).
:::

### Exersează pe site

Grilele din subiectele oficiale la acest capitol sunt la [Arbori](/info/capitol/arbori).

### Surse

Programa pentru BAC la informatică (mate-info), capitolul „Arbori”; exerciții tip grilă din culegeri de pregătire pentru BAC (vector de tați, nivel, înălțime, arbori binari, parcurgeri), reformulate; subiectele de simulare folosite la capitolul 1.
