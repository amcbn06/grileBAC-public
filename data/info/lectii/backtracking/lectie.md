---
title: Backtracking
subtitle: Fișă de pregătire BAC: metoda backtracking
summary: Schema generală, permutări (recursiv și iterativ), aranjamente, combinări, submulțimi, produs cartezian, generări cu condiții, numărul de soluții, regine. Cu 12 grile, 6 programe rezolvate și demonstrații interactive.
order: 6
---

### Cum este organizată fișa

- **Partea I — Backtracking** (în programă): schema generală, permutări (recursiv și iterativ), aranjamente, combinări, submulțimi, produs cartezian, generări cu condiții, numărul de soluții.
- **Partea II — Extensii față de programă**: problema reginelor.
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

- Soluțiile se reprezintă prin vectorul $x_1,\dots,x_n$ (în programe `x[1..n]`, iar `st` în varianta iterativă); programele citesc din `back.in`.
- Programele C++ citesc din fișiere (formatul e descris lângă fiecare program) și au fost verificate pe multe exemple, comparate cu o soluție de referință.

# Partea I — Backtracking

## 1. Ideea metodei

:::formule
**Backtracking** este metoda prin care se generează, într-o ordine bine stabilită, *toate* soluțiile unei probleme care se reprezintă ca vectori $x=(x_1,x_2,\dots,x_n)$, fiecare $x_k$ luând valori într-o mulțime dată. Soluția se construiește *element cu element*:
- pe nivelul $k$ se încearcă pe rând fiecare valoare posibilă pentru $x_k$;
- dacă $(x_1,\dots,x_k)$ respectă condițiile problemei (*condiții de continuare*), se trece la nivelul $k+1$;
- dacă s-au ales toate elementele și condițiile sunt îndeplinite, s-a găsit o **soluție** (se afișează);
- când valorile nivelului $k$ s-au terminat (sau nu mai convine niciuna), se **revine** la nivelul $k-1$ și se încearcă următoarea valoare.

Soluțiile apar în **ordine lexicografică** dacă valorile fiecărui nivel se încearcă în ordine crescătoare.
:::

::widget bttree

:::retinut
Soluțiile sunt *frunzele* arborelui de căutare, citite de la stânga la dreapta. Nodurile „tăiate” (aici $x_2=1$ după $x_1=1$) nu se mai dezvoltă: de aceea backtracking-ul face mai puține verificări decât producerea tuturor vectorilor posibili. Pe grile, ordinea soluțiilor este ordinea frunzelor.
:::

:::atentie
Backtracking nu este o metodă de *sortare* sau de *căutare într-un vector sortat*: căutarea binară nu generează soluții și nu revine la alegeri anterioare. Metoda se poate implementa atât recursiv, cât și iterativ, cu o stivă.
:::

## 2. Schema generală: permutări

:::formule
Schema recursivă (se apelează `back(1)`):

:::

:::pseudo
back(k):
  **pentru** v ← fiecare valoare posibilă **execută**
    x[k] ← v
    **dacă** valid(k) **atunci**
      **dacă** k = n **atunci** afișează x[1..n]
      **altfel** back(k+1)
:::

:::formule
**Permutările** mulțimii $\{1,\dots,n\}$: $x_k\in\{1,\dots,n\}$ și $x_k\ne x_i$ pentru $i<k$. Sunt $n!$.
:::

Programul citește $n$ din `back.in` și afișează toate permutările în ordine lexicografică, apoi numărul lor.

::cod b1_permutari.cpp | Permutări, recursiv

:::exemplu Exemplu: permutările lui 3
Pentru $n=3$ se afișează, în ordine: $1\,2\,3$, $1\,3\,2$, $2\,1\,3$, $2\,3\,1$, $3\,1\,2$, $3\,2\,1$ ($3!=6$). Pentru $n=4$ primele $6$ permutări încep cu $1$, următoarele $6$ cu $2$ și așa mai departe; deci a $7$-a este $2\,1\,3\,4$.
:::

