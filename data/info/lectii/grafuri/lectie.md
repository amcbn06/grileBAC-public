---
title: Grafuri
subtitle: Capitolul 1 — grafuri neorientate și orientate
summary: Terminologie, tipuri de grafuri, lanțuri și conexitate, reprezentări în memorie, parcurgeri DFS și BFS, grafuri orientate, tare conexitate, sortare topologică. Cu grile și programe rezolvate.
order: 1
---

### Cum este organizată fișa

- **Partea I — Grafuri neorientate** (în programă, cap. 11.1): terminologie, tipuri de grafuri, lanțuri și conexitate, reprezentări în memorie, parcurgeri.
- **Partea II — Grafuri orientate.** **Nu apar explicit în programa pentru mate-info**, dar au apărut în subiecte (simularea din decembrie 2025, itemul I.5, cere arce de adăugat pentru tare conexitate). Sunt marcate clar ca extensie.
- **Partea III — Probleme de tip BAC rezolvate** (grile și programe), apoi recapitularea formulelor și greșelile frecvente.
- Arborii sunt capitolul 2 (separat), dar graful aciclic conex apare aici ca legătură.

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
Așa arată o rezolvare: se deschide și se închide cu butonul de mai sus, sau toate odată, din butonul de la începutul paginii.
:::

Programele C++ citesc din fișierul `graf.in` (prima linie `n m`, apoi `m` linii cu câte o muchie sau un arc) și au fost verificate cu o soluție de referință (Python) pe mii de grafuri aleatoare mici. Pseudocodul folosește notațiile din subiectele de BAC: `x ← y` pentru atribuire, `[a/b]` pentru câtul întreg, `a%b` pentru rest. Grilele de pe pagină se rezolvă pe loc: alegi o variantă și vezi explicația.

# Partea I — Grafuri neorientate

## 1. Terminologie de bază

:::formule
**Graf neorientat:** o pereche $G=(X,U)$, cu $X$ mulțime finită, nevidă, de *vârfuri* (noduri) și $U$ mulțime de *muchii*, fiecare muchie fiind o submulțime $\{x,y\}$ de *două* vârfuri distincte, notată $[x,y]$ sau $(x,y)$. Vârfurile se numerotează $1,\dots,n$; $m=|U|$.
- **extremitățile** muchiei $[x,y]$ sunt $x$ și $y$; **vecin** al lui $x$: orice $y$ cu $[x,y]\in U$;
- $x,y$ sunt **adiacente** dacă $[x,y]\in U$;
- două muchii sunt **incidente** dacă au o extremitate comună; un vârf e incident cu muchiile care îl au ca extremitate;
- **gradul** $d(x)$ = numărul de vecini ai lui $x$ (= numărul de muchii incidente cu $x$);
- **vârf izolat**: $d(x)=0$; **vârf terminal**: $d(x)=1$; gradul maxim posibil: $n-1$.
:::

::fig G1 | Graful $G_1$: $n=7$, $m=7$, $U=\{[1,2],[1,3],[2,4],[2,5],[3,5],[3,6],[5,7]\}$

| nod $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | suma |
|---|---|---|---|---|---|---|---|---|
| $d(x)$ | 2 | 3 | 3 | 1 | 3 | 1 | 1 | $14=2\cdot7$ |

În $G_1$: vecinii lui 5 sunt $2,3,7$; nodurile terminale sunt $4,6,7$; nu există noduri izolate; muchiile $[1,2]$ și $[2,5]$ sunt incidente (au extremitatea 2 comună).

:::formule
**Teorema gradelor:**
$$\sum_{x\in X} d(x)=2m$$
**Consecințe:** suma gradelor este pară; numărul vârfurilor de grad impar este *par*; $m=\frac12\sum d(x)$.
:::

:::grila Grilă: grup de prieteni
Un grup are 5 persoane. Este posibil ca fiecare să aibă exact 3 prieteni în grup? (Prietenia e reciprocă.)
( ) Da, deoarece $3\le n-1=4$
( ) Da, dacă graful prieteniilor este conex
(x) Nu, deoarece suma gradelor ar fi $5\cdot3=15$, număr impar
( ) Nu, deoarece 5 nu se împarte exact la 3
---
Prietenia e relație simetrică, deci graful e neorientat, cu 5 vârfuri, toate de grad 3. Suma gradelor ar fi $5\cdot3=15$, număr impar, dar ar trebui să fie $2m$. Imposibil.
:::

