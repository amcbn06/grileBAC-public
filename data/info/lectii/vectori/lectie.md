---
title: Algoritmi pe vectori
subtitle: Fișă de pregătire BAC: șiruri unidimensionale (vectori)
summary: Prelucrări simple, căutare secvențială și binară, inserare și ștergere, sortări elementare, interclasare, doi indici, sume parțiale. Cu 14 grile, 7 programe rezolvate și demonstrații interactive.
order: 7
---

### Cum este organizată fișa

- **Partea I — Algoritmi elementari pe șiruri unidimensionale** (în programă): prelucrări simple, căutare, inserare și ștergere, sortări elementare, interclasare, doi indici.
- **Partea II — Extensii față de programă**: sume parțiale și secvența de sumă maximă.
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

- Vectorii se indexează de la $1$ ($v[1..n]$), cu excepția grilelor în care codul folosește `v[0..n-1]`; programele citesc din `vect.in`. $[a/b]$ înseamnă câtul întreg.
- Programele C++ citesc din fișiere (formatul e descris lângă fiecare program) și au fost verificate pe multe exemple, comparate cu o soluție de referință.

# Partea I — Algoritmi elementari pe vectori

## 1. Vectori: reprezentare și prelucrări simple

:::formule
Un **vector** (tablou unidimensional) `int v[N]` memorează $n\le N$ valori de același tip. În fișă elementele sunt $v[1],\dots,v[n]$ (declarăm `v[N+1]`); în C/C++ indicii încep de la $0$, iar un acces în afara tabloului nu este semnalat. Schema oricărei prelucrări: `for (i=1; i<=n; i++) ...`. Un vector transmis unui subprogram se modifică *în subprogram* (se transmite adresa lui).
- suma: $s\leftarrow s+v[i]$; număr de elemente cu o proprietate: contor;
- minim/maxim: se păstrează *poziția* lui: `if (v[i]<v[imin]) imin=i;` (prima apariție; cu `<=` se obține ultima);
- vector **sortat** crescător: $v[i]\le v[i+1]$ pentru orice $i<n$; **simetric**: $v[i]=v[n+1-i]$ pentru $i\le n/2$; **cu elemente distincte**: nu există $i<j$ cu $v[i]=v[j]$.
:::

Programul citește $n$, vectorul și o valoare $x$ și afișează suma, minimul (cu poziția), maximul, numărul de apariții ale lui $x$ și dacă vectorul este sortat, simetric, cu elemente distincte.

::cod v1_baza.cpp | Prelucrări simple pe vectori

:::atentie
Pentru *sortat* și *simetric* răspunsul este „DA” doar dacă *nicio* pereche nu încalcă regula: se inițializează `DA` și se trece pe `NU` la prima abatere (nu invers). La simetrie se parcurg doar $n/2$ perechi: dacă parcurgi toți $n$ indicii, compari fiecare pereche de două ori (rezultatul rămâne corect, dar numărul de comparări se dublează).
:::

## 2. Căutarea unui element

:::formule
**Căutarea secvențială**: se parcurge vectorul de la stânga la dreapta (prima apariție) sau de la dreapta (ultima); în cel mai rău caz $n$ comparări, deci $O(n)$. **Căutarea binară** (vector *sortat* crescător): se compară $x$ cu $v[m]$, $m=[(st+dr)/2]$, și se continuă în jumătatea potrivită; cel mult $\lfloor\log_2 n\rfloor+1$ comparări, deci $O(\log n)$. Pentru $n=1024$ sunt cel mult $11$ pași, față de $1024$ la căutarea secvențială.
:::

::cod v2_cautare.cpp | Căutare secvențială și binară

:::exemplu Exemplu: căutare binară în (2, 5, 7, 9, 12, 15, 20)
Pentru $x=15$: $m=4$, $v[4]=9<15\rightarrow st=5$; $m=6$, $v[6]=15$: găsit în $2$ pași. Pentru $x=6$: $m=4$, $9>6\rightarrow dr=3$; $m=2$, $5<6\rightarrow st=3$; $m=3$, $7>6\rightarrow dr=2$; $st>dr$: negăsit, după $3$ pași.
:::

