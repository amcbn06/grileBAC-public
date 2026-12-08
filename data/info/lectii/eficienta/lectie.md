---
title: Anexă: eficiență și complexitate
subtitle: Fișă de pregătire BAC: analiza complexității algoritmilor
summary: Notația O, complexitatea ciclurilor și a subprogramelor recursive, algoritmii din fișele anterioare, căutare, numere prime, putere, Euclid, Fibonacci în trei feluri, ciurul lui Eratostene. Cu 16 grile, 6 programe rezolvate și demonstrații interactive.
order: 9
---

### Cum este organizată fișa

- **Partea I — Anexă: eficiență și complexitate** (în programă): notația $O$, complexitatea ciclurilor, a subprogramelor recursive și a algoritmilor din fișele anterioare, căutare/primalitate/putere/Euclid, Fibonacci în trei feluri.
- **Partea II — Extensii față de programă**: ciurul lui Eratostene, notațiile $\Omega$ și $\Theta$.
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

- $n$ este dimensiunea datelor; $\lfloor x\rfloor$ este partea întreagă, $\log$ înseamnă $\log_2$; programele citesc din `efic.in` și numără pașii.
- Programele C++ citesc din fișiere (formatul e descris lângă fiecare program) și au fost verificate pe multe exemple, comparate cu o soluție de referință.

# Partea I — Eficiență și complexitate

## 1. Ce este eficiența și notația $O$

:::formule
Eficiența unui algoritm se măsoară prin **timpul** de execuție (numărul de operații elementare: atribuiri, comparări, operații aritmetice) și prin **memoria** folosită, ambele în funcție de dimensiunea datelor ($n$). Se notează $f(n)=O(g(n))$ dacă există $c>0$ și $n_0$ astfel încât $f(n)\le c\cdot g(n)$ pentru orice $n\ge n_0$ (informal: „$f$ crește cel mult cât $g$”). Reguli:
- **constantele și termenii mici dispar:** $5n^2+3n+7=O(n^2)$; $O(2n)=O(n)$; $O(\frac{n^2}{2})=O(n^2)$;
- **secvențe de prelucrări se adună, deci contează cea mai mare:** $O(n)+O(n^2)=O(n^2)$ (maximul);
- **prelucrări imbricate se înmulțesc:** un ciclu de $n$ pași care conține un ciclu de $n$ pași: $O(n\cdot n)$;
- baza logaritmului nu contează: $O(\log_2 n)=O(\log_{10} n)=O(\log n)$.

Ordinea claselor: $O(1)<O(\log n)<O(\sqrt n)<O(n)<O(n\log n)<O(n^2)<O(n^3)<O(2^n)<O(n!)$.
:::

::widget growth

:::retinut
La o secundă, un calculator obișnuit face de ordinul $10^8$ operații simple. Din ordinul de complexitate și din limita lui $n$ se estimează dacă un algoritm *încape în timp*: $O(n)$ merge pentru $n$ până la $10^7$, $O(n\log n)$ până la $\approx 10^6$, $O(n^2)$ doar până la $\approx10^4$, $O(n^3)$ până la $\approx 500$, $O(2^n)$ până la $\approx 25$, $O(n!)$ până la $\approx 10$. Aceste valori sunt orientative.
:::

:::atentie
Complexitatea se exprimă *în funcție de datele de intrare*, nu de valoarea unei variabile arbitrare. Pentru un număr $N$ (nu un vector), „$n$” este $N$ însuși într-un ciclu `for (d=2; d<=N; d++)`, dar este numărul de cifre în ciclul `while (N>0) N/=10`: acesta are $O(\log N)$ pași. Distinge cazul cel mai defavorabil de cazul mediu: căutarea secvențială găsește uneori elementul din primul pas, dar complexitatea se dă pentru cazul cel mai defavorabil, $O(n)$.
:::

## 2. Complexitatea ciclurilor