**Varianta iterativă (cu stivă).** Aceeași generare fără recursivitate: vectorul `st` este „stiva”, `k` este nivelul curent, iar `st[k]=0` înseamnă că pe nivelul $k$ nu s-a încercat încă nicio valoare. Pe un nivel se trece la valoarea următoare (`st[k]++`); dacă s-au epuizat valorile, se revine la nivelul anterior (`k--`), iar la o valoare bună se avansează pe nivelul următor (`k++`).

::cod b6_iterativ.cpp | Permutări, varianta iterativă cu stivă

:::atentie
Condiția `valid` se verifică *după* ce se pune valoarea în $x_k$ și compară doar cu elementele deja alese ($i<k$). Elementele $x_{k+1},\dots$ conțin valori vechi și nu au voie să intervină. În varianta iterativă nu uita `st[k]=0` la fiecare coborâre pe un nivel nou.
:::

## 3. Aranjamente și combinări

:::formule
**Aranjamente** de $n$ luate câte $p$: vectori $x_1,\dots,x_p$ cu elemente distincte din $\{1,\dots,n\}$; numărul lor este $A_n^p=\dfrac{n!}{(n-p)!}$. **Combinări** de $n$ luate câte $p$: submulțimi cu $p$ elemente, generate ca vectori *strict crescători* ($x_k>x_{k-1}$); numărul lor este $C_n^p=\dfrac{n!}{p!\,(n-p)!}$. Diferența față de permutări: soluția se oprește la nivelul $p$ (nu $n$), iar la combinări se mai verifică ordinea. Se mai folosesc $A_n^p=C_n^p\cdot p!$ și $C_n^p=C_n^{n-p}$.
:::

Programul citește $n$ și $p$ și afișează întâi aranjamentele, apoi combinările, cu numărul lor.

::cod b2_aranjamente_combinari.cpp | Aranjamente și combinări

:::exemplu Exemplu: combinări de 5 luate câte 3
$C_5^3=10$. Se generează în ordine: $123,\,124,\,125,\,134,\,135,\,145,\,234,\,235,\,245,\,345$. Primele $6$ încep cu $1$ ($C_4^2=6$), următoarele $3$ cu $2$ ($C_3^2=3$), apoi $1$ cu $3$ ($C_2^2=1$). Pentru aranjamente: $A_5^3=5\cdot4\cdot3=60$.
:::

::widget kthcomb

:::atentie
La combinări condiția este $x_k>x_{k-1}$ (strict), nu doar $x_k\ne x_i$. Dacă ai $p>n$, nu există soluții. Nu confunda ordinea: $(1,2)$ și $(2,1)$ sunt două aranjamente diferite, dar aceeași combinare.
:::

## 4. Submulțimi și produs cartezian

:::formule
**Submulțimile** lui $\{1,\dots,n\}$: vectori $x\in\{0,1\}^n$, unde $x_k=1$ înseamnă că elementul $k$ aparține submulțimii; sunt $2^n$ (cu mulțimea vidă). **Produsul cartezian** $A_1\times\dots\times A_n$, cu $A_k=\{1,\dots,m_k\}$: vectori cu $x_k\in A_k$; sunt $m_1\cdot m_2\cdots m_n$. Nu există condiții de continuare: orice vector este soluție.
:::

Intrare `back.in`: $n$, apoi $m_1,\dots,m_n$ (mărimile mulțimilor din produs).

::cod b3_submultimi_produs.cpp | Submulțimi și produs cartezian

:::exemplu Exemplu: submulțimile lui {1,2,3} și un produs
Pentru $n=3$ se generează, în ordine: $\{\}$, $\{3\}$, $\{2\}$, $\{2,3\}$, $\{1\}$, $\{1,3\}$, $\{1,2\}$, $\{1,2,3\}$ (pe fiecare nivel se încearcă întâi $0$, apoi $1$). Pentru $A_1=\{1,2\}$, $A_2=\{1,2,3\}$: $2\cdot3=6$ perechi, în ordinea $11,12,13,21,22,23$.
:::