:::atentie
Căutarea binară se aplică *numai* unui vector sortat. Dacă valoarea apare de mai multe ori, `v[m]==x` poate găsi oricare apariție, nu neapărat prima. Condiția ciclului este $st\le dr$ (nu $st<dr$).
:::

## 3. Inserare, ștergere, rotire, eliminarea duplicatelor

:::formule
**Ștergerea** elementului de pe poziția $p$: $v[i]\leftarrow v[i+1]$ pentru $i=p,\dots,n-1$ (în ordine crescătoare), apoi $n\leftarrow n-1$. **Inserarea** lui $y$ înaintea poziției $p$: $v[i+1]\leftarrow v[i]$ pentru $i=n,n-1,\dots,p$ (în ordine *descrescătoare*, ca să nu se piardă valori), $v[p]\leftarrow y$, $n\leftarrow n+1$. **Rotirea** la stânga cu $k$ poziții ($0\le k<n$): se inversează $v[1..k]$, apoi $v[k+1..n]$, apoi tot vectorul. Toate costă $O(n)$; eliminarea duplicatelor cu verificare în vectorul rezultat costă $O(n^2)$.
:::

::widget shift

::cod v3_editare.cpp | Inserare, ștergere, rotire, duplicate

:::atentie
**Ștergere într-un ciclu:** dacă ștergi $v[i]$ și faci $n\leftarrow n-1$, elementul de pe poziția $i$ este acum *altul*: nu avansa $i$ după o ștergere. Un `for` cu `i++` sare peste elemente: din $(2,4,5,6,7)$, ștergând numerele pare, se obține greșit $(4,5,7)$ în loc de $(5,7)$. Inserarea se face de la *sfârșit* spre $p$; de la $p$ spre sfârșit se copiază aceeași valoare peste tot.
:::

## 4. Sortări elementare

:::formule
**Selecția**: pentru $i=1,\dots,n-1$ se caută minimul din $v[i..n]$ și se aduce pe poziția $i$ (interschimbare); cel mult $n-1$ interschimbări și $\frac{n(n-1)}{2}$ comparări. **Interschimbarea vecinilor** (bubble sort): se parcurge vectorul și se schimbă $v[i]$ cu $v[i+1]$ când $v[i]>v[i+1]$; se repetă până nu mai are loc nicio schimbare. Numărul total de schimbări este egal cu numărul de **inversiuni**: perechile $(i,j)$ cu $i<j$ și $v[i]>v[j]$. **Sortarea prin numărare**: pentru valori naturale mici ($\le M$) se numără frecvențele `fr[v[i]]++`, apoi se scrie fiecare valoare de `fr` ori; timp $O(n+M)$. Selecția și bubble sort sunt $O(n^2)$.
:::

::cod v4_sortari.cpp | Selecție, bubble sort, sortare prin numărare

::widget sortdemo

:::exemplu Exemplu: selecție pe (5, 3, 8, 1, 9, 2)
Pasul 1: minimul este $1$ (poziția $4$), se schimbă cu $5$: $(1,3,8,5,9,2)$. Pasul 2: minimul din restul vectorului este $2$ (poziția $6$), se schimbă cu $3$: $(1,2,8,5,9,3)$. Pasul 3: $3$ cu $8$: $(1,2,3,5,9,8)$. Pasul 4: $5$ la locul lui. Pasul 5: $8$ cu $9$: $(1,2,3,5,8,9)$. Au fost $4$ schimbări.
:::

:::exemplu Exemplu: inversiuni
În $(4,3,2,1)$ toate cele $\frac{4\cdot3}{2}=6$ perechi sunt inversiuni, deci bubble sort face $6$ schimbări; în $(2,1,4,3)$ sunt $2$ inversiuni, deci $2$ schimbări. Un vector deja sortat are $0$ inversiuni, dar bubble sort face totuși o trecere de verificare.
:::