:::formule
| ciclul | numărul de execuții | complexitate |
|---|---|---|
| `for (i=1; i<=n; i++)` | $n$ | $O(n)$ |
| `for (i=1; i<=n; i*=2)` | $\lfloor\log_2 n\rfloor+1$ | $O(\log n)$ |
| `for (x=n; x>0; x/=2)` | $\lfloor\log_2 n\rfloor+1$ | $O(\log n)$ |
| `for (i=0; i<n; i+=k)` | $\lceil n/k\rceil$ | $O(n)$ ($k$ constant) |
| `for (i=1; i*i<=n; i++)` | $\lfloor\sqrt n\rfloor$ | $O(\sqrt n)$ |
| $i\le n$, $j\le n$ (independente) | $n^2$ | $O(n^2)$ |
| $i\le n$, $j\le i$ (dependente) | $\frac{n(n+1)}{2}$ | $O(n^2)$ |
| $i\le n$, $j$ se dublează | $n(\lfloor\log_2 n\rfloor+1)$ | $O(n\log n)$ |
| $i\le n$, `j=i; j<=n; j+=i` | $\sum_{i=1}^{n}\lfloor n/i\rfloor\approx n\ln n$ | $O(n\log n)$ |
:::

Programul citește $n$ și numără execuțiile corpului pentru modelele din tabel (fără `i+=k`), ca să se poată verifica formulele.

::cod e1_cicluri.cpp | Numărarea execuțiilor pentru modelele de cicluri

::widget loops

:::exemplu Exemplu: n=16
Modelele A…H dau: $16$; $5$ ($i=1,2,4,8,16$); $256$; $\frac{16\cdot17}{2}=136$; $16\cdot5=80$; $50$; $5$; $4$ ($i=1,2,3,4$ deoarece $5^2=25>16$).
:::

:::atentie
Când al doilea ciclu depinde de primul (`j<=i`), nu înmulți „$n\cdot n$” fără să socotești numărul real ($\frac{n(n+1)}{2}$): ordinul rămâne $O(n^2)$, dar numărul exact de pași este jumătate. Două cicluri *unul după altul* se adună ($O(n)+O(n^2)=O(n^2)$), nu se înmulțesc. Un ciclu care apelează un subprogram are complexitatea (pași $\times$ complexitatea subprogramului): $n$ apeluri ale unei sortări $O(n^2)$ dau $O(n^3)$.
:::

## 3. Complexitatea subprogramelor recursive

:::formule
Se scrie o **relație de recurență** pentru timpul $T(n)$ și se rezolvă:

| recurența | exemplu | complexitate |
|---|---|---|
| $T(n)=T(n-1)+O(1)$ | factorial, suma unui vector | $O(n)$ |
| $T(n)=T(n-1)+O(n)$ | selecție recursivă | $O(n^2)$ |
| $T(n)=2\,T(n-1)+O(1)$ | Hanoi, funcția `g` cu două apeluri | $O(2^n)$ |
| $T(n)=T(n-1)+T(n-2)+O(1)$ | Fibonacci recursiv | $O(2^n)$ (limită superioară) |
| $T(n)=T(n/2)+O(1)$ | căutare binară recursivă | $O(\log n)$ |
| $T(n)=2\,T(n/2)+O(n)$ | sortare prin interclasare | $O(n\log n)$ |

Numărul de apeluri pentru o funcție care se apelează de două ori cu $n-1$ este $2^{n+1}-1$ (cu caz de bază la $n=0$). Adâncimea recursivității (numărul de apeluri „în așteptare”) este memoria folosită pe stivă: $O(n)$ când parametrul scade cu $1$ la fiecare apel, chiar dacă sunt două apeluri pe nivel.
:::

:::exemplu Exemplu: T(n)=2T(n-1)+1
Pentru `g(n)` care începe cu `c++` și, dacă $n>0$, apelează de două ori `g(n-1)`: numărul de apeluri este $1,3,7,15,\dots$, adică $2^{n+1}-1$ (pentru $n=10$: $2047$). Fibonacci recursiv: $2F(n+1)-1$ apeluri, aproximativ $1{,}62^n$, adică exponențial.
:::

:::atentie
Dacă într-o recursivitate cu două apeluri problema scade *la jumătate* (nu cu $1$), formula $2^n$ nu se aplică: cu $T(n)=2T(n/2)+O(n)$ se obține $O(n\log n)$. Numără întotdeauna *câte* apeluri și *cât* scade parametrul la fiecare.
:::

## 4. Complexitatea algoritmilor din fișele anterioare

