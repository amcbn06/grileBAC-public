---
title: Simulare BAC, decembrie 2025 (MI)
subtitle: Rezolvare detaliată, cu scheme, urmăriri și programe verificate
summary: Subiectele I, II și III din simularea de informatică (E.d, Varianta 1), rezolvate pas cu pas. Răspunsurile se deschid cu un buton, iar urmăririle, tablourile și algoritmii se pot încerca pe date proprii.
order: 2
---

:::atentie Sursele
**Sursele.** Subiectul și baremul oficial (simularea din decembrie 2025, Varianta 1). Răspunsurile de la Subiectul I coincid cu baremul. Pentru restul, rezolvările sunt verificate: programele C++ au fost rulate pe exemple și comparate cu soluții brute-force pe mii de teste mici. Unde baremul sau enunțul au o scăpare, e semnalat într-o casetă ca aceasta.
:::

Lecția e o rezolvare, nu o fișă de teorie. Încearcă fiecare item singur și deschide răspunsul abia apoi. Urmăririle de pe pagină se pot rula pe date proprii.

:::raspuns Răspunsurile pe scurt
| | |
|---|---|
| **Subiectul I** | 1 a, 2 b, 3 c, 4 d, 5 c |
| **II.1** | a) 80; b) 1, 2, 4, 5, 7, 8; c), d) programul și pseudocodul din text |
| **II.2, II.3** | expresia pentru mijlocul $[AB]$; bucla pentru tablou |
| **III** | subprogram, două programe pentru șiruri, trei variante pentru secvență |
:::

# Subiectul I (20 de puncte)

## I.1 Condiția $a\in[-5,2]\cup\{3,5,8\}$

Condiția are două părți unite prin SAU: *apartenența la interval* și *egalitatea cu una dintre cele trei valori*.

::widget numberline

Intervalul $[-5,2]$ se scrie `a>=-5 && a<=2`, echivalent cu negarea ieșirii din interval: `!((a<-5) || (a>2))` (De Morgan: $\neg(p\vee q)=\neg p\wedge\neg q$, iar $\neg(a<-5)$ este $a\ge-5$).

:::raspuns Verdictul pe variante
- **a** — **Corect**: `!((a<-5)||(a>2))` este intervalul, apoi `||` cu cele trei egalități.
- **b** — Greșit: `(a>=-5)&&(a<=2)&&(a==3)` nu e niciodată adevărată ($a$ nu poate fi și în $[-5,2]$, și egal cu 3), deci intervalul se pierde.
- **c** — Greșit: `(a>-5)&&(a<-5)` e contradicție, iar restul e un șir de `&&` între egalități diferite (imposibil). Expresia e mereu falsă.
- **d** — Greșit: paranteze nepotrivite (nu compilează) și `a>=-5` singur acoperă prea mult.

**Răspuns: a.**
:::

## I.2 Apelul `f(2)`

::cod i2.cpp | Subprogramul f

Ordinea afișărilor: `f(2)` apelează întâi `f(1)`, care apelează `f(0)`. La `x=0` condiția e falsă, deci se afișează doar `x`. Apoi apelurile se întorc pe rând și afișează `x+1`, apoi `x`.

::widget calltrace

:::raspuns
**Răspuns: b** (`0 2 1 3 2`).
:::

## I.3 Backtracking: distribuții cu suma 10

Din exemplul pentru suma 6 se vede regula: elementele sunt în ordine *strict crescătoare* în fiecare soluție (altfel $\{2,1\}$ și $\{1,2\}$ ar fi aceeași distribuție), iar soluțiile ies în ordine *lexicografică*: $\{1,2,3\},\{1,5\},\{2,4\},\{6\}$. Backtracking-ul încearcă pe nivelul $k$ valorile $v>$ elementul anterior, cât timp suma rămâne $\le10$, și afișează când suma e exact 10.

Toate distribuțiile pentru suma 10, în ordinea generării:

| Nr. | Soluție | Cerința | Nr. | Soluție | Cerința |
|---|---|---|---|---|---|
| 1 | $\{1,2,3,4\}$ | | 6 | $\{2,3,5\}$ | **1)** |
| 2 | $\{1,2,7\}$ | | 7 | $\{2,8\}$ | **3)** |
| 3 | $\{1,3,6\}$ | | 8 | $\{3,7\}$ | **2)** |
| 4 | $\{1,4,5\}$ | | 9 | $\{4,6\}$ | |
| 5 | $\{1,9\}$ | **4)** | 10 | $\{10\}$ | |

Pe cerințe: $\{1,9\}$ (locul 5) apare prima, urmată de $\{2,3,5\}$ (6), $\{2,8\}$ (7), $\{3,7\}$ (8). Ordinea este deci **4, 1, 3, 2**.

:::raspuns
**Răspuns: c** (`4 1 3 2`).
:::

## I.4 Muchii de adăugat la un graf conex cu $n-1$ muchii

Un graf conex cu $n$ noduri și $n-1$ muchii este un *arbore*. Graful complet are $\binom n2=\frac{n(n-1)}2$ muchii, deci trebuie adăugate
$$\frac{n(n-1)}2-(n-1)=(n-1)\Bigl(\frac n2-1\Bigr)=\frac{(n-1)(n-2)}2 .$$
Verificare pe $n=4$ (un lanț): $\frac{3\cdot2}2=3$ muchii punctate (1–3, 2–4, 1–4). Poți trage nodurile ca să vezi mai bine.

::fig P4N | Lanțul $1-2-3-4$ și cele trei muchii care îl fac graf complet (punctate, roșii)

:::raspuns
**Răspuns: d**, $(n-1)(n-2)/2$.
:::

## I.5 Graf orientat tare conex

Arcele: $(x,2x)$ pentru $x\in\{1,2,3\}$: $1\to2,\ 2\to4,\ 3\to6$. Arcele $(x,x-1)$ pentru $x\in\{2,\dots,6\}$: $2\to1,\ 3\to2,\ 4\to3,\ 5\to4,\ 6\to5$.

::fig D5 | Circuitele $1\leftrightarrow2$ și $2\to4\to3\to2$ (continuu) și $3\to6\to5\to4\to3$ (punctat, roșu; închide cu $4\to3$)

Trei circuite care se împletesc: $1\leftrightarrow2$, $2\to4\to3\to2$ și $3\to6\to5\to4\to3$. Circuitele au noduri comune: $1,2$ cu $2,4,3$ au pe $2$; $2,4,3$ cu $3,6,5,4$ au pe $3$ și $4$. Din orice nod se ajunge deci în orice alt nod, iar graful e deja tare conex.

:::raspuns
**Răspuns: c**, nu trebuie adăugat niciun arc (0).
:::

# Subiectul al II-lea (40 de puncte)

## II.1 Algoritmul în pseudocod

:::pseudo
**citește** x, y
**cât timp** y>0 **execută**
  **cât timp** x>=y **execută**
    x ← x-y
  z ← x
  x ← 2*y
  y ← 2*z
**scrie** x
:::

**Ce face.** Bucla interioară scade pe $y$ din $x$ cât timp se poate, deci la ieșire $x$ este restul $x\%y$. Un pas al buclei exterioare este deci
$$(x,y)\ \longmapsto\ \bigl(2y,\ 2\,(x\bmod y)\bigr).$$

::widget euclid

### a) · 6p

Urmărim perechea $(x,y)$ pentru $x=15,\ y=25$:

| Iterația | $(x,y)$ la intrare | $x\bmod y$ (= $z$) | $x\gets2y$ | $y\gets2z$ | $y>0$? |
|---|---|---|---|---|---|
| 1 | $(15,25)$ | $15$ (nu scade nimic) | 50 | 30 | da |
| 2 | $(50,30)$ | $20$ | 60 | 40 | da |
| 3 | $(60,40)$ | $20$ | 80 | 40 | da |
| 4 | $(80,40)$ | $0$ | 80 | 0 | **nu** |

La final $y=0$ și se afișează $x=80$.

:::raspuns Răspunsul la a)
**a)** Se afișează **80**.
:::

### b) · 6p