:::atentie
Nu confunda numărul de *comparări* (selecția: întotdeauna $\frac{n(n-1)}{2}$) cu numărul de *schimbări* (selecția: cel mult $n-1$; bubble: egal cu numărul de inversiuni). La grile care cer „starea vectorului după $k$ pași”, execută exact $k$ pași ai algoritmului dat, nu sorta tot.
:::

## 5. Interclasarea a doi vectori sortați; reuniune, intersecție

:::formule
**Interclasare**: din $a[1..n]$ și $b[1..m]$ sortați crescător se obține $c[1..n+m]$ sortat. Doi indici $i$, $j$: se copiază cel mai mic dintre $a[i]$ și $b[j]$ și se avansează indicele lui; când un vector s-a terminat, se copiază restul celuilalt. Timp $O(n+m)$ (față de $O((n+m)\log(n+m))$ la sortarea concatenării). Același parcurs cu doi indici dă **reuniunea** (la egalitate se copiază o dată și se avansează ambii) și **intersecția** (se copiază doar la egalitate). Numărul de comparări la interclasare este cel mult $n+m-1$.
:::

::widget merge

::cod v5_interclasare.cpp | Interclasare, reuniune, intersecție

:::atentie
Cele două cicluri finale (`while (i<=n)` și `while (j<=m)`) sunt necesare: se execută cel mult unul dintre ele. Reuniunea/intersecția presupun vectori *strict* crescători (mulțimi); cu duplicate, regula „la egalitate avansează ambii” nu mai este suficientă.
:::

## 6. Doi indici: perechi cu suma dată

:::formule
Într-un vector *sortat* strict crescător, perechile $(v[i],v[j])$ cu $i<j$ și $v[i]+v[j]=S$ se găsesc cu doi indici, $st=1$ și $dr=n$: dacă suma este mai mică decât $S$, $st$ crește; dacă este mai mare, $dr$ scade; la egalitate se înregistrează perechea și se mișcă ambii. Timp $O(n)$ (față de $O(n^2)$ cu două cicluri imbricate).
:::

::cod v6_perechi.cpp | Perechi cu suma dată, cu doi indici

:::exemplu Exemplu: S=10 în (1, 2, 4, 5, 6, 8, 9)
$1+9=10$ (pereche; $st=2,dr=6$), $2+8=10$ (pereche; $st=3,dr=5$), $4+6=10$ (pereche; $st=4,dr=4$): oprire. Sunt $3$ perechi: $(1,9),(2,8),(4,6)$.
:::

# Partea II — Extensii față de programă

## 7. Sume parțiale și secvența de sumă maximă

:::formule
**Sume parțiale** (prefix): $p[0]=0$, $p[i]=p[i-1]+v[i]$. Suma elementelor de pe pozițiile $l..r$ este $p[r]-p[l-1]$, în $O(1)$ după o pregătire în $O(n)$. **Secvența de sumă maximă** (elemente consecutive): se păstrează suma $cur$ a secvenței curente; dacă $cur<0$ se începe o secvență nouă din elementul curent, altfel se adaugă; $best=\max(best,cur)$. Timp $O(n)$ față de $O(n^3)$ sau $O(n^2)$ prin enumerarea tuturor secvențelor.
:::

::cod v7_secventa_prefix.cpp | Sume parțiale și secvență de sumă maximă

:::exemplu Exemplu: (2, -5, 3, 4, -1, 2, -6, 5)
$cur$: $2,\ -3\to$ restart $3,\ 7,\ 6,\ 8,\ 2,\ 7$ (la $-5$ suma $-3$ este negativă, deci se pornește din $3$); maximul este $8$ (secvența $3,4,-1,2$). Sumele parțiale: $0,2,-3,0,4,3,5,-1,4$.
:::

