---
title: Recursivitate
subtitle: Fișă de pregătire BAC: subprograme recursive
summary: Caz de bază și pas recursiv, ordinea efectelor (înainte sau după apel), recursivitate pe tablouri și șiruri, numărul de apeluri, Hanoi. Cu 14 grile, 5 programe rezolvate și demonstrații interactive.
order: 5
---

### Cum este organizată fișa

- **Partea I — Recursivitate** (în programă): ce este recursivitatea, funcții care returnează valori, ordinea efectelor (înainte/după apel), tablouri, șiruri, numărul de apeluri și complexitatea.
- **Partea II — Extensii față de programă**: Turnurile din Hanoi.
- **Partea III — Probleme de tip BAC rezolvate** (grile și programe), apoi recapitularea formulelor și greșelile frecvente.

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
Exemple rezolvate pas cu pas. Încearcă să le rezolvi singur înainte să citești rezolvarea.
:::

### Convenții folosite în toată fișa

- $[a/b]$ înseamnă câtul întreg (`a/b` în C++), $a\%b$ restul. Vectorii se indexează de la $1$, șirurile de caractere de la $0$; programele citesc din `rec.in`.
- Programele C++ citesc din fișiere (formatul e descris lângă fiecare program) și au fost verificate pe multe exemple, comparate cu o soluție de referință.

# Partea I — Recursivitate

## 1. Ce este recursivitatea

:::formule
Un subprogram este **recursiv** dacă se apelează pe el însuși. Orice subprogram recursiv corect are:
- un **caz de bază** (condiția de oprire): o situație rezolvată direct, fără apel recursiv;
- un **pas recursiv**: problema se reduce la una *mai mică* de același tip, iar apelul se face cu parametri care se apropie de cazul de bază.

Fiecare apel are propria **înregistrare** pe *stiva de apeluri*: parametrii și variabilele locale. Apelurile se „coboară” până la cazul de bază, apoi se „urcă”, fiecare apel terminându-se în ordinea *inversă* apelării.
:::

::widget stiva

:::retinut
Pentru a înțelege un subprogram recursiv, *urmărește apelurile pe hârtie*: scrie fiecare apel cu parametrii lui, coboară până la cazul de bază, apoi urcă și calculează valorile returnate. Nu încerca să „vezi” tot rezultatul dintr-o dată.
:::

:::atentie
Dacă lipsește cazul de bază sau pasul nu se apropie de el, apelurile nu se mai opresc și stiva se umple (*depășire de stivă*, programul se oprește cu eroare). De exemplu `f(n)` cu `return n*f(n-2)` și cazul de bază `n==0` nu se termină pentru $n$ impar: $5,3,1,-1,-3,\dots$ nu ajunge niciodată la $0$.
:::

## 2. Funcții recursive care returnează o valoare

:::formule
Modele de definiții recursive (cu cazul de bază):

| | |
|---|---|
| factorial | $0!=1$, $n!=n\cdot(n-1)!$ |
| putere | $b^0=1$, $b^e=b\cdot b^{e-1}$ |
| Fibonacci | $F(0)=0$, $F(1)=1$, $F(n)=F(n-1)+F(n-2)$ |
| număr de cifre | $nc(n)=1$ pentru $n<10$, $nc(n)=1+nc([n/10])$ |
| suma cifrelor | $sc(0)=0$, $sc(n)=n\%10+sc([n/10])$ |
| cmmdc (Euclid) | $\mathrm{cmmdc}(a,0)=a$, $\mathrm{cmmdc}(a,b)=\mathrm{cmmdc}(b,a\%b)$ |

**Oglindit cu parametru acumulator:** `ogl(n,r)` întoarce $r$ dacă $n=0$, altfel `ogl(n/10, r*10+n%10)`; se apelează cu $r=0$.
:::

Programul citește $n$, $a$, $b$ și afișează $n!$, $F(n)$, numărul de cifre, suma cifrelor și oglinditul lui $a$, apoi $\mathrm{cmmdc}(a,b)$.