**Observația cheie.** Notăm $r_0=x,\ r_1=y,\ r_{i+1}=r_{i-1}\bmod r_i$, adică exact șirul resturilor din algoritmul lui Euclid. Prin inducție, după $k$ iterații ale buclei exterioare:
$$(x,y)=\bigl(2^k r_k,\ 2^k r_{k+1}\bigr).$$
Pentru $k=0$ e adevărat. Dacă e adevărat pentru $k$, atunci $x\bmod y=2^k(r_k\bmod r_{k+1})=2^kr_{k+2}$, iar noua pereche este $(2\cdot2^kr_{k+1},\ 2\cdot2^kr_{k+2})=(2^{k+1}r_{k+1},\ 2^{k+1}r_{k+2})$. Bucla se oprește când $y=2^kr_{k+1}=0$, adică $r_k=\operatorname{cmmdc}(x,y)$. Deci:
$$\boxed{\ \text{se afișează } 2^{k}\cdot\operatorname{cmmdc}(x,y),\ \ k=\text{numărul de iterații (pași Euclid)}\ }$$
Verificare la a): pași Euclid (cmmdc = cel mai mare divizor comun) pentru $(15,25)$: $(15,25)\!\to\!(25,15)\!\to\!(15,10)\!\to\!(10,5)\!\to\!(5,0)$ ($k=4$), $\operatorname{cmmdc}=5$, deci $2^4\cdot5=80$.

Pentru $y=3$ cerem ca $2^k\operatorname{cmmdc}(x,3)$ să fie putere a lui 2, deci $\operatorname{cmmdc}(x,3)=1$, adică $x$ nu e multiplu de 3 (dacă $3\mid x$, rezultatul are factorul 3, de ex. $x=0$ dă $6$). Cifrele sunt cele din $\{0,\dots,9\}$ nedivizibile cu 3.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| $\operatorname{cmmdc}(x,3)$ | 3 | 1 | 1 | 3 | 1 | 1 | 3 | 1 | 1 | 3 |
| $k$ | 1 | 2 | 3 | 1 | 2 | 3 | 1 | 2 | 3 | 1 |
| se afișează | 6 | **4** | **8** | 6 | **4** | **8** | 6 | **4** | **8** | 6 |
| putere a lui 2? | ✗ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ |

Valorile din tabel au fost confirmate rulând programul ($6$ nu e putere a lui 2, deci $0,3,6,9$ nu convin). Poți verifica și tu în demonstrația de mai sus, cu $y=3$ și $x$ de la 0 la 9.

:::raspuns Răspunsul la b)
**b)** Cifrele: **1, 2, 4, 5, 7, 8**.
:::

### c) · 10p

Programul C++:

::cod ii1.cpp | Programul de la c)

### d) · 6p

Cerința: *prima* structură **cât timp** din algoritm (în ordinea din text) este cea exterioară, **cât timp** $y>0$. O înlocuim cu o structură cu test final (**repetă … până când**); bucla interioară (**cât timp** $x\ge y$) rămâne neschimbată.

O buclă cu test final execută corpul *cel puțin o dată*, pe când **cât timp** $y>0$ poate să nu-l execute deloc (dacă $y=0$ la citire, se afișează direct $x$). Dacă am pune doar **repetă** … **până când** $y=0$, pentru $y=0$ bucla interioară **cât timp** $x\ge y$ ar scădea mereu $0$ din $x$ și ar rula la infinit. Păstrăm deci testul inițial printr-un **dacă**:

:::pseudo
**citește** x, y
**dacă** y>0 **atunci**
  **repetă**
    **cât timp** x>=y **execută**
      x ← x-y
    z ← x
    x ← 2*y
    y ← 2*z
  **până când** y=0
**scrie** x
:::

Condiția de oprire este $y=0$ (echivalent $y\le0$): $y$ este natural, iar $y\gets2z$ cu $z=x\bmod y\ge0$ nu devine niciodată negativ. Echivalența cu algoritmul dat: dacă $y=0$, **dacă**-ul sare tot și se afișează $x$ (ca la început); dacă $y>0$, corpul se execută o dată (cum ar face și **cât timp**, fiindcă $y>0$) și se repetă cât timp $y>0$. În C++ corespunde lui `if (y>0) do { … } while (y>0);` (verificat identic cu programul de la c) pentru $0\le x,y\le60$).