:::grila Grilă: numărul de muchii din grade
Câte muchii are un graf cu gradele $4,3,3,2,2,1,1$?
( ) 16
(x) 8
( ) 7
( ) 9
---
Suma gradelor este $4+3+3+2+2+1+1=16$, deci $m=16/2=\mathbf{8}$. Cifra 16 este suma gradelor, nu numărul de muchii.
:::

:::atentie
Teorema gradelor este condiție *necesară*, nu suficientă: o secvență cu suma pară nu e neapărat realizabilă. De exemplu $3,3,3,1$ are suma pară, $10$, dar trei noduri de grad $3$ pe 4 noduri sunt adiacente cu toate celelalte, deci și al patrulea ar avea grad $3$, nu $1$. Iar $4,1,1,0$ pe 4 noduri e imposibil, fiindcă gradul maxim e $n-1=3$.
:::

## 2. Tipuri de grafuri, grafuri derivate și numărări

:::formule
| | |
|---|---|
| **graf nul** | $U=\emptyset$ (toate vârfurile sunt izolate) |
| **graf complet** $K_n$ | oricare două vârfuri distincte sunt adiacente; $m=\dfrac{n(n-1)}2$, $d(x)=n-1$ pentru orice $x$ |
| **graf regulat** | toate vârfurile au același grad (orice $K_n$ e regulat; reciproca e falsă) |
| **graf bipartit** | $X=A\cup B$, $A\cap B=\emptyset$, orice muchie are o extremitate în $A$ și una în $B$ |
| **bipartit complet** $K_{p,q}$ | orice $x\in A$ e adiacent cu orice $y\in B$; $m=p\cdot q$ |
| **graf parțial** $G'$ | $G'=(X,U')$ cu $U'\subseteq U$ (aceleași vârfuri, unele muchii șterse) |
| **subgraf** $G'$ | $G'=(X',U')$, $X'\subseteq X$ nevidă, $U'$ = toate muchiile din $U$ cu ambele extremități în $X'$ |
| **graf complementar** $\overline G$ | $\overline G=(X,\overline U)$: $[x,y]\in\overline U\iff[x,y]\notin U$ (pentru $x\ne y$) |
:::

:::formule
**Numărări (frecvente în grile), pentru $G$ cu $n$ vârfuri și $m$ muchii:**
- grafuri parțiale: $2^{m}$; subgrafuri: $2^{n}-1$; graf complementar: exact unul, cu $\dfrac{n(n-1)}2-m$ muchii;
- grafuri neorientate distincte pe $n$ vârfuri etichetate: $2^{n(n-1)/2}$;
- $d_{\overline G}(x)=n-1-d_G(x)$.
:::

::figs K4 C5 K23 | $K_4$: $m=6$, 3-regulat | $C_5$: regulat (grad 2), nu e complet | $K_{2,3}$: $m=2\cdot3=6$

::widget complement P4

:::grila Grilă: graf complementar
Un graf $G$ are 10 noduri și 30 de muchii. Câte muchii are $\overline G$?
( ) 30
( ) 45
(x) 15
( ) 60
---
$K_{10}$ are $\frac{10\cdot9}2=45$ de muchii, deci $\overline G$ are $45-30=\mathbf{15}$. Numărul 45 e al grafului complet, nu al complementarului.
:::

:::atentie
Subgraf $\neq$ graf parțial. La *subgraf* se șterg *vârfuri* (și odată cu ele muchiile incidente); la *graf parțial* se șterg doar *muchii*, vârfurile rămân toate.
:::

## 3. Lanțuri, cicluri, conexitate

:::formule
- **lanț**: succesiune de vârfuri $L=[x_1,\dots,x_k]$ cu oricare două consecutive adiacente; **lungimea** $=k-1$ (numărul de muchii);
- **lanț elementar**: vârfuri distincte; **lanț simplu**: muchii distincte; altfel, **lanț compus**;
- **ciclu**: lanț simplu cu $x_1=x_k$; **ciclu elementar**: vârfurile sunt distincte în afară de $x_1=x_k$; lungimea minimă a unui ciclu este $3$;
- graf **conex**: între oricare două vârfuri există un lanț; **componentă conexă**: subgraf conex maximal (cu nr. maxim de vârfuri);
- graf **aciclic**: fără cicluri; un graf aciclic *conex* se numește **arbore** (capitolul 2).
:::

Pe $G_1$ ți-am pregătit un verificator: scrie o succesiune de noduri (sau apasă pe ele, în ordine) și vezi ce este. Primele cinci exemple sunt cele clasice: lanț elementar, ciclu elementar, lanț simplu neelementar, lanț compus și o succesiune care nu e lanț.

::widget chains G1

:::formule
**Relații între $n$, $m$ și conexitate** ($c$ = numărul de componente conexe):
- orice graf are $m\ge n-c$; un graf *conex* are $m\ge n-1$ (și $=n-1$ exact pentru arbore);
- dacă $m<n-1$, graful **nu** e conex; dacă $m\ge n$ și graful e conex, **există ciclu**;
- număr minim de muchii ce trebuie șterse ca un graf să devină aciclic: $m-n+c$;
- **număr maxim de muchii într-un graf neconex** cu $n$ noduri: $\dfrac{(n-1)(n-2)}2$ ($K_{n-1}$ plus un vârf izolat);
- **număr minim de muchii care garantează conexitatea**: $\dfrac{(n-1)(n-2)}2+1$.
:::

:::grila Grilă: graf neconex cu număr maxim de muchii
Care este numărul maxim de muchii al unui graf *neconex* cu 6 noduri?
(x) 10
( ) 15
( ) 11
( ) 5
---
Maximul se atinge pentru $K_5$ și un nod izolat: $\frac{5\cdot4}2=\mathbf{10}$. Deci orice graf cu 6 noduri și $11=10+1$ muchii este conex. $15$ este numărul de muchii al lui $K_6$ (graf conex), iar $5=n-1$ e minimul pentru conexitate, nu maximul pentru neconexitate.
:::

:::grila Grilă: componentele unui graf definit prin condiție
Graful $G$ are nodurile $1,\dots,6$, iar $[i,j]\in U\iff i\ne j$ și $i+j$ este par. Câte componente conexe și câte muchii are?
( ) 1 componentă, 9 muchii
(x) 2 componente, 6 muchii
( ) 2 componente, 9 muchii
( ) 3 componente, 6 muchii
---
Nodurile impare $\{1,3,5\}$ sunt toate adiacente între ele (suma a două numere impare e pară), la fel cele pare $\{2,4,6\}$; între un impar și un par suma e impară, deci nu există muchii. Rezultă două componente conexe, fiecare $K_3$: $c=2$, $m=3+3=6$.
:::

:::retinut
**În plus (nu e în programa pentru mate-info, dar apare în culegeri).** *Ciclu eulerian*: trece o singură dată prin fiecare muchie; există dacă graful e conex și *toate* gradele sunt pare. *Lanț eulerian*: există dacă e conex și are exact $0$ sau $2$ vârfuri de grad impar. *Ciclu hamiltonian*: ciclu elementar care trece prin toate vârfurile ($K_n$ cu $n\ge3$ e hamiltonian).
:::

## 4. Reprezentări în memorie

Pentru $G_1$ de mai sus, cele trei reprezentări uzuale. Apasă pe un nod ca să vezi unde apare în fiecare.

::widget repr G1

:::formule
**Matricea de adiacență** $a_{n\times n}$: $a[i][j]=1$ dacă $[i,j]\in U$, altfel $0$.
- este **simetrică** față de diagonala principală ($a[i][j]=a[j][i]$);
- **diagonala principală e nulă** ($a[i][i]=0$: nu există bucle);
- gradul lui $x$ = suma elementelor de pe linia (sau coloana) $x$; suma tuturor elementelor $=2m$;
- nodul $x$ este izolat $\iff$ linia $x$ e toată $0$; nodul $x$ e adiacent cu toate celelalte $\iff$ linia $x$ are $n-1$ de $1$.

**Lista de muchii**: tablou de perechi $(x,y)$, $m$ perechi. **Liste de adiacență**: pentru fiecare $x$, lista vecinilor (în C++: `vector<int> v[101]`).
:::

| | Memorie | „$x$ și $y$ adiacente?” | Parcurgerea vecinilor lui $x$ |
|---|---|---|---|
| matrice de adiacență | $O(n^2)$ | $O(1)$ | $O(n)$ |
| liste de adiacență | $O(n+m)$ | $O(d(x))$ | $O(d(x))$ |
| lista de muchii | $O(m)$ | $O(m)$ | $O(m)$ |

**Construirea matricei și gradele nodurilor** (citire din fișier):

::cod c1_matrice.cpp | Matricea de adiacență

**Construirea listelor de adiacență** (aceeași intrare):

::cod c1_liste.cpp | Liste de adiacență

:::exemplu Exemplu: afișarea muchiilor dintr-o matrice de adiacență
Perechile $(i,j)$ cu $i<j$ și $a[i][j]=1$ dau fiecare muchie o singură dată (cu $j>i$ nu se afișează și $[j,i]$):

::cod c9_muchii.cpp | Muchiile dintr-o matrice
---
Pentru $G_1$ se afișează: `1 2`, `1 3`, `2 4`, `2 5`, `3 5`, `3 6`, `5 7`.
:::

:::atentie
La graf *neorientat* se completează **ambele** poziții: `a[x][y]=a[y][x]=1`. Dacă uiți una dintre ele, matricea nu e simetrică și gradele ies greșit. Citirea unei muchii în lista de adiacență înseamnă `v[x].push_back(y); v[y].push_back(x);`.
:::

## 5. Parcurgeri: în adâncime (DFS) și în lățime (BFS)

**Parcurgerea** unui graf pornind dintr-un vârf $start$ vizitează o singură dată fiecare vârf *accesibil* din $start$. Se folosește un tablou `viz[]` (vizitat / nevizitat). În demonstrațiile de mai jos poți porni din orice nod; vecinii sunt aleși *în ordine crescătoare*. Graful este $G_1$.

### 5.1 Parcurgerea în adâncime (DFS)

Se merge „cât se poate de departe”: de la nodul curent se trece la *primul* vecin nevizitat, apoi de acolo mai departe; când nu mai există vecin nevizitat, ne întoarcem (recursivitate = stivă).

::widget explore G1 dfs

Din 1, ordinea vizitării este $1,2,4,5,3,6,7$. Din 4 ne întoarcem la 2 (4 nu are vecini noi), din 2 mergem la 5, de acolo la 3 (primul vecin nevizitat al lui 5), din 3 la 6, apoi ne întoarcem la 5 și mergem la 7.

:::pseudo
**subprogram** DF(x)
  viz[x] ← 1; **scrie** x
  **pentru** y ← 1, n **execută**
    **dacă** a[x][y]=1 **și** viz[y]=0 **atunci**
      DF(y)
:::

::cod c2_dfs.cpp | DFS cu matrice de adiacență

### 5.2 Parcurgerea în lățime (BFS)

Se vizitează întâi vecinii nodului de start (*nivelul 1*), apoi vecinii lor nevizitați (*nivelul 2*) etc., folosind o **coadă**: se scoate primul nod din coadă și se adaugă la coadă vecinii lui nevizitați. BFS dă și **distanța minimă** (în număr de muchii) de la $start$ la fiecare nod.

::widget explore G1 bfs

Din 1: ordinea vizitării $1,2,3,4,5,6,7$; distanțele $d(1)=0$, $d(2)=d(3)=1$, $d(4)=d(5)=d(6)=2$, $d(7)=3$. Muchia $[3,5]$ nu face parte din arborele BFS: 5 fusese deja pus în coadă din 2.

:::pseudo
**citește** start; c[1] ← start; viz[start] ← 1; d[start] ← 0
st ← 1; dr ← 1
**cât timp** st<=dr **execută**
  x ← c[st]; st ← st+1; **scrie** x
  **pentru** y ← 1, n **execută**
    **dacă** a[x][y]=1 **și** viz[y]=0 **atunci**
      viz[y] ← 1; d[y] ← d[x]+1; dr ← dr+1; c[dr] ← y
:::

::cod c2_bfs.cpp | BFS cu matrice de adiacență

:::formule
**Complexitate (cu matrice de adiacență):** $O(n^2)$ — pentru fiecare nod se parcurge linia întreagă. Cu liste de adiacență: $O(n+m)$.

**DFS** se scrie recursiv (stiva e cea a apelurilor); **BFS** cu coadă (tablou + doi indici $st$, $dr$).

Ambele vizitează *doar nodurile din componenta conexă* a lui $start$.
:::

:::atentie
1. Marchează nodul ca vizitat *în momentul în care îl pui în coadă* (BFS), nu când îl scoți, altfel un nod poate intra de mai multe ori în coadă.
2. Ordinea vizitării depinde de ordinea în care sunt examinați vecinii (aici $y=1..n$, deci crescător). Dacă subiectul nu fixează ordinea, orice parcurgere corectă e acceptată; dacă o fixează, respectă-o.
3. `viz[]` se inițializează cu $0$ *o singură dată*, nu la fiecare apel recursiv.
:::

### 5.3 Aplicații: componente conexe, test de conexitate

Bucla `for i=1..n: dacă i nu e vizitat → componentă nouă, parcurg din i` numără și etichetează componentele conexe. Graful e conex $\iff$ numărul de componente este $1$ (sau o singură parcurgere din nodul 1 vizitează toate nodurile).

::widget components H

Graful cu $n=8$ și muchiile $[1,2],[2,3],[1,3],[4,5],[7,8]$ are **4** componente conexe: $\{1,2,3\}$, $\{4,5\}$, $\{6\}$, $\{7,8\}$.

::cod c3_componente.cpp | Numărul de componente conexe

# Partea II — Grafuri orientate (extensie față de programa MI)

:::retinut
Programa pentru matematică-informatică menționează doar grafurile neorientate și arborii. Totuși, subiectele de simulare și model au conținut grile pe grafuri orientate (de exemplu simularea din decembrie 2025: itemul I.5). Partea aceasta e deci „de siguranță”: definiții, reprezentări, tare conexitate, sortare topologică.
:::

## 6. Terminologie

:::formule
**Graf orientat:** $G=(V,U)$, $V$ mulțime finită nevidă de *noduri*, $U$ mulțime de perechi *ordonate* $(x,y)$ de noduri distincte, numite *arce*. Arcele $(x,y)$ și $(y,x)$ sunt **diferite**.
- pentru arcul $(x,y)$: $x$ = extremitate *inițială*, $y$ = extremitate *finală*; $y$ e **succesor** al lui $x$, $x$ e **predecesor** al lui $y$;
- **grad exterior** $d^+(x)$ = nr. arcelor care *ies* din $x$; **grad interior** $d^-(x)$ = nr. arcelor care *intră* în $x$;
- $\displaystyle\sum_x d^+(x)=\sum_x d^-(x)=m$ (nr. arcelor); nod **izolat**: $d^+=d^-=0$;
- **drum**: succesiune de noduri $[x_1,\dots,x_k]$ cu $(x_i,x_{i+1})\in U$; lungime $k-1$; **drum elementar**: noduri distincte;
- **circuit**: drum cu $x_1=x_k$ (**circuit elementar**: nodurile sunt distincte în afară de capete);
- numărul maxim de arce (fără bucle): $n(n-1)$; numărul de grafuri orientate distincte pe $n$ noduri: $2^{n(n-1)}$.
:::

::fig D1 | Graful $D_1$: $n=6$, $m=7$, arcele $(1,2),(2,3),(3,1),(3,4),(4,5),(5,6),(6,5)$. Gradele: $d^+=(1,1,2,1,1,1)$, $d^-=(1,1,1,1,2,1)$; ambele sume sunt $7$. Circuitele: $1\to2\to3\to1$ și $5\to6\to5$.

::widget repr D1

:::formule
Matricea de adiacență a unui graf orientat: $a[i][j]=1\iff(i,j)\in U$. **Nu e neapărat simetrică**. $d^+(i)$ = suma liniei $i$; $d^-(j)$ = suma coloanei $j$; suma tuturor elementelor $=m$. Citirea unui arc $(x,y)$: `a[x][y]=1` (*doar* o poziție).
:::

:::atentie
Aceleași parcurgeri DFS/BFS merg și la grafuri orientate, dar *vizitează doar nodurile la care se poate ajunge prin drumuri* din nodul de start; ele nu mai determină „componente conexe”, ci, prin alte metode (mai jos), componentele *tare* conexe.
:::

## 7. Tare conexitate

:::formule
- graf orientat **tare conex**: pentru orice două noduri distincte $x,y$ există drum de la $x$ la $y$ *și* drum de la $y$ la $x$;
- **componentă tare conexă**: subgraf tare conex maximal (nu se mai poate adăuga niciun nod);
- **graf transpus** $G^T$: aceleași noduri, fiecare arc inversat: $(x,y)\in G\iff(y,x)\in G^T$ (matricea lui $G^T$ e transpusa lui $a$);
- graf **aciclic** (DAG): fără circuite.
:::

**Algoritmul Plus–Minus** (componentele tare conexe): pentru un nod $x$ încă neasignat,

1. parcurg $G$ din $x$ și marchez cu **plus** toate nodurile accesibile din $x$;
2. parcurg $G^T$ din $x$ (adică în $G$ cu arcele privite invers) și marchez cu **minus** nodurile din care se ajunge *în* $x$;
3. nodurile marcate și cu plus, și cu minus formează componenta lui $x$.

::widget plusminus D1

$D_1$ are **3 componente tare conexe**: $C_1=\{1,2,3\}$, $C_2=\{4\}$, $C_3=\{5,6\}$. Pentru $x=3$: plus $=\{1,2,3,4,5,6\}$ (din 3 se ajunge peste tot), minus $=\{1,2,3\}$ (în 3 ajung doar 1 și 2, prin $1\to2\to3$); intersecția $\{1,2,3\}$ e $C_1$.

::cod c4_ctc.cpp | Componentele tare conexe (plus–minus)

### 7.1 Graful componentelor și numărul minim de arce de adăugat

Contractând fiecare componentă tare conexă într-un nod, se obține un graf *aciclic* (graful de condensare). Un nod fără arce care intră se numește **sursă**, unul fără arce care ies, **scufundare** (sorb).

::fig COND | Graful de condensare al lui $D_1$: o sursă, o scufundare, $\max(1,1)=1$ arc de adăugat

:::formule
Dacă graful condensat are *mai mult de un* nod, numărul minim de arce ce trebuie adăugate ca graful să devină tare conex este
$$\max(\,s,\ t\,),\qquad s=\text{nr. de surse},\ \ t=\text{nr. de scufundări}.$$
Dacă graful e deja tare conex (un singur nod în condensare), răspunsul este $0$.
:::

:::grila Grilă: simularea din decembrie 2025 (tip)
Un graf orientat are $n=6$ noduri și arcele $(x,2x)$ pentru $x\in\{1,2,3\}$ și $(x,x-1)$ pentru $x\in\{2,\dots,6\}$. Câte arce trebuie adăugate, minim, ca graful să devină tare conex?
( ) 2
( ) 1
(x) 0
( ) 3
---
Arcele sunt $1\!\to\!2,\ 2\!\to\!4,\ 3\!\to\!6,\ 2\!\to\!1,\ 3\!\to\!2,\ 4\!\to\!3,\ 5\!\to\!4,\ 6\!\to\!5$. Circuitele $1\leftrightarrow2$, $2\to4\to3\to2$ și $3\to6\to5\to4\to3$ se suprapun și acoperă toate nodurile, deci graful e deja **tare conex**: $0$ arce.

*Metoda rapidă la grilă:* caută circuite care se ating între ele până când acoperi toate nodurile; sau verifică dacă fiecare nod are $d^+\ge1$ și $d^-\ge1$ (necesar, nu suficient).
:::

:::grila Grilă: două surse, o scufundare
Arcele unui graf orientat sunt $(1,2),(2,1),(2,5),(3,4),(4,3),(4,5),(5,6),(6,5)$. Câte arce trebuie adăugate, minim, ca graful să devină tare conex?
( ) 4
( ) 1
( ) 3
(x) 2
---
Componentele $\{1,2\}$ și $\{3,4\}$ (fiecare circuit) au arce spre $\{5,6\}$. Surse: 2, scufundări: 1, deci $\max(2,1)=\mathbf2$ arce (de exemplu de la $5$ la $1$ și de la $5$ la $3$). Rezultatul a fost verificat prin căutare exhaustivă.
:::

### 7.2 Sortare topologică

Într-un graf orientat **aciclic**, o *sortare topologică* ordonează nodurile astfel încât pentru fiecare arc $(x,y)$, $x$ apare înaintea lui $y$. Algoritm (cu grade interioare): se pun în coadă nodurile cu $d^-=0$; se scoate un nod, se „șterg” arcele lui (scade $d^-$ al succesorilor) și se adaugă în coadă cei ajunși la $0$. Dacă la final au fost scoase mai puține noduri decât $n$, graful are circuit.

::widget topsort T

Graful: arcele $(1,2),(1,3),(2,4),(3,4),(3,5),(4,6),(5,6)$; $d^-=(0,1,1,2,1,2)$. Ordine obținută: $1,2,3,4,5,6$.

::cod c5_topsort.cpp | Sortare topologică

:::retinut
Un graf orientat are sortare topologică $\iff$ e aciclic $\iff$ algoritmul de mai sus scoate toate cele $n$ noduri. Sortarea nu e unică (aici, după 1, ar fi valid și $3,2,\dots$).
:::

# Partea III — Probleme de tip BAC rezolvate

## 8. Grile

:::grila G1. Teorema gradelor
Un graf neorientat are 7 noduri cu gradele $3,3,2,2,2,1,1$. Câte muchii are?
(x) 7
( ) 14
( ) 6
( ) 8
---
$3+3+2+2+2+1+1=14$, deci $m=14/2=\mathbf7$.
:::

:::grila G2. Graf complet
Câte muchii trebuie adăugate unui graf neorientat cu 8 noduri și 20 de muchii ca să devină complet?
( ) 28
( ) 14
(x) 8
( ) 10
---
$K_8$ are $\frac{8\cdot7}2=28$ de muchii, deci $28-20=\mathbf8$. Numărul 28 e al grafului complet, nu diferența.
:::

:::grila G3. Conexitate garantată
Care este numărul minim de muchii care garantează că un graf cu 7 noduri este conex?
( ) 15
( ) 21
( ) 17
(x) 16
---
Maximul unui graf neconex: $\frac{6\cdot5}2=15$ ($K_6$ și un nod izolat); deci $15+1=\mathbf{16}$. Cu 15 muchii graful poate fi încă neconex.
:::

:::grila G4. Componente conexe
Graful are nodurile $1,\dots,10$ și $[i,j]\in U\iff|i-j|=5$. Câte componente conexe are?
( ) 10
(x) 5
( ) 4
( ) 6
---
Muchiile sunt $[1,6],[2,7],[3,8],[4,9],[5,10]$, deci 5 componente de câte 2 noduri: $\mathbf5$ (și $5=n-m$, cum e de așteptat pentru un graf aciclic).
:::

:::grila G5. Graf complementar și grade
Într-un graf cu 9 noduri, nodul $x$ are gradul 3. Ce grad are $x$ în graful complementar?
( ) 6
( ) 3
(x) 5
( ) 9
---
$n-1-3=\mathbf5$. Gradul 6 ar rezulta din $n-3$ (se uită că nodul nu e adiacent cu el însuși).
:::

:::grila G6. Muchii de eliminat
Un graf conex are 12 noduri și 15 muchii. Câte muchii trebuie eliminate, cel puțin, ca să devină aciclic (arbore)?
( ) 15
( ) 3
( ) 5
(x) 4
---
$m-n+c=15-12+1=\mathbf4$ (rămân $11=n-1$ muchii). Formula cu $c=1$ componentă: nu uita să adaugi 1.
:::

:::grila G7. Tare conexitate (orientat)
Un graf orientat are $n=4$ noduri și arcele $(1,2),(1,3),(2,4),(3,4)$. Câte arce trebuie adăugate, minim, ca să devină tare conex?
( ) 2
( ) 0
(x) 1
( ) 3
---
Fiecare nod e o componentă tare conexă (nu există circuite). Surse: $\{1\}$, deci $s=1$; scufundări: $\{4\}$, deci $t=1$. Răspunsul este $\max(1,1)=\mathbf1$. Într-adevăr, arcul $(4,1)$ creează circuitele $1\to2\to4\to1$ și $1\to3\to4\to1$, care acoperă toate nodurile.
:::

## 9. Probleme cu programe

:::exemplu P1. Nodurile de grad maxim
**Enunț.** Fișierul `graf.in` conține $n$, $m$ și apoi $m$ muchii. Afișați nodurile cu grad maxim.
---
**Idee.** Matrice simetrică, gradul = suma liniei, se reține maximul, apoi se afișează toate nodurile cu acel grad (două parcurgeri: întâi calculăm maximul, apoi afișăm).

::cod c8_gradmax.cpp | Nodurile de grad maxim
:::

:::exemplu P2. Lanț elementar / ciclu elementar
**Enunț.** După muchii, fișierul conține $k$ și $k$ noduri $x_1,\dots,x_k$. Stabiliți dacă succesiunea este lanț elementar, ciclu elementar sau altceva.
---
**Idee.** Trei verificări pe rând: (1) toate perechile consecutive adiacente; (2) toate nodurile distincte $\Rightarrow$ lanț elementar; (3) altfel, ciclu elementar dacă $k\ge4$, $x_1=x_k$ și $x_1,\dots,x_{k-1}$ distincte.

::cod c6_lant.cpp | Lanț elementar sau ciclu elementar
:::

:::exemplu P3. Graf complet, regulat, complementar
**Enunț.** Pentru un graf dat, verificați dacă e complet și dacă e regulat și construiți matricea grafului complementar.
---
**Idee.** Complet: $a[i][j]=1$ pentru orice $i\ne j$. Regulat: toate gradele egale. Complementar: $b[i][j]=1\iff i\ne j$ și $a[i][j]=0$ (atenție: diagonala rămâne $0$).

::cod c7_proprietati.cpp | Complet, regulat, complementar
:::

:::exemplu P4. Numărul de componente conexe
**Enunț.** Se dă un graf neorientat cu $n$ noduri. Afișați numărul de componente conexe.
---
Soluția este programul de la secțiunea 5.3: o buclă peste noduri și un DFS pentru fiecare nod încă neînscris într-o componentă.

::cod c3_componente.cpp | Numărul de componente conexe
:::

## 10. Recapitulare: formule și greșeli frecvente

:::formule
| | |
|---|---|
| $\sum d(x)=2m$ | teorema gradelor (neorientat) |
| $\sum d^+(x)=\sum d^-(x)=m$ | graf orientat |
| $m(K_n)=\frac{n(n-1)}2$, $m(K_{p,q})=pq$ | graf complet, bipartit complet |
| $m(\overline G)=\frac{n(n-1)}2-m$ | complementar |
| $2^m$ grafuri parțiale, $2^n-1$ subgrafuri | numărări |
| $m\ge n-c$ (conex: $m\ge n-1$) | muchii vs. componente conexe |
| $\frac{(n-1)(n-2)}2$ / $+1$ | max muchii graf neconex / min muchii garantat conex |
| $m-n+c$ | muchii de șters pentru a obține aciclic |
| $\max(s,t)$ | arce de adăugat pentru tare conexitate |
| DFS / BFS cu matrice: $O(n^2)$; cu liste: $O(n+m)$ | complexități |
:::

:::atentie
- neorientat: `a[x][y]=a[y][x]=1`; orientat: doar `a[x][y]=1`;
- diagonala matricei de adiacență e $0$ (fără bucle); la graful complementar nu o completa cu $1$;
- lungimea unui lanț = numărul de *muchii* ($k-1$ pentru $k$ noduri);
- un ciclu are lungimea cel puțin $3$; $[x,y,x]$ nu este ciclu elementar;
- gradul maxim e $n-1$, nu $n$; subgraf $\ne$ graf parțial;
- la BFS marchezi nodul când îl pui în coadă; `viz[]` se pune pe 0 înainte de parcurgere, nu în interiorul ei.
:::

### Exersează pe site

Grilele din subiectele oficiale la acest capitol sunt la [Grafuri neorientate](/info/capitol/grafuri-neorientate) și [Grafuri orientate](/info/capitol/grafuri-orientate).

### Surse

Programa de bacalaureat Informatică (cap. 11: grafuri neorientate; arbori), articolele de teorie de pe pbinfo (grafuri neorientate, parcurgeri, grafuri orientate, tare conexitate) și articolul despre limbajul pseudocod folosit la BAC. Exemplele, figurile și programele sunt proprii și verificate.