:::atentie
Aceste tehnici (sume parțiale, secvență de sumă maximă) depășesc programa de BAC; apar la olimpiadă. Dacă toate numerele sunt negative, răspunsul este cel mai mare element (nu $0$).
:::

# Partea III — Probleme de tip BAC rezolvate

## 8. Grile

:::grila G1. Câte creșteri
Vectorul este $v=(3,8,1,9,4,4,7)$ (indici de la $0$), $n=7$. Ce se afișează?

`int c=0;`

`for (int i=1;i<n;i++) if (v[i]>v[i-1]) c++;`

`cout<<c;`
( ) 2
(x) 3
( ) 4
( ) 6
---
Se numără perechile vecine în care valoarea crește (strict): $3\to8$, $1\to9$, $4\to7$. Egalitatea $4=4$ nu e creștere. Rezultat: $\mathbf{3}$.
:::

:::grila G2. Inversare greșită
Vectorul $(1,2,3,4,5)$ (indici de la $0$), $n=5$. Ce conține după secvență?

`for (int i=0;i<n;i++) {`

`  int t=v[i]; v[i]=v[n-1-i]; v[n-1-i]=t;`

`}`
( ) 5 4 3 2 1
( ) 5 2 3 4 1
(x) 1 2 3 4 5
( ) 1 4 3 2 5
---
Ciclul face $n$ interschimbări în loc de $n/2$: fiecare pereche este schimbată de două ori (la $i$ și la $n-1-i$), deci vectorul revine la forma inițială: $\mathbf{1\,2\,3\,4\,5}$.
:::

:::grila G3. Ștergere
Vectorul $(4,7,1,9)$ (indici de la $0$), $n=4$. Ce se afișează?

`int p=1;`

`for (int i=p;i<n-1;i++) v[i]=v[i+1];`

`n--;`

`for (int i=0;i<n;i++) cout<<v[i]<<" ";`
( ) 7 1 9
( ) 4 7 9
( ) 4 7 1
(x) 4 1 9
---
Se șterge elementul de pe poziția $1$ (valoarea $7$): $4\ 1\ 9$.
:::

:::grila G4. Schimbări la bubble sort
Se sortează $(4,3,2,1)$ prin interschimbarea elementelor vecine (se repetă trecerile până nu mai are loc nicio schimbare). Câte interschimbări se fac în total?
(x) 6
( ) 3
( ) 10
( ) 4
---
Numărul de schimbări este numărul de inversiuni: toate perechile, $\binom42=\mathbf{6}$. (Numărul trecerilor este $4$, nu $6$.)
:::

:::grila G5. Selecție, doi pași
Se aplică primii doi pași ai sortării prin selecție (minimul se aduce pe poziția curentă) vectorului $(5,3,8,1,9,2)$. Ce se obține?
( ) 1 2 3 5 8 9
( ) 1 3 5 8 9 2
( ) 1 3 8 5 9 2
(x) 1 2 8 5 9 3
---
Pasul 1: $1$ se schimbă cu $5$: $(1,3,8,5,9,2)$. Pasul 2: minimul din $(3,8,5,9,2)$ este $2$, se schimbă cu $3$: $(\mathbf{1,2},8,5,9,3)$. (Vectorul $(1,3,8,5,9,2)$ este starea după un singur pas.)
:::

:::grila G6. Comparări la interclasare
Se interclasează $a=(1,4,7)$ cu $b=(2,3,9)$ cu algoritmul din secțiunea 5 (se compară $a[i]$ cu $b[j]$ cât timp ambii vectori au elemente). Câte comparări se fac?
( ) 4
( ) 6
(x) 5
( ) 3
---
$1:2$, $4:2$, $4:3$, $4:9$, $7:9$. După a $5$-a comparare $a$ s-a terminat; $9$ se copiază fără comparare. Răspuns: $\mathbf{5}$.
:::