:::raspuns Răspunsul la d)
**d)** Algoritmul de mai sus: **dacă** $y>0$ **atunci** **repetă** … **până când** $y=0$, cu bucla interioară neschimbată.
:::

## II.2 Punctul $P$ coincide cu mijlocul segmentului $[AB]$

Variabilele sunt `P` (de tip `punct`) și `S` (de tip `segment`, cu câmpurile `A` și `B`, la rândul lor `punct`). Mijlocul are coordonatele medii ale capetelor: $M\bigl(\tfrac{x_A+x_B}2,\ \tfrac{y_A+y_B}2\bigr)$.

Cele două coordonate trebuie să coincidă simultan, deci cu `&&`. Accesul se face pe două niveluri: `S.A.x` înseamnă câmpul `x` al câmpului `A` din `S`.

::cod ii2.cpp | Expresia pentru mijloc

Expresia are valoarea 1 (adevărat) exact când $P$ e mijlocul. Împărțirea la `2` e reală (câmpurile sunt `float`). Varianta fără împărțire: `S.A.x + S.B.x == 2*P.x && S.A.y + S.B.y == 2*P.y`.

:::atentie O scăpare în barem
Baremul scrie `s.A.x` cu `s` mic, dar în enunț variabila se numește `S`. Folosiți numele din enunț. Comparația cu `==` pe numere reale e acceptată aici fiindcă enunțul cere exact egalitatea; într-un program real s-ar compara cu o toleranță (`fabs(a-b)<1e-6`).
:::

## II.3 Tabloul $4\times5$ cu cel mult trei atribuiri

Tabloul cerut, completat element cu element, cu liniile colorate după paritate:

::widget matrixfill

Pe liniile impare ($i=1,3$) valorile cresc cu 1 și încep de la $5i+1$ (6, 16), deci $a[i][j]=5i+j+1$. Pe liniile pare ($i=0,2$) valorile scad cu 1 și încep de la $5(i+1)$ (5, 15), deci $a[i][j]=5(i+1)-j$. Două atribuiri în corpul buclelor (una pe ramură):

::cod ii3.cpp | Completarea tabloului

Varianta cu o singură atribuire: `a[i][j] = (i%2==0) ? 5*(i+1)-j : 5*i+j+1;`

:::atentie O scăpare în barem
Baremul are `for(j=0; j<=5; j++)`, deci scrie și `a[i][5]`, care nu există (tabloul are coloanele 0–4). La $i=3$ asta iese din tablou. Corect este `j<5`, ca mai sus.
:::

# Subiectul al III-lea (30 de puncte)

## III.1 Subprogramul `AproapePrime`

**Pasul 1: când este $n$ aproape prim?** $n=p\cdot q$ cu $p,q$ prime *distincte*. Căutăm cel mai mic divizor $p\ge2$ al lui $n$; el e automat prim. Atunci $q=n/p$ trebuie să fie prim *și* $q\neq p$. Dacă nu găsim niciun divizor până la $\sqrt n$, $n$ e prim (sau 1) și nu e aproape prim. Exemple: $12=2\cdot6$ ($6$ nu e prim), $9=3\cdot3$ ($q=p$), $6=2\cdot3$ ✓.

**Pasul 2: min și max.** Parcurgem de la $a$ în sus până la primul număr aproape prim ($c$), apoi de la $b$ în jos până la ultimul ($d$). Numerele aproape prime sunt dese, deci ambele căutări se opresc repede. Dacă nu există niciunul sau există unul singur ($c=d$), cerința spune să dăm $0,0$.

::widget almostprime

Pentru $a=5,\ b=16$: aproape prime sunt $6,10,14,15$, deci $c=6$ și $d=15$ (ca în exemplu).

::cod iii1.cpp | AproapePrime

**Cost.** Testul `aproapePrim(n)` face cel mult $\sqrt n\approx3\cdot10^4$ pași pentru $n\le10^9$. Parcurgerea ar putea fi și liniară (toate numerele din $[a,b]$, verificând fiecare), iar baremul punctează exact acele elemente (antet, parcurgere, verificarea proprietății, min/max, transmiterea rezultatelor). Varianta de mai sus doar se oprește mai devreme: de ex. la $[1,10^9]$ se oprește după 6 verificări de la $a$ (numerele $1,\dots,6$) și 10 de la $b$ (de la $10^9$ la $999999991$) și dă $6$ și $999999991$. Parametrii `c` și `d` sunt transmiși prin referință (`int &`), ca să ajungă valorile la apelant.