## 5. Generări cu condiții

:::formule
Problemele din subiecte cer de obicei vectori cu **condiții suplimentare**: suma elementelor, elementele de paritate alternantă, secvențe fără două valori de $1$ alăturate, litere distincte cu o restricție de vecinătate etc. Se schimbă doar două lucruri din schema generală:
- `valid(k)`: verifică *numai* ce se poate decide cu $x_1,\dots,x_k$ (de exemplu, suma parțială nu depășește $S$; $x_k$ are altă paritate decât $x_{k-1}$);
- `solutie(k)`: verifică ce se decide la sfârșit (de exemplu, suma finală este exact $S$).
:::

Programul citește $n$ și $S$ și afișează două familii de numere cu $n$ cifre din $\{0,\dots,5\}$, cu prima cifră nenulă: (1) cele cu suma cifrelor $S$, (2) cele în care cifrele alăturate au paritate diferită.

::cod b4_conditii.cpp | Generări cu condiții

:::exemplu Exemplu: numere cu 2 cifre și suma 7
Prima cifră $x_1\in\{2,\dots,5\}$ (prima nenulă și $\le5$, iar $x_2=7-x_1\le5$): se generează $25$, $34$, $43$, $52$. La al doilea punct, pentru $n=3$ numerele încep cu $101$, $103$, $105$, $121$, $\dots$ (cifrele $1,0,1$: paritate alternantă).
:::

:::retinut
**Cum răspunzi la „al $k$-lea element generat”:** (1) numără câte soluții are fiecare ramură de pe primul nivel; (2) sari peste ramurile întregi până ajungi în cea căutată; (3) repetă pe nivelul următor. Nu enumera toate soluțiile dacă sunt multe.
:::

:::atentie
O condiție de continuare prea slabă dă soluții greșite; una prea puternică (care folosește $x_{k+1}$ sau ce nu s-a ales încă) elimină soluții corecte. Verifică întotdeauna ce se întâmplă cu *primul* element (aici: să fie nenul) și cu *ultimul* nivel (aici: suma exactă).
:::

## 6. Câte soluții sunt? Formule utile

:::formule
| problemă | numărul de soluții | observație |
|---|---|---|
| permutări de $n$ | $n!$ | $x_k$ distincte |
| aranjamente $A_n^p$ | $n!/(n-p)!$ | $p$ niveluri, distincte |
| combinări $C_n^p$ | $n!/(p!\,(n-p)!)$ | strict crescător |
| submulțimi | $2^n$ | $x_k\in\{0,1\}$ |
| produs cartezian | $m_1m_2\cdots m_n$ | fără condiții |
| permutări cu repetiții | $\dfrac{n!}{n_1!\,n_2!\cdots}$ | elemente care se repetă |
| șiruri binare fără „11”, lungime $n$ | $F_{n+2}$ | număr Fibonacci (vezi nota) |

**Notă:** $F_1=F_2=1$, $F_{k+2}=F_{k+1}+F_k$. Pentru șirurile binare fără „11”, valorile pentru $n=0,1,2,3,\dots$ sunt $1,2,3,5,8,13,21,\dots$ (deci $21$ pentru $n=6$).
:::

:::exemplu Exemplu: cartonașe cu repetiții
Cu cartonașele $2,2,5,5,5,8$ se pot forma $\dfrac{6!}{2!\,3!}=60$ de numere diferite, de $6$ cifre. Primele $4$ în ordine crescătoare sunt $225558$, $225585$, $225855$, $228555$; al $10$-lea este $255528$.
:::

# Partea II — Extensii față de programă

## 7. Problema reginelor

:::formule
Pe o tablă $n\times n$ se așază $n$ regine astfel încât să nu se atace. Câte o regină pe fiecare linie: $x_k$ este coloana reginei de pe linia $k$. Condiția de continuare pentru regina $k$ față de regina $i<k$: *altă coloană* ($x_i\ne x_k$) și *altă diagonală* ($|x_k-x_i|\ne k-i$). Numărul de soluții: $n=4$: $2$; $n=5$: $10$; $n=6$: $4$; $n=8$: $92$.
:::