:::formule
| algoritm | complexitate |
|---|---|
| parcurgere, sumă, minim/maxim, număr de apariții | $O(n)$ |
| căutare secvențială / binară (vector sortat) | $O(n)$ / $O(\log n)$ |
| maximul unui vector sortat crescător | $O(1)$ (ultimul element) |
| inserare / ștergere pe o poziție, rotire | $O(n)$ |
| sortare prin selecție / bubble sort | $O(n^2)$ |
| sortare prin numărare ($\le M$) | $O(n+M)$ |
| `sort` din STL | $O(n\log n)$ |
| interclasare a doi vectori sortați | $O(n+m)$ |
| doi indici (perechi cu suma dată, vector sortat) | $O(n)$ |
| prelucrări pe o matrice $n\times m$ / produs de matrici | $O(nm)$ / $O(n\,m\,p)$ |
| verificare număr prim, ciclu până la $\sqrt N$ | $O(\sqrt N)$ |
| cmmdc cu algoritmul lui Euclid; ridicare la putere rapidă | $O(\log N)$ / $O(\log e)$ |
| parcurgere graf (BFS/DFS) cu matrice / cu liste de adiacență | $O(n^2)$ / $O(n+m)$ |
| backtracking: permutări; submulțimi | $O(n\cdot n!)$; $O(n\cdot2^n)$ |
:::

:::atentie
Complexitatea pentru numere se exprimă adesea în funcție de *valoarea* $N$ (de exemplu primalitatea cu ciclul până la $\sqrt N$), dar *numărul de cifre* al lui $N$ este $\log N$: algoritmii „în numărul de cifre” sunt $O(\log N)$ (suma cifrelor, oglinditul). Numărul de soluții generate de backtracking domină complexitatea: pentru permutări este $n!$, oricât de simplă ar fi verificarea.
:::

## 5. Căutare, numere prime, putere, Euclid: câți pași?

:::formule
**Căutarea binară** într-un vector sortat de $n$ elemente face cel mult $\lfloor\log_2 n\rfloor+1$ comparări (pentru $n=1000$: $10$; pentru $n=10^6$: $20$), față de $n$ la căutarea secvențială. **Primalitatea:** $N$ are un divizor propriu dacă și numai dacă are unul $\le\sqrt N$, deci ciclul $d=2,\dots,\lfloor\sqrt N\rfloor$ ($d\cdot d\le N$) este suficient; $N$ prim cere $\lfloor\sqrt N\rfloor-1$ pași (față de $N-2$ pentru $d<N$). **Ridicarea la putere rapidă:** $b^e=(b^{e/2})^2$ pentru $e$ par, $b\cdot b^{e-1}$ pentru $e$ impar; numărul de înmulțiri este $\lfloor\log_2 e\rfloor+1$ (pătrate) plus numărul de cifre $1$ din scrierea binară a lui $e$. **Euclid:** numărul de pași este $O(\log\min(a,b))$; pentru perechi de numere Fibonacci consecutive este cel mai mare.
:::

**Programul 1:** numărul de pași la căutarea secvențială și la cea binară (cel mai rău caz).

::cod e2_cautari.cpp | Pașii la căutarea secvențială și binară

**Programul 2:** testul de primalitate în trei variante (pași până la primul divizor).

::cod e3_prim.cpp | Testul de primalitate în trei variante

**Programul 3:** putere modulară (naiv și rapid) și algoritmul lui Euclid, cu numărul de pași.

::cod e4_putere_euclid.cpp | Putere modulară și Euclid, cu numărul de pași

::widget steps

:::exemplu Exemplu: câți pași?
$N=10007$ (prim): ciclul până la $\sqrt N$ face $d=2,\dots,100$, adică $99$ de pași; ciclul până la $N-1$ ar fi făcut $10005$. Pentru $e=13=1101_2$: $4$ pătrate și $3$ înmulțiri cu $b$ (cele trei cifre $1$): $7$ înmulțiri în loc de $13$. Pentru $\mathrm{cmmdc}(1000,625)$: $(1000,625)\to(625,375)\to(375,250)\to(250,125)\to(125,0)$, deci $4$ pași și rezultatul $125$.
:::

:::atentie
Condiția $d\cdot d\le N$ nu se scrie $d\le\sqrt N$ cu `sqrt` în ciclu (calculat la fiecare pas, cu erori de rotunjire). La înmulțiri modulare, $r\cdot b$ poate depăși `int`: se folosesc `long long` și se reduce modulo după fiecare înmulțire.
:::

## 6. Fibonacci în trei feluri

:::formule
**Recursiv** $F(n)=F(n-1)+F(n-2)$: $2F(n+1)-1$ apeluri, creștere exponențială, aproximativ $1{,}62^n$ (deci $O(2^n)$ este o limită superioară); aceleași valori se recalculează de foarte multe ori. **Iterativ** cu două variabile (`a`, `b`): $n-1$ pași, $O(n)$, memorie $O(1)$. **Cu memorare** (fiecare valoare calculată o singură dată și păstrată într-un tablou): $2n-1$ apeluri, $O(n)$, memorie $O(n)$.
:::