:::grila G7. Ștergere în ciclu
Vectorul $(2,4,5,6,7)$ (indici de la $0$), $n=5$. Ce se afișează?

`for (int i=0;i<n;i++)`

`  if (v[i]\verb`    for (int j=i;j<n-1;j++) v[j]=v[j+1];~

`    n--;`

`  }`

`for (int i=0;i<n;i++) cout<<v[i]<<" ";`
( ) 5 7
(x) 4 5 7
( ) 4 5 6 7
( ) 5
---
Se șterge $2$: $(4,5,6,7)$, $i$ crește la $1$ și *nu verifică* $4$ (acum pe poziția $0$). La $i=2$ este $6$, se șterge: $(4,5,7)$, $n=3$. Rezultat: $\mathbf{4\ 5\ 7}$ (greșit față de $5\ 7$, dar asta calculează secvența).
:::

:::grila G8. Rotire
Vectorul $(1,2,3,4,5,6)$, indici de la $0$; `inv(s,d)` inversează elementele de pe pozițiile $s..d$. Ce se obține după `inv(0,1); inv(2,5); inv(0,5);`?
( ) 2 1 6 5 4 3
( ) 6 5 4 3 2 1
(x) 3 4 5 6 1 2
( ) 5 6 1 2 3 4
---
$(1,2,3,4,5,6)\to(2,1,3,4,5,6)\to(2,1,6,5,4,3)\to(\mathbf{3,4,5,6,1,2})$: rotire la stânga cu $2$ poziții.
:::

:::grila G9. Frecvențe
Vectorul $(3,5,3,2,5,5,1)$, valori între $0$ și $9$, `fr[x]` numără aparițiile lui $x$ (inițial $0$). Câte valori $x$ au `fr[x]==1`?
(x) 2
( ) 3
( ) 4
( ) 7
---
$\mathrm{fr}[3]=2$, $\mathrm{fr}[5]=3$, $\mathrm{fr}[2]=1$, $\mathrm{fr}[1]=1$: $\mathbf{2}$ valori (cele care apar exact o dată: $2$ și $1$).
:::

:::grila G10. Căutare binară
Câte comparări (pași) face, în cel mai rău caz, căutarea binară într-un vector sortat cu $1024$ de elemente?
( ) 10
(x) 11
( ) 1024
( ) 512
---
Cel mult $\lfloor\log_2 1024\rfloor+1=10+1=\mathbf{11}$ pași.
:::

:::grila G11. Verificarea simetriei
Vectorul $(4,7,2,9,2,7,4,1,1)$, $n=9$ (indici de la $0$). Ce se afișează?

`int c=0;`

`for (int i=0;i<n/2;i++) {`

`  c++;`

`  if (v[i]!=v[n-1-i]) break;`

`}`

`cout<<c;`
(x) 1
( ) 4
( ) 9
( ) 5
---
La prima comparare $v[0]=4\ne v[8]=1$: ciclul se oprește cu $c=\mathbf{1}$. (Pentru un vector simetric ar fi fost $n/2=4$.)
:::

:::grila G12. Perechi cu doi indici
Pe vectorul sortat $(1,2,4,5,6,8,9)$ se caută, cu doi indici ($st=1,dr=n$), perechile de elemente cu suma $10$. Câte se găsesc?
( ) 2
(x) 3
( ) 4
( ) 7
---
$1+9$, $2+8$, $4+6$; apoi $st=dr$. Rezultat: $\mathbf{3}$.
:::

:::grila G13. Secvență de sumă maximă
Care este suma maximă a unei secvențe de elemente consecutive din $(2,-5,3,4,-1,2,-6,5)$?
( ) 7
( ) 5
( ) 10
(x) 8
---
Secvența $3,4,-1,2$ are suma $8$. Alte secvențe: $5$ (ultimul element), $2$ (primul), $3+4=7$. Maximul este $\mathbf{8}$.
:::