:::retinut Verificat
Verificat cu brute-force (factorizare completă) pe 20 000 de intervale mici, inclusiv cazurile $c=d$ (un singur număr) și intervale fără niciun număr aproape prim (de ex. $[1,1]$, $[7,7]$): rezultat $0,0$.
:::

## III.2 Cuvintele care nu sunt anagrame ale lui $c$

**Idee.** Împărțim $s$ în cuvinte; pentru fiecare cuvânt verificăm dacă e anagramă a lui $c$; dacă *nu*, îl adăugăm la șirul rezultat (cu un spațiu înainte, dacă nu e primul). Dacă șirul rămâne gol, afișăm `nu exista`.

**Ce se construiește în memorie.** Enunțul cere „un șir de caractere” cu cuvintele cerute, separate prin spațiu, nu un tablou de cuvinte. De aceea programele de mai jos formează șirul-rezultat `rez` (cu `strcat`/`strncat`) și abia apoi îl afișează; afișarea cuvintelor direct, fără `rez`, ar pierde punctele pentru „construirea șirului nou” din barem. Baremul acceptă și varianta în care se șterg cuvintele-anagramă chiar din $s$ (șirul citit se modifică), dar nu e nevoie de `char[][]`.

**Anagramă.** Două cuvinte sunt anagrame exact când, *după sortarea literelor*, ies cuvinte identice. Sortăm o singură dată pe $c$, iar pentru fiecare cuvânt din $s$ sortăm o *copie* (cuvântul trebuie afișat în forma originală) și comparăm cu `strcmp`. Copiem doar dacă lungimea cuvântului coincide cu a lui $c$, deci copia are cel mult 20 de litere.

| cuvânt | sortat | $c$ sortat | verdict |
|---|---|---|---|
| `adina` | `aadin` | `aadin` | anagrame |
| `diana` | `aadin` | `aadin` | anagrame |
| `este` | `eest` | `aadin` | nu (și lungimi diferite) |

O alternativă fără sortare: vector de frecvență pe 26 de litere ($+1$ pentru cuvânt, $-1$ pentru $c$, apoi toate pozițiile trebuie să fie $0$), cu cost liniar în loc de $O(L\log L)$; la lungimi de cel mult 20 diferența nu contează, deci sortarea e varianta mai scurtă de scris.

::widget anagrams

Cuvântul începe la $i$ și se termină *înainte* de $j$ (poziția primului spațiu sau a lui `'\0'`). Pentru $s=$ `"este diana ei"`, cuvintele încep la $i=0,5,11$ și se termină înainte de $j=4,10,13$.

### Varianta 1: cu `strtok`

`strtok(s, " ")` întoarce pointer la primul cuvânt (și pune `'\0'` la finalul lui); `strtok(NULL, " ")` trece la următorul. Mai multe spații la rând sunt sărite automat. Șirul $s$ se modifică (fiecare spațiu devine `'\0'`).

::cod iii2_strtok.cpp | Cu strtok

### Varianta 2: `for i` (început de cuvânt), `while j` (sfârșit de cuvânt)

La poziția $i$ începe un cuvânt dacă `s[i]!=' '` și ($i=0$ sau `s[i-1]==' '`). Atunci $j$ avansează până la spațiu sau sfârșitul șirului, deci cuvântul este `s[i..j-1]`, de lungime $j-i$. Nu copiem cuvântul și nu modificăm $s$: funcția primește pointerul `s+i` și lungimea; adăugarea la rezultat se face cu `strncat(rez, s+i, j-i)`.

::cod iii2_ij.cpp | Cu perechea i, j

Exemplul 1 (`c = diana`), cuvânt cu cuvânt:

| cuvânt | anagramă a lui `diana`? | în rezultat? |
|---|---|---|
| `anagrama` | nu (lungime 8) | da |
| `numelui` | nu (lungime 7) | da |
| `adina` | **da** (`aadin`) | nu |
| `este` | nu | da |
| `diana` | **da** (identic) | nu |
| `scris`, `cu`, `litere`, `mici` | nu | da |