::cod r1_functii.cpp | Funcții recursive care returnează valori

:::exemplu Exemplu: urmărirea oglinditului lui 1204
$\mathrm{ogl}(1204,0)\to\mathrm{ogl}(120,4)\to\mathrm{ogl}(12,40)\to\mathrm{ogl}(1,402)\to\mathrm{ogl}(0,4021)=4021$. Pentru $n=2025$: $\mathrm{sc}(2025)=5+\mathrm{sc}(202)=5+2+\mathrm{sc}(20)=5+2+0+2+\mathrm{sc}(0)=9$. Pentru Euclid: $\mathrm{cmmdc}(84,36)\to\mathrm{cmmdc}(36,12)\to\mathrm{cmmdc}(12,0)=12$, deci $12$.
:::

:::atentie
Atenție la *unde* se face operația cu valoarea returnată: `return n*fact(n-1)` înmulțește *după* întoarcere. O funcție care se termină fără `return` pe o ramură întoarce o valoare nedefinită. Un `fact` pentru $n>20$ depășește `long long`.
:::

## 3. Ordinea efectelor: afișare înainte sau după apel

:::formule
La o procedură recursivă contează *poziția* instrucțiunii de afișare față de apelul recursiv:
- **înainte** de apel: efectele apar în ordinea *coborârii* (`descresc`: $n, n-1,\dots,1$);
- **după** apel: efectele apar în ordinea *urcării*, deci inversată (`cresc`: $1,2,\dots,n$);
- **între două apeluri**: se obține un șir simetric (`dublu`: $1\,2\,1\,3\,1\,2\,1\dots$ cu $2^n-1$ termeni).
:::

::widget ordine

Programul citește $n$ din `rec.in`.

::cod r2_ordine.cpp | Afișare înainte, după și între apeluri

:::exemplu Exemplu: scrierea în baza 2 a lui 13
`binar(13)` apelează `binar(6)`, apoi `binar(3)`, `binar(1)`, `binar(0)` (nu face nimic). La urcare se afișează resturile $1\%2=1$, $3\%2=1$, $6\%2=0$, $13\%2=1$: se obține $\mathbf{1101}$, adică cifrele în ordinea corectă. Dacă afișarea ar fi *înainte* de apel, s-ar obține $1011$ (invers).
:::

:::exemplu Exemplu: două apeluri
`dublu(2)`: `dublu(1)` afișează $1$ (cu două apeluri goale în jurul lui), apoi se afișează $2$, apoi încă o dată `dublu(1)`: $1$. Rezultat: $1\,2\,1$. Pentru $n=3$: $1\,2\,1\;3\;1\,2\,1$.
:::

:::atentie
La grile cu două apeluri recursive (`dublu`), numără întâi *câți* termeni se afișează ($2^n-1$) și fixează valoarea din mijloc ($n$); apoi completezi simetric. La afișarea cifrelor unui număr, ordinea (înainte/după) decide dacă ies cifrele în ordinea scrierii sau inversate.
:::

## 4. Recursivitate pe tablouri unidimensionale

:::formule
Un vector $v[i..n]$ se prelucrează prin „primul element + restul”: indicele $i$ crește la fiecare apel, iar cazul de bază este $i>n$ (sau $i=n$). Modele: $\mathrm{suma}(i)=v[i]+\mathrm{suma}(i+1)$; $\mathrm{maxim}(i)=\max(v[i],\mathrm{maxim}(i+1))$. **Căutarea binară** într-un vector *sortat* compară $x$ cu elementul din mijloc $m=[(st+dr)/2]$ și continuă în jumătatea potrivită (cazul de bază: $st>dr$, elementul nu există); numărul de apeluri este cel mult $\lfloor\log_2 n\rfloor+2$ (cel din urmă, cu $st>dr$, este gol).
:::

