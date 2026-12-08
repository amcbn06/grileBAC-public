---
title: Matrici
subtitle: Fișă de pregătire BAC: tablouri bidimensionale
summary: Reprezentare, diagonale și zone, generarea după o regulă, parcurgeri (diagonale, spirală), transformări, proprietăți, produs. Cu 14 grile, 7 programe rezolvate și demonstrații interactive.
order: 8
---

### Cum este organizată fișa

- **Partea I — Matrici** (în programă): reprezentare, diagonale și zone, generarea după o regulă, parcurgeri speciale (diagonale, spirală), transformări, proprietăți.
- **Partea II — Extensii față de programă**: produsul a două matrici.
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

- Matricea $a$ are $n$ linii și $m$ coloane; $a[i][j]$ este pe linia $i$, coloana $j$ (de la $1$, cu excepția grilelor marcate „indici de la $0$”); programele citesc din `mat.in`.
- Programele C++ citesc din fișiere (formatul e descris lângă fiecare program) și au fost verificate pe multe exemple, comparate cu o soluție de referință.

# Partea I — Matrici

## 1. Matrici: reprezentare și prelucrări simple

:::formule
O **matrice** (tablou bidimensional) `int a[N][M]` memorează $n\times m$ valori: $n$ **linii** și $m$ **coloane**. Elementul $a[i][j]$ se află pe linia $i$, coloana $j$. În fișă indicii sunt $1\le i\le n$, $1\le j\le m$ (se declară cu o linie și o coloană în plus); în C/C++ indicii încep de la $0$. Parcurgerea **pe linii**: `for (i) for (j)`; **pe coloane**: se inversează ciclurile. O matrice are $n\cdot m$ elemente; o **matrice pătratică** are $n=m$. Parcurgerea completă costă $O(n\cdot m)$.
:::

Programul citește $n$, $m$ și matricea și afișează suma fiecărei linii, suma fiecărei coloane, maximul (cu poziția primei apariții în parcurgerea pe linii), numărul elementelor pare și linia cu suma maximă.

::cod m1_baza.cpp | Prelucrări simple pe matrici

:::atentie
Ciclul *exterior* fixează linia, cel interior parcurge coloanele: pentru o sumă pe linii, `s=0` se pune *între* cele două cicluri (la fiecare linie nouă), nu înaintea lor. La o matrice dreptunghiulară (`n!=m`) nu amesteca limitele: liniile merg până la $n$, coloanele până la $m$.
:::

## 2. Diagonale și zone ale unei matrici pătratice

:::formule
Pentru o matrice pătratică $n\times n$:

| | |
|---|---|
| diagonala principală | $i=j$ ($n$ elemente) |
| diagonala secundară | $i+j=n+1$ ($n$ elemente) |
| deasupra / sub diagonala principală | $i<j$ / $i>j$ (câte $\frac{n(n-1)}{2}$ elemente) |
| deasupra / sub diagonala secundară | $i+j<n+1$ / $i+j>n+1$ (câte $\frac{n(n-1)}{2}$) |
| marginea (perimetrul) | $i\in\{1,n\}$ sau $j\in\{1,n\}$ ($4n-4$ elemente, $n\ge2$) |
| paralela cu principala | $j-i=d$ constant ($n-\lvert d\rvert$ elemente) |
| paralela cu secundara | $i+j=s$ constant |

Cele două diagonale împart matricea în **patru zone** (nord, sud, vest, est), fiecare definită prin două inegalități. Centrul (pentru $n$ impar) $i=j=\frac{n+1}{2}$ aparține ambelor diagonale.
:::

::widget zone

Programul citește o matrice pătratică și afișează sumele pe diagonale, pe zone (deasupra/sub fiecare diagonală), pe margine și pe cele patru zone.

::cod m2_zone.cpp | Diagonale, zone și margine

:::exemplu Exemplu: câte elemente are fiecare zonă
Pentru $n=5$: câte $10$ elemente deasupra și sub fiecare diagonală ($\frac{5\cdot4}{2}$); marginea are $4\cdot5-4=16$; cele patru zone (nord, sud, vest, est) au câte $4$ elemente (în total $4\cdot4+9=25$ cu cele $9$ de pe diagonale: $5+5-1$). Pentru $n=8$: deasupra principalei sunt $\frac{8\cdot7}{2}=28$ elemente.
:::