Rezultat: `anagrama numelui este scris cu litere mici`, ca în enunț. Complexitate: $O(|s|^2)$ în această implementare, deoarece `strcat` reparcurge `rez` de la început; pentru $|s|\le100$ e neglijabil (cu reținerea poziției de sfârșit ar fi $O(|s|)$). Fiecare cuvânt se sortează doar dacă are lungimea lui $c$, deci cel mult 20 de litere.

:::atentie Inconsecvență în enunț, Exemplul 2
Pentru $s=$ `adina este numele ei` și $c=$ `dana`, enunțul afișează `nu există`. Dar niciun cuvânt din $s$ nu e anagramă a lui `dana` (`adina` are 5 litere), deci după regula scrisă (și după Exemplul 1) rezultatul ar fi `adina este numele ei`. Mesajul `nu există` are sens abia când *toate* cuvintele sunt anagrame ale lui $c$ (de ex. $s=$ `dana nada`, $c=$ `dana`). Programele de mai sus urmează regula din text; baremul nu detaliază acest caz. Mesajul se scrie exact ca în enunț (cu diacritice sau fără, după cum cere evaluatorul); în cod folosim varianta fără diacritice, deoarece diacriticele în șiruri C++ pot da probleme la compilare. Poți încerca cazul în demonstrația de mai sus, cu butonul „Exemplul 2 din enunț”.
:::

Programele au fost comparate cu un brute-force (Python, sortarea literelor) pe 1500 de șiruri aleatoare, cu spații multiple și spații la început, plus cuvinte de 20 de litere: rezultate identice.

## III.3 Secvența maximă cu exact două apariții ale cifrei $c$

Fișierul `bac.in`: pe prima linie $c$, pe a doua cel mult $10^6$ cifre. Cerem lungimea maximă a unui subșir de elemente consecutive în care $c$ apare *de exact două ori*. Exemplu: $c=5$, șirul din enunț, răspuns $16$.

Cifrele $5$ sunt pe pozițiile $5,10,15,22$. Orice secvență cu exact două cinciuri conține două apariții consecutive și se poate extinde până lângă apariția dinainte și cea de după. Cea mai bună este între aparițiile $10$ și $15$, extinsă de la $6$ până la $21$: lungime $16$. Demonstrația de mai jos arată exact asta, cu poziții $p_0,p_1,p_2$ care „aleargă” prin șir.

::widget window

### a) Algoritmul și eficiența · 2p

Se citește fișierul o singură dată. Se rețin pozițiile a trei apariții consecutive ale lui $c$: $p_0<p_1<p_2$ (cu $p_0=0$ la început), iar la a treia apariție, pe poziția $i$, secvența maximă ce conține exact $p_1$ și $p_2$ este între $p_0+1$ și $i-1$, deci are lungimea $i-p_0-1$. Apoi $p_0\gets p_1,\ p_1\gets p_2,\ p_2\gets i$. La final se analizează și ultima secvență (până la poziția $n$).

**Eficiență:** un singur parcurs, deci timp $O(n)$; nu reținem șirul, doar $O(1)$ variabile, deci memorie $O(1)$. Mai jos sunt trei variante, de la cea mai simplă la cea optimă.

### Varianta 1: $O(n^2)$, fixez începutul $i$ și caut sfârșitul $j$

Pentru fiecare început $i$, avansez $j$ și număr aparițiile lui $c$ în $[i,j]$. Când numărul e exact 2, actualizez maximul; când depășește 2, opresc (`break`). Este corect, dar pentru $n=10^6$ face până la $\sim\frac{n^2}{2}=5\cdot10^{11}$ pași (de ex. când $c$ apare foarte rar), deci depășește timpul. Se acordă 3p la (b), nu 8p, după ultima notă din barem.

::cod iii3_n2.cpp | Varianta 1, O(n²)

### Varianta 2: $O(n)$ timp, two pointers (iterez sfârșitul $j$, trag începutul $i$)