:::grila G14. Inversiuni
Câte inversiuni (perechi $i<j$ cu $v[i]>v[j]$) are vectorul $(6,1,5,2,4,3)$?
( ) 6
(x) 9
( ) 15
( ) 5
---
Pentru $6$: $5$ inversiuni (cu $1,5,2,4,3$); pentru $1$: $0$; pentru $5$: $3$ (cu $2,4,3$); pentru $2$: $0$; pentru $4$: $1$ (cu $3$). Total $5+0+3+0+1=\mathbf{9}$, deci bubble sort ar face $9$ schimbări.
:::
## 9. Probleme cu programe

:::exemplu P1. Elementele cu o proprietate
Se citește un vector; să se afișeze minimul, de câte ori apare și pozițiile lui.

*Idee:* parcurgere cu poziție pentru minim, apoi încă o parcurgere (sau un contor) (secțiunea 1).
:::

:::exemplu P2. Ștergerea elementelor pare
Să se elimine dintr-un vector toate elementele pare, *fără* vector auxiliar.

*Idee:* fie ștergere cu $i$ care nu avansează după ștergere (secțiunea 3), fie scriere într-un al doilea indice $m$: `if (v[i]%2) v[++m]=v[i];`.
:::

:::exemplu P3. Sortare și apoi interclasare
Se citesc doi vectori nesortați; să se afișeze elementele lor în ordine crescătoare.

*Idee:* sortezi fiecare (secțiunea 4), apoi interclasezi (secțiunea 5); alternativ, sortarea prin numărare dacă valorile sunt mici.
:::

:::exemplu P4. Perechi cu suma S
Într-un vector sortat strict crescător (elemente distincte) să se afișeze toate perechile cu suma $S$.

*Idee:* doi indici $st$, $dr$ (secțiunea 6); pentru un vector nesortat se sortează întâi.
:::

:::retinut
Pentru o problemă cu vectori: (1) ce reprezintă fiecare element și între ce limite sunt indicii? (2) vectorul este sortat sau poate fi sortat? (3) trebuie păstrate toate valorile (ștergeri/inserări) sau doar un rezultat (contor, sumă)? (4) care este complexitatea cerută: dacă $n$ este mare, ocolește ciclurile imbricate (doi indici, sume parțiale, frecvențe).
:::

## 10. Recapitulare: formule și greșeli frecvente

:::formule
- Ștergere la $p$: $v[i]\leftarrow v[i+1]$ crescător; inserare la $p$: $v[i+1]\leftarrow v[i]$ *descrescător*. Rotire cu $k$: trei inversări $(1,k),(k+1,n),(1,n)$.
- Selecție: $\frac{n(n-1)}{2}$ comparări, cel mult $n-1$ schimbări. Bubble: schimbări = inversiuni. Numărare: $O(n+M)$.
- Căutare binară: cel mult $\lfloor\log_2 n\rfloor+1$ pași, vector sortat. Interclasare: cel mult $n+m-1$ comparări.
- Doi indici: $O(n)$; sume parțiale: $p[r]-p[l-1]$.
:::

:::atentie
- Nu avansa indicele după o ștergere într-un ciclu; inserează de la sfârșit.
- Căutarea binară nu are sens pe vector nesortat.
- Inversarea cu $i<n$ în loc de $i<n/2$ readuce vectorul la forma inițială.
- Număr de comparări $\ne$ număr de schimbări.
- Indici: în fișă de la $1$, la grile cu `int v[]` de la $0$ — verifică de unde începe ciclul.
:::

### Surse

Culegere de grile de BAC, capitolul „Vectori și matrice” și „Algoritmică și analiza complexității” (folosite doar ca tipuri de itemi, reformulați); programa de BAC pentru informatică (tablouri unidimensionale, algoritmi elementari). Toate programele din fișă au fost compilate fără avertismente și comparate cu o soluție de referință pe mii de teste aleatoare; rezultatele grilelor au fost obținute rulând secvențele.