::cod e5_fibonacci.cpp | Fibonacci recursiv, iterativ și cu memorare

:::exemplu Exemplu: n=30
Recursiv: $F(30)=832040$ cu $2\cdot F(31)-1=2\cdot1346269-1=2692537$ apeluri; iterativ: $29$ pași; cu memorare: $59$ apeluri.
:::

# Partea II — Extensii față de programă

## 7. Ciurul lui Eratostene și alte notații

:::formule
**Ciurul lui Eratostene**: pentru a marca toate numerele compuse $\le n$, pentru fiecare $i$ prim cu $i^2\le n$ se marchează multiplii $i^2,i^2+i,\dots$; complexitate $O(n\log\log n)$, față de $O(n\sqrt n)$ dacă se testează fiecare număr separat. Dincolo de $O$ (limită superioară) se folosesc $\Omega$ (limită inferioară) și $\Theta$ (ordin exact: $f=\Theta(g)$ dacă $f=O(g)$ și $g=O(f)$): de exemplu $\frac{n(n+1)}{2}=\Theta(n^2)$.
:::

::cod e6_ciur.cpp | Ciurul lui Eratostene

:::exemplu Exemplu
Pentru $n=100$: $25$ de numere prime ($2,3,5,7,11,\dots,97$). Pentru $n=10^6$: $78498$ de numere prime, cu $2122048$ de marcări (aproximativ $2{,}1\cdot n$).
:::

:::atentie
Notațiile $\Omega$ și $\Theta$, ciurul și memorarea depășesc programa de BAC; subiectele cer practic doar ordinul de complexitate al unui fragment (prin $O$).
:::

# Partea III — Probleme de tip BAC rezolvate

## 8. Grile

:::grila G1. Ciclu cu dublare
De câte ori se execută corpul ciclului pentru $n=1000$?

`for (int i=1;i<=n;i*=2) c++;`
( ) 9
(x) 10
( ) 11
( ) 1000
---
$i$ ia valorile $1,2,4,\dots,512$ (următoarea, $1024$, depășește $1000$): $10$ valori. Rezultat: $\lfloor\log_2 1000\rfloor+1=\mathbf{10}$.
:::

:::grila G2. Ciclu dependent
De câte ori se execută corpul pentru $n=20$?

`for (int i=1;i<=n;i++)`

`  for (int j=1;j<=i;j++) c++;`
( ) 400
( ) 190
(x) 210
( ) 420
---
$1+2+\dots+20=\frac{20\cdot21}{2}=\mathbf{210}$ (nu $20\cdot20$).
:::

:::grila G3. Liniar × logaritmic
De câte ori se execută corpul pentru $n=16$?

`for (int i=1;i<=n;i++)`

`  for (int j=1;j<=n;j*=2) c++;`
(x) 80
( ) 64
( ) 256
( ) 20
---
Ciclul interior face $5$ pași ($j=1,2,4,8,16$), exterior $16$: $16\cdot5=\mathbf{80}$. Ordinul este $O(n\log n)$.
:::

:::grila G4. Numărul de apeluri
Variabila globală `c` este $0$. Ce valoare are `c` după `g(10)`?

`void g(int n){`

`  c++;`

`  if (n==0) return;`

`  g(n-1); g(n-1);`

`}`
( ) 20
( ) 1023
( ) 2048
(x) 2047
---
$T(n)=2T(n-1)+1$, $T(0)=1$: $T(n)=2^{n+1}-1$, deci $2^{11}-1=\mathbf{2047}$.
:::