Intrare `back.in`: $n$. Se afișează numărul soluțiilor și prima soluție (coloanele reginelor de pe liniile $1,\dots,n$).

::cod b5_regine.cpp | Problema reginelor

::widget queens

:::exemplu Exemplu: n=4
Prima soluție este $x=(2,4,1,3)$: reginele sunt în pozițiile $(1,2)$, $(2,4)$, $(3,1)$, $(4,3)$. A doua este $(3,1,4,2)$ (simetrica ei). Pentru $n=3$ nu există nicio soluție.
:::

:::atentie
Problema reginelor, colorarea hărților sau a grafurilor și drumul calului depășesc programa; folosesc aceeași schemă generală de backtracking, cu alte valori posibile pe fiecare nivel și altă condiție `valid`.
:::

# Partea III — Probleme de tip BAC rezolvate

## 8. Grile

:::grila G1. A șaptea permutare
Se generează în ordine lexicografică permutările mulțimii $\{1,2,3,4\}$. Care este a $7$-a?
( ) 1432
( ) 2143
(x) 2134
( ) 2314
---
Sunt $4!=24$. Primele $3!=6$ încep cu $1$ (de la $1234$ la $1432$). A $7$-a este prima care începe cu $2$ și are restul minim: $\mathbf{2134}$.
:::

:::grila G2. Numărul de aranjamente
Câte șiruri de $3$ cifre distincte se pot forma cu cifrele din mulțimea $\{1,2,3,4,5\}$?
( ) 10
(x) 60
( ) 125
( ) 120
---
Sunt aranjamente: $A_5^3=5\cdot4\cdot3=\mathbf{60}$. ($125=5^3$ este numărul cu cifre care se pot repeta; $10=C_5^3$ ignoră ordinea.)
:::

:::grila G3. A opta combinare
Se generează în ordine lexicografică combinările de $6$ luate câte $3$. Care este a $8$-a?
(x) 145
( ) 136
( ) 146
( ) 156
---
Primele sunt $123,124,125,126$ (cele $4$ cu $12$), apoi $134,135,136$ (cele $3$ cu $13$), deci a $8$-a este prima cu $14$: $\mathbf{145}$.
:::

:::grila G4. Suma cifrelor
Se generează în ordine crescătoare numerele de $3$ cifre din $\{1,2,3,4\}$ cu suma cifrelor $8$ (cifrele se pot repeta). Câte sunt și care este al $5$-lea?
( ) 12, 233
(x) 12, 242
( ) 10, 242
( ) 15, 224
---
În ordine: $134,\,143,\,224,\,233,\,\mathbf{242},\,314,\,323,\,332,\,341,\,413,\,422,\,431$: sunt $\mathbf{12}$, iar al $5$-lea este $242$.
:::

:::grila G5. Secvențe binare
Se generează, în ordine crescătoare, secvențele de $6$ cifre binare în care nu apar două cifre de $1$ alăturate. Câte sunt și care este a $5$-a?
( ) 34, 000101
( ) 21, 000100
( ) 13, 000101
(x) 21, 000101
---
Primele: $000000,\,000001,\,000010,\,000100,\,\mathbf{000101},\,001000,\dots$ Numărul lor este $F_{8}=21$ ($1,2,3,5,8,13,21$ pentru lungimile $0,1,\dots,6$).
:::

:::grila G6. Permutări prin interschimbări
Ce se afișează la `p(0)`, cu `n=3`, `x[0..2]={1,2,3}`?

`void p(int k){`

`  if (k==n){ afis(x); return; }`

`  for (int i=k;i<n;i++){`

`    swap(x[k],x[i]); p(k+1); swap(x[k],x[i]);`

`  }`