:::atentie
Dacă $n$ este impar, elementul central este pe *ambele* diagonale: la suma „principală + secundară” se scade o dată. „Deasupra diagonalei principale” *nu* include diagonala ($i<j$ strict). La zonele nord/sud/vest/est diagonalele nu aparțin niciunei zone.
:::

## 3. Generarea matricilor după o regulă

:::formule
Se găsește formula lui $a[i][j]$ din $i$, $j$, $n$, $m$: *pe linii* $a[i][j]=(i-1)m+j$; *șarpe* (liniile pare se parcurg de la dreapta la stânga): $a[i][j]=(i-1)m+j$ pentru $i$ impar, $im-j+1$ pentru $i$ par; *după distanța față de diagonală*: $|i-j|$; *Pascal*: $C[i][1]=1$, $C[i][j]=C[i-1][j-1]+C[i-1][j]$ (triunghiul lui Pascal, valorile $\binom{i-1}{j-1}$). Pentru reguli care depind de vecini, se completează în ordinea în care valorile necesare sunt deja calculate.
:::

::cod m3_generare.cpp | Generarea matricilor: șarpe, distanță, Pascal

:::exemplu Exemplu: matricea 3×4 „șarpe”
$\begin{pmatrix}1&2&3&4\\ 8&7&6&5\\ 9&10&11&12\end{pmatrix}$: pe linia $2$, $a[2][1]=2\cdot4-1+1=8$, $a[2][4]=2\cdot4-4+1=5$. Linia $6$ din matricea Pascal are suma elementelor $2^5=32$.
:::

:::atentie
La generare, verifică pe colțuri și pe prima/ultima linie ($i=1$, $i=n$), nu doar pe elementele din mijloc. Pentru Pascal, elementele de deasupra diagonalei ($j>i$) rămân $0$ (matricea se inițializează cu $0$).
:::

## 4. Parcurgeri speciale: diagonale și spirală

:::formule
**Paralele cu diagonala secundară**: elementele cu $i+j=s$, pentru $s=2,\dots,n+m$; pe fiecare, $i$ merge de la $\max(1,s-m)$ la $\min(n,s-1)$. **Paralele cu diagonala principală**: elementele cu $j-i=d$, pentru $d=-(n-1),\dots,m-1$. **Spirala** (în sensul acelor de ceasornic, din $(1,1)$): se păstrează marginile zonei rămase: `li` (linia de sus), `ls` (linia de jos), `ci` (coloana din stânga), `cs` (coloana din dreapta); la fiecare tur se parcurg latura de sus (spre dreapta), latura din dreapta (în jos), latura de jos (spre stânga) și latura din stânga (în sus), apoi marginile se restrâng cu câte $1$. Timp $O(n\cdot m)$.
:::

::widget spiral

::cod m4_parcurgeri.cpp | Parcurgeri pe diagonale și în spirală

:::exemplu Exemplu: diagonale secundare la o matrice 3×3
Pentru $s=2$: $a[1][1]$; $s=3$: $a[1][2],a[2][1]$; $s=4$: $a[1][3],a[2][2],a[3][1]$; $s=5$: $a[2][3],a[3][2]$; $s=6$: $a[3][3]$. Sunt $n+m-1=5$ diagonale. Spirala unei matrici $4\times4$ cu valorile $1..16$ pe linii: $1,2,3,4,8,12,16,15,14,13,9,5,6,7,11,10$; al $9$-lea element este $14$.
:::

:::atentie
La spirală, după ce latura de sus și cea din dreapta s-au parcurs, verificările `li<ls` și `ci<cs` evită parcurgerea de două ori a unui rând sau a unei coloane când zona rămasă are o singură linie sau o singură coloană. La grile pe matrice $n\times n$, numără pașii pe ture: tura $t$ ($t=1,2,\dots$) are $4(n-2t+1)$ elemente, atât timp cât latura $n-2t+2$ este cel puțin $2$; pentru $n$ impar, ultima tură este elementul central.
:::

## 5. Transformări: transpusa, rotire, oglindire, interschimbări

:::formule
Din $A$ ($n\times m$): **transpusa** $B$ ($m\times n$), $b[j][i]=a[i][j]$; **rotirea cu $90^\circ$ în sensul acelor de ceasornic** $B$ ($m\times n$), $b[j][n+1-i]=a[i][j]$; **oglindirea** pe orizontală (fiecare linie scrisă invers) $b[i][j]=a[i][m+1-j]$; **interschimbarea liniilor** $p$ și $q$: se schimbă $a[p][j]$ cu $a[q][j]$ pentru fiecare $j$. Pentru transpunere *pe loc* într-o matrice pătratică se schimbă $a[i][j]$ cu $a[j][i]$ numai pentru $i<j$.
:::