Programul citește $n$, vectorul și o valoare $x$; afișează suma, maximul, numărul de apariții, vectorul inversat (prin schimbarea capetelor, apoi a interiorului) și rezultatul căutării binare în vectorul sortat.

::cod r3_tablouri.cpp | Recursivitate pe vectori: sumă, maxim, inversare, căutare binară

:::atentie
Căutarea binară are sens doar pe vector *sortat*; programul îl sortează înainte. Pentru inversare, cazul de bază este $st\ge dr$ (nu $st=dr$), altfel un vector cu număr par de elemente nu se oprește.
:::

## 5. Recursivitate pe șiruri de caractere

:::formule
Un șir `s` se prelucrează caracter cu caracter, cu indicele $i$ ca parametru; cazul de bază este `s[i]=='\0'`. Pentru palindrom se compară capetele $s[i]$ și $s[j]$, apoi se continuă cu $(i+1,j-1)$; cazul de bază este $i\ge j$. Afișarea *după* apel inversează șirul.
:::

Intrare `rec.in`: un cuvânt din litere mici.

::cod r4_siruri.cpp | Recursivitate pe șiruri: lungime, oglindire, palindrom

:::exemplu Exemplu: ana, anna și abca
Pentru `ana`: $\mathrm{palindrom}(0,2)$ compară `a`=`a`, apoi $\mathrm{palindrom}(1,1)$ are $i\ge j$ și întoarce $1$. Pentru `anna`: $\mathrm{palindrom}(0,3)$ compară `a`=`a`, apoi $\mathrm{palindrom}(1,2)$ compară `n`=`n`, apoi $\mathrm{palindrom}(2,1)$ are $i\ge j$ și întoarce $1$ (la lungime pară capetele se „depășesc”). Pentru `abca`: capetele `a`=`a`, apoi $\mathrm{palindrom}(1,2)$ compară `b`$\ne$`c` și întoarce $0$.
:::

## 6. Numărul de apeluri și complexitatea

:::formule
Pentru un subprogram cu *un singur* apel recursiv, care scade $n$ cu $1$ și face $O(1)$ lucru la fiecare apel (factorial, suma unui vector), timpul este proporțional cu numărul de niveluri: $O(n)$. Pentru Fibonacci recursiv, fiecare apel pornește alte două: numărul de apeluri pentru $F(n)$ este $2F(n+1)-1$, deci crește exponențial.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 10 | 20 |
|---|---|---|---|---|---|---|---|---|
| apeluri `fib(n)` | 1 | 3 | 5 | 9 | 15 | 25 | 177 | 21891 |
:::

::widget fibtree

:::retinut
Același argument se verifică pe arborele de apeluri: $F(4)$ are $9$ noduri, $F(5)$ are $15$. Același calcul $F(2)$ apare de mai multe ori, de aceea Fibonacci se face iterativ (reținând ultimii doi termeni) dacă $n$ este mare. Un subprogram care face $k$ apeluri, fiecare pe o problemă cu $1$ mai mică, face de ordinul $k^n$ apeluri; cu un singur apel pe problema redusă la jumătate (căutarea binară) se fac doar $\log_2 n$.
:::

# Partea II — Extensii față de programă

## 7. Turnurile din Hanoi și numărul de apeluri

:::formule
**Hanoi:** mutarea a $n$ discuri de pe tija $A$ pe tija $C$ (folosind $B$), un disc o dată, fără a pune un disc mare peste unul mic. Se mută $n-1$ discuri pe $B$, se mută discul $n$ pe $C$, apoi cele $n-1$ discuri de pe $B$ pe $C$. Numărul de mutări: $M(n)=2M(n-1)+1$, deci $M(n)=2^n-1$.
:::

Programul alăturat afișează mutările pentru $n\le4$, numărul lor și numărul de apeluri ale lui `fib(n)` (verificarea formulei $2F(n+1)-1$ din secțiunea 6).

::cod r5_hanoi_apeluri.cpp | Hanoi și numărul de apeluri la Fibonacci

::widget hanoi