:::grila G5. Testarea primalității
Câți pași face ciclul (`c` este inițial $0$) pentru $n=10007$ (număr prim)?
( ) 100
(x) 99
( ) 10006
( ) 5003
---
\verb~for (int d=2;d*d<=n;d++){ c++; if (n$d=2,3,\dots,100$ ($100^2=10000\le10007$, $101^2=10201>10007$): $\mathbf{99}$ pași.
:::

:::grila G6. Euclid
Ce se afișează (`a` apoi numărul de pași; `c` este inițial $0$) pentru $a=1000$, $b=625$?

`while (b) { int t=a\verb`cout<<a<<" "<<c;~
( ) 25, 4
( ) 125, 5
(x) 125, 4
( ) 5, 4
---
$(1000,625)\to(625,375)\to(375,250)\to(250,125)\to(125,0)$: $4$ pași, $a=125$. Răspuns: `125 4`.
:::

:::grila G7. Putere rapidă
Câte înmulțiri se fac pentru $e=13$ în ciclul de mai jos?

`int k=0;`
(x) 7
( ) 13
( ) 4
( ) 6
---
\verb~while (e>0) { if (e$13=1101_2$ are $4$ cifre binare (patru execuții, patru pătrate) și $3$ cifre $1$ (trei înmulțiri suplimentare): $4+3=\mathbf{7}$.
:::

:::grila G8. Pas constant
De câte ori se execută corpul (`c` este inițial $0$) pentru $n=100$?

`for (int i=0;i<n;i+=3) c++;`
( ) 33
( ) 35
( ) 100
(x) 34
---
$i=0,3,6,\dots,99$: $\lceil100/3\rceil=\mathbf{34}$ valori. Ordinul este $O(n)$ (pasul $3$ este constant).
:::

:::grila G9. Ciclu până la radical
De câte ori se execută corpul pentru $n=100$?

`for (int i=1;i<=n;i++)`

`  for (int j=1;j*j<=i;j++) c++;`
( ) 100
( ) 500
(x) 625
( ) 1000
---
Pentru fiecare $i$ ciclul interior face $\lfloor\sqrt i\rfloor$ pași: suma $\sum_{i=1}^{100}\lfloor\sqrt i\rfloor=\mathbf{625}$: valoarea $k$ apare pentru $i\in[k^2,(k+1)^2-1]$, adică de $2k+1$ ori ($1\cdot3+2\cdot5+\dots+9\cdot19$), plus $10$ pentru $i=100$ (ordinul $O(n\sqrt n)$).
:::

:::grila G10. Pas dependent
De câte ori se execută corpul pentru $n=10$?

`for (int i=1;i<=n;i++)`

`  for (int j=i;j<=n;j+=i) c++;`
( ) 10
(x) 27
( ) 55
( ) 100
---
Pentru $i=1,\dots,10$: $10,5,3,2,2,1,1,1,1,1$, în total $\mathbf{27}$. Ordinul este $O(n\log n)$.
:::

:::grila G11. Căutare binară
Câte comparări face, în cel mai rău caz, căutarea binară într-un vector sortat de $1000$ de elemente?
(x) 10
( ) 11
( ) 1000
( ) 500
---
$\lfloor\log_2 1000\rfloor+1=9+1=\mathbf{10}$ (pentru că $2^{10}=1024>1000$).
:::

:::grila G12. Câte operații încap
Un calculator face $10^8$ operații simple pe secundă. Care este cel mai mare $n$ (ordin de mărime) pentru care un algoritm $O(n^2)$ se termină într-o secundă?
(x) $10^4$
( ) $10^6$
( ) $10^8$
( ) $10^2$
---
$n^2\le10^8\Rightarrow n\le\mathbf{10^4}$.
:::

:::grila G13. Complexitatea unei secvențe
Matricea $A$ are $n\times n$ elemente, iar `bubble_sort(A,i)` sortează linia $i$ prin metoda bulelor ($O(n^2)$). Care este complexitatea secvenței `for (i=0;i<n;i+=2) bubble_sort(A,i);`?
( ) $O(n^2)$
( ) $O(n/2)$
(x) $O(n^3)$
( ) $O(\log n)$
---
Se sortează $\frac n2$ linii, fiecare în $O(n^2)$: $\frac n2\cdot O(n^2)=O(n^3)$ (constanta $\frac12$ dispare). Pentru $n=10$: $5\cdot45=225$ comparări.
:::

:::grila G14. Numărul de apeluri liniare
Câte apeluri se fac la `rec(0)` (inclusiv primul)?

`int rec(int i){`

`  c++;`

`  if (i>=8) return c;`

`  return rec(i+1);`

`}`
( ) 8
(x) 9
( ) 16
( ) 7
---
Se apelează pentru $i=0,1,\dots,8$: $\mathbf{9}$ apeluri. Dacă limita $8$ devine un parametru $n$, complexitatea este $O(n)$.
:::

:::grila G15. Maximul unui vector sortat
Care este complexitatea determinării elementului maxim într-un vector sortat crescător cu $n$ elemente?
( ) $O(n)$
(x) $O(1)$
( ) $O(n\log n)$
( ) $O(\log n)$
---
Maximul este *ultimul* element: un singur acces, $\mathbf{O(1)}$.
:::

:::grila G16. Când merge căutarea binară
Se dau patru vectori: $(1,14,7,21,19,3)$, $(1,7,33,40,54)$, $(11,23,21,14,10)$ și $(12,24,9,2,22)$. În care dintre ei se poate folosi căutarea binară?
( ) 1, 14, 7, 21, 19, 3
(x) 1, 7, 33, 40, 54
( ) 11, 23, 21, 14, 10
( ) 12, 24, 9, 2, 22
---
Doar într-un vector *sortat* (crescător sau descrescător, cu comparația adaptată): al doilea, $(1,7,33,40,54)$, este în ordine crescătoare; ceilalți trei nu sunt sortați.
:::
## 9. Probleme cu programe

:::exemplu P1. Număr prim eficient
Să se verifice dacă $N\le10^9$ este prim.

*Idee:* divizori până la $\sqrt N$ (secțiunea 5); $O(\sqrt N)\approx3\cdot10^4$ pași, față de $10^9$ pentru ciclul până la $N$.
:::

:::exemplu P2. Puterea modulo
Să se calculeze $b^e\bmod m$ pentru $e\le10^{18}$ și $m\le10^9$.

*Idee:* ridicare la putere rapidă, $O(\log e)$, cu `long long` și reducere modulo după fiecare înmulțire (secțiunea 5).
:::

:::exemplu P3. Câte numere prime sunt până la n?
Pentru $n\le10^6$.

*Idee:* ciurul lui Eratostene (Partea II); alternativ test până la $\sqrt i$ pentru fiecare $i$, cu complexitate $O(n\sqrt n)$.
:::

:::exemplu P4. Alege algoritmul
Se dă un vector de $n\le10^5$ elemente și se cere să se afle dacă există două cu suma $S$.

*Idee:* dublu ciclu $O(n^2)=10^{10}$ este prea lent; se sortează ($O(n\log n)$) și se aplică doi indici ($O(n)$).
:::

:::retinut
Pentru a stabili complexitatea unui fragment: (1) identifică ciclurile și numărul de pași al fiecăruia în funcție de $n$; (2) înmulțește ciclurile imbricate, adună pe cele succesive; (3) apelurile de subprograme se înmulțesc cu numărul de apeluri; (4) păstrează termenul dominant și elimină constantele. Pentru limite mari, alege algoritmul care încape în $\approx10^8$ operații.
:::

## 10. Recapitulare: formule și greșeli frecvente

:::formule
- $O(1)<O(\log n)<O(\sqrt n)<O(n)<O(n\log n)<O(n^2)<O(n^3)<O(2^n)<O(n!)$; constante și termeni mici dispar; secvență $\rightarrow$ maxim, imbricare $\rightarrow$ produs.
- Cicluri: `i*=2` sau `x/=2`: $\lfloor\log_2 n\rfloor+1$; `j<=i`: $\frac{n(n+1)}{2}$; `i*i<=n`: $\lfloor\sqrt n\rfloor$; `j+=i`: $\approx n\ln n$.
- Recursivitate: $T(n)=T(n-1)+O(1)\to O(n)$; $2T(n-1)+O(1)\to O(2^n)$; $T(n/2)+O(1)\to O(\log n)$. Căutare binară: $\lfloor\log_2 n\rfloor+1$ pași. Primalitate: $O(\sqrt N)$. Euclid și putere rapidă: logaritmic.
- $\approx10^8$ operații pe secundă: $n^2$ până la $10^4$, $2^n$ până la $25$, $n!$ până la $10$.
:::

:::atentie
- Nu confunda numărul exact de pași ($\frac{n(n+1)}{2}$) cu ordinul ($O(n^2)$); la grile cu „de câte ori se execută”, calculează numărul exact.
- Ciclul cu pas constant (`i+=3`) este tot liniar; ciclul cu pas `i*=2` este logaritmic.
- Complexitatea se dă pentru cazul cel mai defavorabil.
- Pentru un număr $N$, numărul de cifre este $\log N$, nu $N$.
- Un ciclu care apelează o funcție se înmulțește cu complexitatea funcției.
:::

### Surse

Culegere de grile de BAC, capitolul „Algoritmică și analiza complexității” (folosit doar ca tipuri de itemi, reformulați și cu alte numere); programa de BAC pentru informatică (analiza complexității). Toate programele din fișă au fost compilate fără avertismente și comparate cu o soluție de referință; rezultatele grilelor au fost obținute rulând secvențele.