::widget transf

::cod m5_transformari.cpp | Transpusă, rotire, oglindire, interschimbări

:::exemplu Exemplu: rotire
Din $\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ ($2\times3$) se obține prin rotire $\begin{pmatrix}4&1\\5&2\\6&3\end{pmatrix}$ ($3\times2$): elementul $a[2][2]=5$ ajunge pe poziția $b[2][2+1-2]=b[2][1]$. Transpusa aceleiași matrici este $\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$.
:::

:::atentie
Dacă într-o matrice pătratică parcurgi *toate* perechile $(i,j)$ și faci `swap(a[i][j],a[j][i])`, fiecare pereche este schimbată de două ori și matricea rămâne neschimbată; trebuie $j<i$ sau $j>i$. Transpusa și rotirea unei matrici $n\times m$ au dimensiunile $m\times n$.
:::

## 6. Proprietăți ale matricilor pătratice

:::formule
O matrice este **simetrică** dacă $a[i][j]=a[j][i]$ pentru orice $i,j$ (destul $i<j$). Un **punct de șa** este un element minim pe linia lui și maxim pe coloana lui (varianta din program; există și varianta inversă). **Urma** matricei este suma elementelor diagonalei principale. O matrice cu liniile sortate crescător are $a[i][j]\le a[i][j+1]$. Verificările se fac cu o variabilă logică inițializată pe `true` și trecută pe `false` la prima abatere.
:::

::cod m6_proprietati.cpp | Simetrie, urmă, puncte de șa

:::atentie
Pentru punctele de șa compară elementul cu *toată* linia și cu *toată* coloana (cu $\le$/$\ge$, dacă enunțul permite valori egale; dacă spune „strict”, comparațiile devin stricte).
:::

# Partea II — Extensii față de programă

## 7. Produsul a două matrici

:::formule
Dacă $A$ are $n\times m$ și $B$ are $m\times p$, produsul $C=A\cdot B$ are dimensiunea $n\times p$ și $c[i][j]=\sum_{k=1}^{m}a[i][k]\cdot b[k][j]$ (linia $i$ din $A$ înmulțită cu coloana $j$ din $B$). Trei cicluri imbricate: $O(n\cdot m\cdot p)$. Produsul nu este comutativ.
:::

::cod m7_produs.cpp | Produsul a două matrici

:::exemplu Exemplu
$\begin{pmatrix}1&2\\3&4\end{pmatrix}\cdot\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}2&1\\4&3\end{pmatrix}$ (se inversează coloanele lui $A$); suma elementelor produsului este $10$.
:::

:::atentie
Produsul de matrici, ridicarea la putere și aplicațiile (șirul lui Fibonacci prin matrici) depășesc programa; tehnica de bază (trei cicluri) este însă utilă.
:::

# Partea III — Probleme de tip BAC rezolvate

## 8. Grile

:::grila G1. Suma de pe margine
Matricea $5\times5$ are $a[i][j]=5i+j+1$ (indici de la $0$), deci conține pe rând $1,2,\dots,25$. Ce se afișează?

`int s=0;`

`for (int i=0;i<n;i++)`

`  for (int j=0;j<n;j++)`

`    if (i==0 || j==0 || i==n-1 || j==n-1) s+=a[i][j];`

`cout<<s;`
( ) 104
( ) 160
( ) 312
(x) 208
---
Linia de sus: $1+\dots+5=15$; linia de jos: $21+\dots+25=115$; coloanele laterale (fără colțuri): $6+11+16=33$ și $10+15+20=45$. Total $15+115+33+45=\mathbf{208}$.
:::

:::grila G2. Elemente deasupra diagonalei
Câți indici $(i,j)$, $1\le i,j\le 8$, au $i<j$?
(x) 28
( ) 56
( ) 64
( ) 36
---
Sunt $\frac{8\cdot7}{2}=\mathbf{28}$ (jumătate din cele $56$ de elemente care nu sunt pe diagonală).
:::

:::grila G3. Diagonala secundară
Matricea $4\times4$ are $a[i][j]=i\cdot j+1$ (indici de la $0$). Ce se afișează?

`int s=0;`

`for (int i=0;i<n;i++) s+=a[i][n-1-i];`