:::exemplu Exemplu: n=2
Mutări: `disc 1: A->B`, `disc 2: A->C`, `disc 1: B->C`; în total $2^2-1=3$ mutări.
:::

:::atentie
Hanoi, memorarea valorilor deja calculate pentru Fibonacci (*memoizare*) și transformarea unui subprogram recursiv în unul iterativ depășesc programa; apar mai ales în probleme de olimpiadă. Backtracking-ul (generări de permutări, submulțimi) este tratat în capitolul următor.
:::

# Partea III — Probleme de tip BAC rezolvate

## 8. Grile

:::grila G1. Ce calculează funcția
Ce se afișează la `cout<<f(7);`?

`int f(int n){`

`  if (n<=0) return 0;`

`  return f(n-1)+n%2;`

`}`
( ) 3
( ) 7
( ) 16
(x) 4
---
Funcția numără numerele impare din $[1,n]$: $1,3,5,7$, deci $\mathbf{4}$. (Suma lor, $16$, nu se calculează aici.)
:::

:::grila G2. Putere
Ce valoare are `p(3,4)`?

`int p(int b,int e){`

`  if (e==0) return 1;`

`  return b*p(b,e-1);`

`}`
( ) 12
( ) 64
(x) 81
( ) 243
---
$p(3,4)=3\cdot p(3,3)=\dots=3\cdot3\cdot3\cdot3\cdot p(3,0)=3^4=\mathbf{81}$.
:::

:::grila G3. Două apeluri
Ce se afișează la `g(3)`?

`void g(int n){`

`  if (n>0){ g(n-1); cout<<n; g(n-1); }`

`}`
( ) 123321
(x) 1213121
( ) 3212123
( ) 1231231
---
Șirul are $2^3-1=7$ cifre, cu $3$ la mijloc: $g(2)=121$, deci $g(3)=\mathbf{121}\,3\,\mathbf{121}$, adică `1213121`.
:::

:::grila G4. Litere și cifre
Ce se afișează la `f(s,0)` pentru `s="in7fo9"`?

`void f(char s[],int i){`

`  if (s[i]==0) return;`

`  if (s[i]>='0' && s[i]<='9'){ cout<<s[i]; f(s,i+1); }`

`  else { f(s,i+1); cout<<s[i]; }`

`}`
( ) 97ofni
( ) in7fo9
( ) ofni79
(x) 79ofni
---
Cifrele se afișează *la coborâre*, în ordinea din șir: $7$, apoi $9$. Literele se afișează *la urcare*, deci inversate: `o`, `f`, `n`, `i`. Rezultat: `79ofni`.
:::

:::grila G5. Numărul de pași
Ce valoare are `g(1,40)`?

`int g(int a,int b){`

`  if (a>=b) return 0;`

`  return 1+g(a+3,b-1);`

`}`
(x) 10
( ) 13
( ) 9
( ) 40
---
După $k$ pași perechea este $(1+3k,\,40-k)$. Se oprește când $1+3k\ge40-k$, adică $4k\ge39$, deci $k=10$. Valoarea întoarsă este $\mathbf{10}$.
:::

:::grila G6. Numărul de apeluri
Variabila globală `c` este inițial $0$. Ce valoare are `c` după `f(5)`?

`int f(int n){`

`  c++;`

`  if (n<2) return n;`

`  return f(n-1)+f(n-2);`

`}`
( ) 5
( ) 8
(x) 15
( ) 11
---
Arborele de apeluri al lui $F(5)$ are $2F(6)-1=2\cdot8-1=\mathbf{15}$ noduri ($F(5)$ însuși are valoarea $5$, ceea ce este o capcană).
:::

:::grila G7. Suma cifrelor pare
Ce valoare are `s(2468135)`?

`int s(int n){`

`  if (n==0) return 0;`

`  return s(n/10)+(n%2==0 ? n%10 : 0);`