`}`
( ) 123 132 213 231 312 321
(x) 123 132 213 231 321 312
( ) 123 213 132 231 312 321
( ) 123 132 312
---
Pe nivelul $0$ se aduce pe poziția $0$ pe rând $1$, $2$, $3$ (interschimbare, apel, revenire). Pentru $x_0=1$: $123$, $132$; pentru $x_0=2$ (după schimbarea $1\leftrightarrow2$ șirul este $2\,1\,3$): $213$, $231$; pentru $x_0=3$ (șirul $3\,2\,1$): $321$, $312$. Rezultat: `123 132 213 231 321 312`. Se obțin toate permutările, dar *nu* în ordine lexicografică.
:::

:::grila G7. Afirmații despre backtracking
Câte dintre afirmațiile următoare sunt adevărate? (I) Metoda poate genera toate soluțiile unei probleme. (II) Soluția se construiește element cu element, iar când un element nu mai are valori se revine la elementul anterior. (III) Metoda nu poate fi implementată fără recursivitate. (IV) Pentru permutările mulțimii $\{1,\dots,n\}$ se generează $n^n$ soluții.
( ) 0
( ) 1
(x) 2
( ) 4
---
I și II sunt adevărate. III este falsă (există varianta iterativă cu stivă). IV este falsă: sunt $n!$ soluții. Deci $\mathbf{2}$ afirmații.
:::

:::grila G8. Produs cartezian
Se generează, în ordine, produsul cartezian $\{1,2\}\times\{a,b,c\}\times\{x,y\}$. Care este al $7$-lea element?
( ) 2ay
(x) 2ax
( ) 1cy
( ) 2bx
---
Fiecare valoare a primei componente are $3\cdot2=6$ elemente; al $7$-lea este deci primul cu prima componentă $2$: $\mathbf{2ax}$.
:::

:::grila G9. Submulțimi cu suma pară
Câte submulțimi ale mulțimii $\{1,2,3,4\}$ (inclusiv mulțimea vidă) au suma elementelor pară?
( ) 6
( ) 7
(x) 8
( ) 10
---
Din cele $2^4=16$ submulțimi, jumătate au suma pară (pentru fiecare submulțime, adăugarea sau scoaterea lui $1$ schimbă paritatea): $\mathbf{8}$. Ele sunt $\{\}$, $\{2\}$, $\{4\}$, $\{1,3\}$, $\{2,4\}$, $\{1,2,3\}$, $\{1,3,4\}$, $\{1,2,3,4\}$.
:::

:::grila G10. Litere cu restricție
Se generează șiruri de $4$ litere distincte din $\{a,b,c,d,e\}$, care încep cu `a` și în care două litere alăturate în șir nu sunt alăturate în alfabet (nu apar `ab`, `ba`, `bc`, \dots). Câte șiruri există?
(x) 3
( ) 4
( ) 6
( ) 12
---
După `a` nu poate urma `b`; se obțin: `aceb`, `adbe`, `aebd`. Sunt $\mathbf{3}$. (Ex.: `acbe` nu e bun pentru că `cb` sunt alăturate în alfabet.)
:::

:::grila G11. Urmărirea unui program
Programul generează numere de $3$ cifre din $\{1,2,3\}$ și le afișează pe rând. Care este al $7$-lea număr afișat?

`void back(int k){`

`  for (int v=1;v<=3;v++){`

`    x[k]=v;`

`    if (k==1 || x[k]!=x[k-1]){`

`      if (k==3) afis(); else back(k+1);`

`    }`

`  }`

`}`
( ) 213
(x) 231
( ) 232
( ) 312
---
Condiția cere cifre alăturate diferite. Numerele sunt: $121,123,131,132,212,213,\mathbf{231},232,312,313,321,323$ (în total $3\cdot2\cdot2=12$). Al $7$-lea este $231$.
:::