`cout<<s;`
( ) 18
(x) 8
( ) 20
( ) 14
---
Elementele de pe diagonala secundară sunt $a[0][3]=1$, $a[1][2]=3$, $a[2][1]=3$, $a[3][0]=1$: suma $\mathbf{8}$. (Diagonala principală ar fi dat $18$.)
:::

:::grila G4. Copierea unui triunghi
Matricea $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$ (indici de la $0$). Care este suma tuturor elementelor după secvența de mai jos?

`for (int i=0;i<3;i++)`

`  for (int j=0;j<i;j++) a[i][j]=a[j][i];`
( ) 45
( ) 33
(x) 37
( ) 29
---
Elementele de sub diagonală se înlocuiesc cu cele simetrice: matricea devine $\begin{pmatrix}1&2&3\\2&5&6\\3&6&9\end{pmatrix}$, cu suma $\mathbf{37}$.
:::

:::grila G5. Transpunere greșită
Matricea $\begin{pmatrix}1&2\\3&4\end{pmatrix}$, indici de la $0$. Ce valoare are $a[0][1]$ după secvență?

`for (int i=0;i<2;i++)`

`  for (int j=0;j<2;j++) swap(a[i][j],a[j][i]);`
( ) 1
(x) 2
( ) 3
( ) 4
---
Perechea $(0,1)$ este schimbată la $(i,j)=(0,1)$ și apoi încă o dată la $(1,0)$: revine la loc. Deci $a[0][1]=\mathbf{2}$ (matricea nu s-a modificat).
:::

:::grila G6. Spirala
Matricea $4\times4$ conține pe linii $1,2,\dots,16$. În parcurgerea în spirală (în sensul acelor de ceasornic, din colțul stânga-sus), care este al $9$-lea element?
( ) 13
( ) 15
(x) 14
( ) 9
---
Ordinea este $1,2,3,4,8,12,16,15,14,13,\dots$ Al $9$-lea este $\mathbf{14}$.
:::

:::grila G7. Numărarea cu o regulă
Câte perechi $(i,j)$ cu $0\le i,j\le4$ au $(i+j)\Pentru $i=0$: $j\in\{0,3\}$ (2); $i=1$: $j=2$ (1); $i=2$: $j\in\{1,4\}$ (2); $i=3$: $j\in\{0,3\}$ (2); $i=4$: $j=2$ (1). Total $\mathbf{8}$.
( ) 5
( ) 7
(x) 8
( ) 9
---
Câte perechi $(i,j)$ cu $0\le i,j\le4$ au $(i+j)\Pentru $i=0$: $j\in\{0,3\}$ (2); $i=1$: $j=2$ (1); $i=2$: $j\in\{1,4\}$ (2); $i=3$: $j\in\{0,3\}$ (2); $i=4$: $j=2$ (1). Total $\mathbf{8}$.
:::

:::grila G8. Matrice generată
Matricea $4\times4$ are $a[i][j]=\min(i,j)+1$ (indici de la $0$). Care este suma elementelor?
( ) 16
(x) 30
( ) 20
( ) 24
---
Linia $0$: $1,1,1,1$ ($4$); linia $1$: $1,2,2,2$ ($7$); linia $2$: $1,2,3,3$ ($9$); linia $3$: $1,2,3,4$ ($10$). Suma: $4+7+9+10=\mathbf{30}$.
:::

:::grila G9. Paralela cu diagonala
Câte elemente ale unei matrici $6\times6$ (indici de la $1$) au $j-i=1$?
( ) 6
(x) 5
( ) 10
( ) 36
---
Sunt $n-|d|=6-1=\mathbf{5}$ elemente: $(1,2),(2,3),(3,4),(4,5),(5,6)$.
:::

:::grila G10. Triunghiul lui Pascal
Matricea are $a[i][1]=1$ și $a[i][j]=a[i-1][j-1]+a[i-1][j]$ pentru $2\le j\le i$ (restul $0$), indici de la $1$. Care este suma elementelor liniei $6$?
( ) 16
( ) 64
(x) 32
( ) 31
---
Linia $6$ este $1,5,10,10,5,1$: suma $\mathbf{32}=2^5$.
:::

:::grila G11. Rotire
Din $A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ ($n=2,m=3$, indici de la $1$) se obține $B$ cu $b[j][n+1-i]=a[i][j]$. Ce valoare are $b[2][1]$?
( ) 2
(x) 5
( ) 4
( ) 6
---
Se caută $(i,j)$ cu $j=2$ și $n+1-i=1$, deci $i=2$: $b[2][1]=a[2][2]=\mathbf{5}$.
:::