Menținem fereastra $[i,j]$ cu *cel mult două* apariții ale lui $c$. La fiecare $j$ nou, dacă $a[j]=c$ crește contorul; cât timp contorul e $>2$, mutăm $i$ la dreapta (și scădem contorul când trecem peste un $c$). Pentru $j$ fixat, fereastra $[i,j]$ este *cea mai lungă* secvență ce se termină în $j$ și are cel mult 2 apariții; dacă ea are exact 2, e cea mai lungă cu exact 2 care se termină în $j$ (o secvență mai scurtă are $\le$ apariții). Fiecare element intră o dată și iese cel mult o dată, deci $O(n)$. Memorie: $O(n)$ (trebuie să putem citi `a[i]` când $i$ avansează).

::cod iii3_2p.cpp | Varianta 2, two pointers

Urmărire pe un șir mic: $c=5$, $a=1\,5\,2\,5\,3\,5\,4\,6$ (poziții de la 0):

| $j$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $a[j]$ | 1 | 5 | 2 | 5 | 3 | 5 | 4 | 6 |
| contor după $j$ | 0 | 1 | 1 | 2 | 2 | 3 | 2 | 2 |
| $i$ după `while` | 0 | 0 | 0 | 0 | 0 | 2 | 2 | 2 |
| contor după `while` | 0 | 1 | 1 | 2 | 2 | 2 | 2 | 2 |
| $j-i+1$ (dacă contor $=2$) | — | — | — | 4 | 5 | 4 | 5 | 6 |
| `best` | 0 | 0 | 0 | 4 | 5 | 5 | 5 | **6** |

La $j=5$ contorul ajunge 3 și $i$ sare de la 0 la 2 (trece peste `1` și peste primul `5`). Răspuns: $6$ (secvența $2\,5\,3\,5\,4\,6$).

### Varianta 3: $O(n)$ timp, $O(1)$ memorie (cea din barem)

La fiecare apariție a lui $c$ la poziția $n$ (numărând de la 1 pe măsură ce citim):
- prima apariție: $p_1=n$; a doua: $p_2=n$;
- de la a treia încolo: $\text{best}=\max(\text{best},\,n-p_0-1)$, apoi $p_0\gets p_1,\ p_1\gets p_2,\ p_2\gets n$;
- la final, dacă au fost cel puțin două apariții: $\text{best}=\max(\text{best},\,n-p_0)$ (ultima secvență merge până la capăt).

::cod iii3_o1.cpp | Varianta 3, O(1) memorie

| | Timp | Memorie | Notă |
|---|---|---|---|
| Varianta 1 | $O(n^2)$ | $O(n)$ | corectă, prea lentă (3p la (b)) |
| Varianta 2 | $O(n)$ | $O(n)$ | eficientă în timp, reține șirul |
| Varianta 3 | $O(n)$ | $O(1)$ | **ideală**: timp și memorie eficiente, citire într-un singur parcurs |

**Cazuri limită:** dacă $c$ apare de mai puțin de două ori (sau $c>9$, deci nu apare deloc), nicio secvență nu are exact două apariții și răspunsul e $0$. Toate cele trei variante dau $16$ pe exemplu și au fost comparate cu un brute-force pe 2000 de teste aleatoare mici (inclusiv șir gol).

# Recapitulare

- **I.2:** urmăriți ordinea *înainte* și *după* apelul recursiv; ieșirea e $0\,2\,1\,3\,2$.
- **II.1:** bucla interioară este restul împărțirii; algoritmul calculează $2^k\operatorname{cmmdc}(x,y)$. Prima **cât timp** din text e cea exterioară; la înlocuirea ei cu test final se păstrează testul inițial printr-un **dacă** $y>0$.
- **II.3:** paritatea liniei decide sensul valorilor; atenție la `j<5`, nu `j<=5`.
- **III.1:** cel mai mic divizor $p$ al lui $n$, apoi $n/p$ prim și diferit de $p$.
- **III.2:** separarea în cuvinte (cu `strtok` sau cu perechea $i,j$) și anagramă prin sortarea literelor (cuvânt vs. $c$).
- **III.3:** aparițiile lui $c$ definesc ferestrele; $p_0,p_1,p_2$ dau $O(n)$ timp și $O(1)$ memorie.