`}`
( ) 9
( ) 29
(x) 20
( ) 2468
---
La fiecare nivel se adaugă ultima cifră a lui $n$ doar dacă $n$ este par, adică dacă ultima cifră este pară: $2+4+6+8=\mathbf{20}$.
:::

:::grila G8. Număr în baza 2
Ce valoare are `g(13)`?

`int g(int n){`

`  if (n==0) return 0;`

`  return g(n/2)*10+n%2;`

`}`
( ) 13
(x) 1101
( ) 1011
( ) 26
---
Funcția scrie în baza $2$ numărul $n$, ca număr zecimal: $g(13)=g(6)\cdot10+1=(g(3)\cdot10+0)\cdot10+1=\dots=\mathbf{1101}$. Restul $n\%2$ se adaugă la urcare, cu puteri crescătoare ale lui $10$ (cifra cea mai puțin semnificativă rămâne la sfârșit), deci cifrele ies în ordinea corectă; oglinditul $1011$ s-ar obține cu un acumulator $r\cdot10+n\%2$ la coborâre.
:::

:::grila G9. Euclid
Ce valoare are `e(84,36)`?

`int e(int a,int b){`

`  if (b==0) return a;`

`  return e(b,a%b);`

`}`
( ) 6
( ) 36
( ) 4
(x) 12
---
$e(84,36)\to e(36,12)\to e(12,0)=\mathbf{12}$ (cel mai mare divizor comun).
:::

:::grila G10. Oprirea apelurilor
Ce se întâmplă la `f(5)`?

`int f(int n){`

`  if (n==0) return 1;`

`  return n*f(n-2);`

`}`
( ) 15
( ) 1
( ) 105
(x) apelurile nu se opresc (depășire de stivă)
---
Parametrii sunt $5,3,1,-1,-3,\dots$: nu se atinge niciodată $0$, deci apelurile nu se opresc și stiva se depășește. Rezultatul $15=5\cdot3\cdot1$ ar fi corect numai dacă cazul de bază ar fi `n<=1`.
:::

:::grila G11. Cifrele unui număr
Ce se afișează la `f(123)`?

`void f(int n){`

`  if (n>0){ cout<<n%10<<" "; f(n/10); cout<<n%10<<" "; }`

`}`
( ) 3 2 1
( ) 1 2 3 1 2 3
(x) 3 2 1 1 2 3
( ) 1 2 3 3 2 1
---
La coborâre se afișează ultimele cifre: $3,\,2,\,1$; la urcare, în ordine inversă a apelurilor: $1,\,2,\,3$. Rezultat: `3 2 1 1 2 3`.
:::

:::grila G12. Variabilă globală
Variabila globală `x` este $0$. Ce valoare are `x` după `f(3)`?

`void f(int n){`

`  if (n>0){ x+=n; f(n-1); x*=2; }`

`}`
(x) 48
( ) 24
( ) 12
( ) 6
---
La coborâre: $x=3$, apoi $3+2=5$, apoi $5+1=6$. La urcare se execută de $3$ ori `x*=2`: $6\cdot2\cdot2\cdot2=\mathbf{48}$.
:::

:::grila G13. Fibonacci cu alt caz de bază
Ce valoare are `f(6)`, unde `f(n)` întoarce $1$ pentru $n\le1$, altfel $f(n-1)+f(n-2)$?
( ) 8
(x) 13
( ) 21
( ) 6
---
Valorile sunt $f(0)=f(1)=1$, $f(2)=2$, $f(3)=3$, $f(4)=5$, $f(5)=8$, $f(6)=\mathbf{13}$. (Spre deosebire de $F(6)=8$, aici cazul de bază este $1$.)
:::

:::grila G14. Figură cu stele
Ce se afișează la `f(3)`?

`void f(int n){`

`  if (n>0){ f(n-1); for (int i=0;i<n;i++) cout<<"*"; cout<<"\n"; }`