:::grila G12. Puncte de șa
În matricea $\begin{pmatrix}1&5&3\\4&2&6\\7&8&9\end{pmatrix}$, câte elemente sunt minime pe linia lor și maxime pe coloana lor?
( ) 0
(x) 1
( ) 2
( ) 3
---
Minimele liniilor: $1$ (coloana $1$ are maximul $7$), $2$ (coloana $2$ are maximul $8$), $7$ (coloana $1$ are maximul $7$). Doar $7$ îndeplinește ambele condiții: $\mathbf{1}$.
:::

:::grila G13. Produs
Care este suma elementelor produsului $A\cdot B$, unde $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ și $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$?
( ) 8
( ) 12
( ) 14
(x) 10
---
$A\cdot B=\begin{pmatrix}2&1\\4&3\end{pmatrix}$; suma $2+1+4+3=\mathbf{10}$.
:::

:::grila G14. Sub diagonala secundară
Câte elemente ale unei matrici $10\times10$ (indici de la $1$) au $i+j>11$?
( ) 55
(x) 45
( ) 100
( ) 90
---
Sunt $\frac{n(n-1)}{2}=\frac{10\cdot9}{2}=\mathbf{45}$.
:::
## 9. Probleme cu programe

:::exemplu P1. Linia și coloana cu suma maximă
Se citește o matrice; să se afișeze indicele liniei și al coloanei cu suma maximă.

*Idee:* sume pe linii și pe coloane cu poziția maximului (secțiunea 1); atenție la $s=0$ la fiecare linie/coloană nouă.
:::

:::exemplu P2. Sume pe zone
Se citește o matrice pătratică; să se afișeze sumele elementelor din zonele nord, sud, vest, est.

*Idee:* condițiile $i<j$, $i+j<n+1$ etc. (secțiunea 2).
:::

:::exemplu P3. Matrice generată
Să se genereze matricea $n\times n$ cu $a[i][j]=|i-j|$ sau în șarpe.

*Idee:* formula lui $a[i][j]$ din secțiunea 3; verifică colțurile.
:::

:::exemplu P4. Spirală
Să se afișeze elementele unei matrici în spirală.

*Idee:* patru laturi pe tur, cu marginile `li`, `ls`, `ci`, `cs` (secțiunea 4); pentru generare, aceeași schemă dar se scriu valori $1,2,3,\dots$.
:::

:::retinut
Pentru o problemă cu matrici: (1) scrie condiția zonei în $i$ și $j$ (diagonale: $i=j$, $i+j=n+1$); (2) decide ordinea ciclurilor (linii/coloane) și unde se inițializează sumele; (3) la generare, găsește formula din $i$ și $j$ și verifică pe colțuri; (4) la dimensiuni $n\times m$ nu schimba între ele limitele $n$ și $m$.
:::

## 10. Recapitulare: formule și greșeli frecvente

:::formule
- Diagonala principală $i=j$; secundară $i+j=n+1$; deasupra principalei $i<j$; sub principala $i>j$; marginea $i\in\{1,n\}$ sau $j\in\{1,n\}$.
- Elemente: $n^2$ în total; câte $\frac{n(n-1)}{2}$ deasupra/sub fiecare diagonală; $4n-4$ pe margine ($n\ge2$); $n-|d|$ pe paralela $j-i=d$.
- Transpusa $b[j][i]=a[i][j]$; rotire $90^\circ$ $b[j][n+1-i]=a[i][j]$; transpunere pe loc doar pentru $i<j$.
- Spirală: patru laturi pe tur, marginile se restrâng cu $1$. Produs: $c[i][j]=\sum a[i][k]b[k][j]$.
:::

:::atentie
- Suma pe linie: `s=0` *în* ciclul exterior, înaintea celui interior.
- Centrul unei matrici de ordin impar aparține ambelor diagonale.
- `swap(a[i][j],a[j][i])` pentru toate perechile readuce matricea la forma inițială.
- Transpusa/rotirea unei matrici $n\times m$ este $m\times n$.
- Indici: în fișă de la $1$; la grile cu `int a[][]` de la $0$ — verifică limitele ciclurilor.
:::

### Surse

Culegere de grile de BAC, capitolul „Vectori și matrice” (folosit doar ca tipuri de itemi, reformulați și cu alte numere); programa de BAC pentru informatică (tablouri bidimensionale). Toate programele din fișă au fost compilate fără avertismente și comparate cu o soluție de referință pe mii de teste aleatoare; rezultatele grilelor au fost obținute rulând secvențele.