:::grila G12. Cartonașe
Se formează toate numerele diferite de $6$ cifre cu cartonașele $2,2,5,5,5,8$, în ordine crescătoare. Primele patru sunt $225558$, $225585$, $225855$, $228555$. Care este al $10$-lea?
( ) 255582
( ) 252855
( ) 258255
(x) 255528
---
Următoarele sunt $252558,\,252585,\,252855,\,255258,\,255285$ (al $9$-lea) și apoi $\mathbf{255528}$ (al $10$-lea).
:::
## 9. Probleme cu programe

:::exemplu P1. Permutări și aranjamente
Se citesc $n$ și $p$; să se afișeze toate aranjamentele de $n$ luate câte $p$.

*Idee:* schema din secțiunea 2, cu soluția la nivelul $p$ și condiția $x_k\ne x_i$ pentru $i<k$; pentru combinări se adaugă $x_k>x_{k-1}$ (secțiunea 3).
:::

:::exemplu P2. Submulțimi cu o proprietate
Să se afișeze submulțimile lui $\{1,\dots,n\}$ cu suma elementelor $S$.

*Idee:* vectorul $x\in\{0,1\}^n$; suma se calculează la nivelul $n$ (în `solutie`); suma parțială (în care se adaugă $i$ când $x[i]=1$) nu trebuie să depășească $S$ (în `valid`), ca să se renunțe devreme (secțiunile 4 și 5).
:::

:::exemplu P3. Numere cu cifre cu condiții
Să se afișeze numerele cu $n$ cifre din $\{0,\dots,5\}$, prima cifră nenulă, în care cifrele alăturate au paritate diferită.

*Idee:* `valid(k)`: $k=1\Rightarrow x_1\ne0$; $k>1\Rightarrow x_k\%2\ne x_{k-1}\%2$ (secțiunea 5).
:::

:::exemplu P4. Numărul soluțiilor
Să se determine câte numere de $n$ cifre nenule au suma cifrelor $S$.

*Idee:* aceeași generare, dar în loc să afișezi, mărești un contor; pentru valori mari se folosesc formule (secțiunea 6) sau alte metode.
:::

:::retinut
Pentru orice problemă de generare: (1) ce reprezintă $x_k$ și ce valori ia? (2) când ne oprim (nivelul $n$ sau $p$)? (3) ce condiții de continuare se pot verifica deja la nivelul $k$? (4) ce se verifică doar la final? (5) în ce ordine apar soluțiile? Numără ramurile întregi, nu soluțiile una câte una.
:::

## 10. Recapitulare: formule și greșeli frecvente

:::formule
- $n!$ permutări; $A_n^p=\frac{n!}{(n-p)!}$; $C_n^p=\frac{n!}{p!(n-p)!}$; $2^n$ submulțimi; $m_1\cdots m_n$ produs cartezian.
- Schema: valori pe nivelul $k$ $\rightarrow$ `valid(k)` $\rightarrow$ ($k=n$: soluție, altfel `back(k+1)`); întoarcerea se face singură la sfârșitul ciclului.
- Ordinea lexicografică: valorile fiecărui nivel în ordine crescătoare.
- Combinări: $x_k>x_{k-1}$; permutări/aranjamente: $x_k\ne x_i$, $i<k$.
:::

:::atentie
- `valid` compară doar cu $x_1,\dots,x_{k-1}$, nu cu valori vechi.
- Nu confunda aranjamentele cu combinările (ordinea contează sau nu).
- Nu enumera toate soluțiile pentru „al $k$-lea”: numără ramurile.
- Soluțiile generate prin interschimbări nu sunt în ordine lexicografică.
- Backtracking nu este căutare binară și nu cere neapărat recursivitate.
:::

### Surse

Culegere de grile de BAC, capitolul „Backtracking și probleme de generare” (folosită doar ca tipuri de itemi, reformulați și cu alte numere); programa de BAC pentru informatică (metoda backtracking). Toate programele din fișă au fost compilate fără avertismente și comparate cu o soluție de referință (`itertools`) pe toate intrările mici; rezultatele grilelor au fost obținute rulând sau enumerând soluțiile.