`}`
( ) `***`, `**`, `*` (pe trei linii)
( ) `***` (pe o linie)
(x) `*`, `**`, `***` (pe trei linii)
( ) `*`, `*`, `*` (pe trei linii)
---
Linia cu $n$ stele se scrie *după* apelul $f(n-1)$, deci întâi $1$ stea, apoi $2$, apoi $3$: `*`, `**`, `***` pe linii separate (triunghi crescător).
:::

## 9. Probleme cu programe

:::exemplu P1. Cifre cu subprograme recursive
Să se scrie subprograme recursive care determină, pentru un număr natural $n$: numărul de cifre, suma cifrelor și oglinditul.

*Idee:* cazul de bază $n<10$ (sau $n=0$), pasul lucrează cu $n/10$ și $n\%10$ (secțiunea 2). Oglinditul se face cel mai simplu cu parametru acumulator `r`: $r\cdot10+n\%10$.
:::

:::exemplu P2. Scrierea în baza 2
Să se afișeze reprezentarea binară a lui $n$ *fără* tablou.

*Idee:* `binar(n/2)` *înainte* de afișarea lui $n\%2$ (secțiunea 3); numărul $0$ trebuie tratat separat, altfel nu se afișează nimic.
:::

:::exemplu P3. Operații pe vector
Suma, maximul, numărul de apariții ale lui $x$ și inversarea unui vector, fără cicluri.

*Idee:* „primul element + restul” cu indicele $i$ ca parametru; la inversare se schimbă capetele și se continuă pe interior (secțiunea 4).
:::

:::exemplu P4. Palindrom recursiv
Se citește un cuvânt; să se verifice dacă este palindrom, fără a-l oglindi.

*Idee:* se compară $s[i]$ cu $s[j]$ și se continuă cu $(i+1,j-1)$; cazul de bază $i\ge j$ (secțiunea 5).
:::

:::retinut
Pentru fiecare subprogram recursiv, în ordine: (1) care este cazul de bază? (2) care este pasul și se apropie de cazul de bază? (3) efectul este înainte sau după apelul recursiv? (4) ce se returnează la urcare? Pe o grilă, scrie primele apeluri pe hârtie.
:::

## 10. Recapitulare: formule și greșeli frecvente

:::formule
- Subprogram recursiv = caz de bază + pas care se apropie de el; fiecare apel are propriile variabile pe stivă.
- Efect *înainte* de apel: ordinea coborârii; *după* apel: ordinea inversă; între două apeluri: șir simetric.
- Cifre: $nc(n)=1+nc([n/10])$; $sc(n)=n\%10+sc([n/10])$; oglindit cu acumulator $r\cdot10+n\%10$.
- $\mathrm{cmmdc}(a,b)=\mathrm{cmmdc}(b,a\%b)$, cazul de bază $b=0$.
- $F(n)$ recursiv: $2F(n+1)-1$ apeluri (exponențial); două apeluri pe nivel: $2^n-1$ afișări în `dublu`.
- Hanoi: $2^n-1$ mutări. Căutare binară: cel mult $\lfloor\log_2 n\rfloor+2$ apeluri.
:::

:::atentie
- Lipsa cazului de bază sau un pas care nu se apropie de el: depășire de stivă.
- Nu confunda valoarea unei funcții (`F(5)=5`) cu numărul ei de apeluri ($15$).
- Inversare cu cazul de bază $st=dr$ (în loc de $st\ge dr$): recursivitate infinită (depășire de stivă) pentru vector de lungime pară.
- Cazul $n=0$ la scrierea în baza $2$ (`binar(0)` nu afișează nimic) tratează-l separat.
- Pe grile cu variabile globale, notează valoarea la coborâre *și* la urcare.
:::

### Surse

Culegere de grile de BAC, capitolul „Funcții recursive” (folosită doar ca tipuri de itemi, reformulați); programa de BAC pentru informatică (subprograme recursive). Toate programele din fișă au fost compilate fără avertismente și comparate cu o soluție de referință pe teste aleatoare; rezultatele grilelor au fost obținute rulând secvențele.
