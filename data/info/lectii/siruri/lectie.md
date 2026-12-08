---
title: Șiruri de caractere
subtitle: Fișă de pregătire BAC: șiruri de caractere (<cstring>)
summary: Reprezentare și ASCII, funcțiile din cstring, ștergere și inserare, cuvinte, palindrom și anagrame, căutare, cifre și Cezar, comprimare. Cu 14 grile, 7 programe rezolvate și demonstrații interactive.
order: 4
---

### Cum este organizată fișa

- **Partea I — Șiruri de caractere** (în programă): reprezentare, caractere și ASCII, funcțiile din `<cstring>`, ștergere și inserare, cuvinte, palindrom și anagrame, căutare, cifre și cifrul lui Cezar, comprimare.
- **Partea II — Extensii față de programă**: corespondența cu tipul `string` din C++.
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

- Pozițiile în șir se numerotează de la $0$; lungimea este `strlen(s)`. Șirurile sunt de tip `char[]`, iar programele citesc din `siruri.in`.
- Programele C++ citesc din fișiere (formatul e descris lângă fiecare program) și au fost verificate pe multe exemple, comparate cu o soluție de referință.

# Partea I — Șiruri de caractere

## 1. Reprezentarea șirurilor de caractere

:::formule
Un **șir de caractere** se memorează într-un tablou `char s[N]`. Textul propriu-zis începe pe poziția $0$ și se termină cu caracterul special `'\0'` (codul $0$), numit **terminator**. Un șir de lungime $n$ ocupă $n+1$ octeți, deci $N\ge n+1$.
:::

::widget strcells

:::retinut
Pentru `char s[11]` putem memora cel mult $10$ caractere utile. Caracterele $s[0],\dots,s[n-1]$ sunt textul, iar $s[n]=$ `'\0'`. Parcurgerea unui șir se face cu `n=strlen(s); for (i=0; i<n; i++)` sau cu `while (s[i]!='\0')`.
:::

**Citire și afișare.** `cin >> s` citește un *cuvânt* (se oprește la spațiu sau la sfârșit de linie). `cin.getline(s, N)` citește toată linia, cu spații, și pune terminatorul. Afișarea se face cu `cout << s`. Programul următor (intrare `siruri.in`: o linie de text) folosește `getline` și numără litere mari/mici, cifre, vocale și cuvinte; un cuvânt începe la fiecare caracter diferit de spațiu aflat la început sau după un spațiu.

::cod c1_baza.cpp | Citire cu getline, numărarea literelor, cifrelor, vocalelor și cuvintelor

:::atentie
`strlen(s)` parcurge tot șirul, deci costă $O(n)$. Într-o condiție de ciclu (`i<strlen(s)`) este reevaluat la fiecare pas, iar dacă ciclul modifică *lungimea* șirului (ștergeri) valoarea se schimbă. Un șir de $n$ caractere citit într-un tablou prea mic (`char s[n]`) nu are loc pentru terminator: rezervă mereu $n+1$.
:::

## 2. Caractere și coduri ASCII

:::formule
Un caracter este un număr întreg mic (codul ASCII). Literele mari, literele mici și cifrele formează fiecare câte un *bloc consecutiv*:

| | cifre `'0'..'9'` | litere mari `'A'..'Z'` | litere mici `'a'..'z'` |
|---|---|---|---|
| primul cod | $48$ | $65$ | $97$ |
| ultimul cod | $57$ | $90$ | $122$ |

Din această structură rezultă formulele:
- valoarea cifrei `c`: `c-'0'`; cifra cu valoarea $v$: `'0'+v`;
- poziția literei mici `c` în alfabet (de la $0$): `c-'a'`; litera mică cu poziția $p$: `'a'+p`;
- literă mică $\to$ mare: `c-'a'+'A'` (sau `c-32`); `toupper(c)`, `tolower(c)`;
- testele `isdigit(c)`, `isalpha(c)`, `isupper(c)`, `islower(c)` (din `<cctype>`).
:::

:::exemplu Exemplu: ce înseamnă un caracter în expresii
Fie `char c='n';`. Atunci `(int)c` este $110$ (deoarece `'a'` are codul $97$ și `'n'` este litera de poziția $13$), `(char)(c+1)` este `'o'`, iar `'z'-'a'+1` este $26$ (numărul de litere ale alfabetului englez). Cifra `'7'` are codul $55$, iar `'7'-'0'` este $7$.
:::

:::atentie
Majusculele au coduri *mai mici* decât minusculele, deci la comparare `"Zebra"` < `"abac"`. Dacă un enunț cere ordinea din dicționar, trebuie transformate mai întâi toate literele în aceeași formă. Diacriticele nu apar la BAC în șiruri.
:::

## 3. Funcțiile din `<cstring>`

:::formule
| | |
|---|---|
| `strlen(s)` | lungimea șirului (fără terminator) |
| `strcpy(d,s)` | copiază `s` în `d`, *inclusiv* terminatorul |
| `strncpy(d,s,k)` | copiază cel mult `k` caractere; *nu* pune singură terminatorul dacă `strlen(s)`$\ge k$ |
| `strcat(d,s)` | lipește `s` la sfârșitul lui `d` |
| `strcmp(a,b)` | $<0$ dacă `a` precede `b` în ordine ASCII, $0$ dacă sunt egale, $>0$ altfel |
| `strchr(s,c)` | pointer la *prima* apariție a caracterului `c`, sau `NULL` |
| `strrchr(s,c)` | pointer la *ultima* apariție a lui `c`, sau `NULL` |
| `strstr(s,t)` | pointer la prima apariție a subșirului `t` în `s`, sau `NULL` |
| `strtok(s,sep)` | primul cuvânt al lui `s`, delimitat de caracterele din `sep`; apelul `strtok(NULL,sep)` dă următorul cuvânt, apoi `NULL` la sfârșit |
:::

:::retinut
**Pointerii ca poziții.** Dacă `p=strchr(s,c)` sau `p=strstr(s,t)` nu este `NULL`, atunci `p-s` este *poziția* (de la $0$) a primei apariții în `s`. Cu `strstr(s+1,t)` se caută mai departe, deci apariții suprapuse se găsesc căutând din poziția precedentă $+1$. Expresia `s+i` este „șirul care începe de la caracterul $i$”.
:::

:::exemplu Exemplu: strchr, strrchr, strstr
Pentru `s="informatica"` (litere pe pozițiile $0..10$): `strchr(s,'m')` indică de la $m$, deci se afișează `matica`, iar `strchr(s,'m')-s` este $5$; `strrchr(s,'i')-s` este $8$. Pentru `s="abababa"`, `strstr(s+1,"aba")-s` este $2$, iar `strstr(s,"abc")` este `NULL`.
:::

:::atentie
- `strcpy` și `strcat` *nu verifică* dimensiunea destinației: trebuie să încapă tot rezultatul (cu terminator).
- `strncpy(s,"xyz",2)` copiază doar `xy`; restul lui `s` rămâne neschimbat: din `"calculator"` se obține `"xylculator"`.
- `strcmp` nu garantează $-1$ sau $1$, ci doar semnul; scrie `strcmp(a,b)<0`, nu `==-1`.
- Șirurile nu se compară cu `==` și nu se atribuie cu `=`: se folosesc `strcmp` și `strcpy`.
- `strtok` *modifică* șirul (pune terminatori în locul separatorilor): lucrează pe o copie dacă mai ai nevoie de original.
:::

## 4. Ștergerea și inserarea de caractere

:::formule
**Ștergerea** caracterului de pe poziția $p$: toate caracterele de după el (inclusiv terminatorul) se mută o poziție la stânga, adică `strcpy(s+p, s+p+1)` (forma uzuală din BAC; programul de mai jos copiază prin șirul auxiliar `aux`, pentru că sursa și destinația se suprapun). **Inserarea** lui `c` înaintea poziției $p$: caracterele de la $p$ încolo (cu terminator) se mută o poziție la dreapta, apoi `s[p]=c`. Ambele operații costă $O(n)$.
:::

::widget stredit

Programul citește un cuvânt din litere mici și afișează (1) cuvântul fără vocale și (2) cuvântul în care după fiecare vocală se inserează litera mare corespunzătoare (`bacalaureat` $\to$ `baAcaAlaAuUreEaAt`). Subprogramele `sterge` și `insereaza` lucrează pe șirul primit ca parametru.

::cod c2_editare.cpp | Ștergerea vocalelor și inserarea majusculei după vocale

:::atentie
**Ștergere într-un ciclu:** după ce ștergi caracterul de pe poziția $i$, pe poziția $i$ ajunge *alt* caracter, care trebuie verificat la rândul lui: indicele $i$ crește *doar* dacă nu s-a șters nimic (de aceea ciclul este `while` cu `else i++`). **Inserare într-un ciclu:** după inserare, sari peste caracterul inserat (aici $i \leftarrow i+2$), altfel ciclul se oprește greu sau nu se oprește. Copierea peste ea însăși (`strcpy(s+p,s+p+1)`) are, formal, comportament nedefinit în standard, deși funcționează pe compilatoarele uzuale și apare în subiecte; în programele proprii e mai sigur să copiezi întâi într-un șir auxiliar.
:::

:::exemplu Exemplu: ștergerea vocalelor din abracadabra
Se șterge `a` de pe poziția $0$ $\to$ `bracadabra`; poziția $0$ este acum `b`, rămâne; `r` rămâne; `a` de pe poziția $2$ se șterge $\to$ `brcadabra`, și tot așa. La final rămâne `brcdbr`, de lungime $6$ (cele $5$ de `a` au dispărut din $11$ caractere).
:::

## 5. Cuvinte într-un text

:::formule
Într-un text, **cuvintele** sunt secvențele maximale de caractere diferite de separatori (aici spațiul). Pot exista mai multe spații consecutive și spații la capete. Două metode:
- **manual:** un cuvânt începe la $i$ dacă $s[i]\ne$ `' '` și ($i=0$ sau $s[i-1]=$ `' '`); se termină înaintea următorului spațiu;
- **cu `strtok`:** `p=strtok(s," ")` apoi `p=strtok(NULL," ")` cât timp `p!=NULL`.
:::

::widget words

Programul citește o linie și afișează: numărul de cuvinte, primul cel mai lung cuvânt, cuvintele cu prima literă mare și cuvintele în ordine inversă (afișate după transformare). Cuvintele sunt păstrate într-un tablou de șiruri `w[i]`, iar `strtok` lucrează pe o copie.

::cod c3_cuvinte.cpp | Numărarea cuvintelor, cel mai lung cuvânt, majuscule, ordine inversă

:::exemplu Exemplu: text cu spații multiple
Pentru `"␣␣mare␣␣␣frig␣rosu␣"` (cu `␣` pentru spațiu) programul găsește $3$ cuvinte (`mare`, `frig`, `rosu`); `strtok` ignoră spațiile multiple. Numărul de spații este $2+3+1+1=7$, deci nu se poate deduce numărul de cuvinte din numărul de spații.
:::

:::atentie
Numărarea cuvintelor ca „număr de spații $+1$” este corectă doar dacă între cuvinte este exact un spațiu și nu există spații la capete. La BAC enunțul precizează adesea „unul sau mai multe spații”.
:::

## 6. Palindrom, oglindit, anagrame

:::formule
Un șir $s$ de lungime $n$ este **palindrom** dacă $s[i]=s[n-1-i]$ pentru orice $i<n/2$. **Oglinditul** lui $s$ este șirul $r$ cu $r[i]=s[n-1-i]$ (nu uita `r[n]='\0'`). Două cuvinte sunt **anagrame** dacă au aceleași litere, de același număr de ori; echivalent, cuvintele *sortate* sunt egale.
:::

Programul citește două cuvinte și afișează dacă fiecare este palindrom, oglinditul primului și dacă sunt anagrame. Funcțiile primesc parametri `char[]`; pentru anagrame se sortează copii ale cuvintelor.

::cod c4_palindrom_anagrame.cpp | Palindrom, oglindit, anagrame

:::retinut
Numărul de comparări pentru palindrom este $n/2$ (împărțire întreagă); pentru $n$ impar caracterul din mijloc nu se compară. Cuvântul `"ana"` este palindrom, iar `"abba"` la fel. `"mare"` și `"ream"` sunt anagrame, `"mare"` și `"marea"` nu sunt (lungimi diferite).
:::

## 7. Căutare de subșiruri și ordine lexicografică

:::formule
**Ordinea lexicografică** (ca în dicționar, dar cu codurile ASCII): $a<b$ dacă la prima poziție unde diferă, caracterul din $a$ are cod mai mic, sau dacă $a$ este prefix propriu al lui $b$. Exemplu: `"mar"` < `"mare"` < `"marea"` < `"mere"`. Numărul de apariții ale lui $t$ în $s$ se numără cu `strstr`, căutând de fiecare dată din poziția precedentă $+1$ (aparițiile se pot suprapune: `"aba"` apare de $2$ ori în `"ababa"`).
:::

Programul citește un text și un subșir și afișează pozițiile și numărul aparițiilor, apoi primul și ultimul cuvânt din ordinea lexicografică.

::cod c5_cautare.cpp | Apariții ale unui subșir, primul și ultimul cuvânt în ordine lexicografică

## 8. Cifre, numere și transformări de caractere

:::formule
**Numărul din text:** pentru o secvență maximală de cifre se parcurge de la stânga la dreapta cu $nr \leftarrow nr\cdot 10+(s[i]-$ `'0'`$)$; când apare un caracter care nu e cifră, numărul se încheie ($nr\leftarrow 0$). **Cifrul lui Cezar** cu deplasarea $k$ pe litere mici: $s[i]\leftarrow (s[i]-$ `'a'` $+k)\%26+$ `'a'`, cu $k\ge 0$ (restul la $26$ face ca după `z` să urmeze `a`). **Comprimarea** `aaabbc` $\to$ `a3b2c1`: se parcurg grupurile de litere egale și se scrie litera urmată de lungimea grupului. **Frecvențe:** `fr[s[i]-'a']++` numără literele.
:::

:::exemplu Exemplu: suma numerelor din text
Pentru `"a12b3c456"`: numerele sunt $12$, $3$, $456$, suma lor este $471$, iar suma cifrelor este $1+2+3+4+5+6=21$. Cifrul lui Cezar cu $k=3$ pe `"xyz"` dă `"abc"`.
:::

::widget caesar

::widget rle

Programele de mai jos: (1) suma numerelor, suma cifrelor și cifrul lui Cezar pentru litere mici și mari; (2) comprimare și litera cu frecvență maximă. Numărul de apariții se scrie ca text cu `sprintf`, apoi se lipește la rezultat.

::cod c6_cifre_cezar.cpp | Programul 1: numere, cifre, Cezar

::cod c7_comprimare.cpp | Programul 2: comprimare și frecvențe

:::atentie
La suma numerelor din text, ultimul număr se adaugă *după* ciclu dacă textul se termină cu o cifră. La comprimare, grupul poate avea mai multe cifre (`a12`), deci lungimea rezultatului nu este $2\cdot$ numărul de grupuri.
:::

# Partea II — Extensii față de programă

## 9. Tipul `string` din C++ (corespondențe)

Programa de BAC pentru C/C++ cere șiruri în stil C (`char[]`, `<cstring>`); la subiecte se folosesc aproape exclusiv acestea. Tipul `string` din C++ este o alternativă mai comodă; iată corespondența utilă la citirea soluțiilor altora:

| operație | `char[]` | `string s, t;` |
|---|---|---|
| lungime | `strlen(s)` | `s.size()` |
| copiere | `strcpy(t,s)` | `t = s` |
| lipire | `strcat(t,s)` | `t += s` |
| comparare | `strcmp(s,t)<0` | `s < t` |
| căutare | `strstr(s,t)` | `s.find(t)` (direct poziția; `npos` dacă nu există) |
| ștergere | `strcpy(s+p,s+p+1)` | `s.erase(p,1)` |
| inserare | mutare la dreapta + atribuire | `s.insert(p,1,c)` |
| citire linie | `cin.getline(s,N)` | `getline(cin,s)` |

:::atentie
Dacă enunțul de la BAC dă o secvență cu `char s[..]` și `strcpy`, răspunsul trebuie dat în același stil, iar programele scrise de tine trebuie să folosească `char[]` dacă enunțul cere „șir de caractere” fără alte precizări.
:::

# Partea III — Probleme de tip BAC rezolvate

## 10. Grile

:::grila G1. Lipire și lungime
Ce se afișează după secvența de mai jos?

`char s[20]="bac"; strcat(s,"2025");`

`cout<<strlen(s)<<" "<<s;`
( ) 4 bac2025
( ) 7 2025bac
(x) 7 bac2025
( ) 7 bac
---
`strcat` lipește `2025` la sfârșit: `bac2025`, lungime $3+4=\mathbf{7}$. Răspuns: `7 bac2025`.
:::

:::grila G2. Ordinea după strcmp
Care este ordinea crescătoare a șirurilor `mare`, `Mare`, `marea`, `mar` după `strcmp`?
( ) mar, Mare, mare, marea
(x) Mare, mar, mare, marea
( ) Mare, mare, mar, marea
( ) mar, mare, marea, Mare
---
Majusculele au coduri mai mici, deci `Mare` este primul. Apoi `mar` este prefix propriu al lui `mare`, care este prefix al lui `marea`. Ordinea: **Mare, mar, mare, marea**.
:::

:::grila G3. Ștergerea vocalelor
Ce se afișează?

`char s[20]="programare"; int i=0;`

`while (i<strlen(s))`

`if (strchr("aeiou",s[i])!=NULL) strcpy(s+i,s+i+1); else i++;`

`cout<<strlen(s)<<" "<<s;`
( ) 10 prgrmr
( ) 4 oaae
( ) 5 prgrmr
(x) 6 prgrmr
---
Se șterg cele patru vocale (`o,a,a,e`) din `programare` (lungime $10$): rămân $6$ caractere, `prgrmr`. Răspuns: `6 prgrmr`.
:::

:::grila G4. Poziția unei apariții
Ce valoare are `p-s` după `char s[20]="abababa"; char *p=strstr(s+1,"aba");`?
(x) 2
( ) 1
( ) 3
( ) 0
---
Căutarea pornește de la `s+1`, adică din `bababa`; prima apariție a lui `aba` în acest șir este la poziția $1$ față de `s+1`, deci la poziția $\mathbf{2}$ față de `s`.
:::

:::grila G5. Comparări simetrice
Ce se afișează?

`char s[20]="ananas"; int k=0;`

`for (int i=0;i<strlen(s)/2;i++) if (s[i]!=s[strlen(s)-1-i]) k++;`

`cout<<k;`
( ) 2
( ) 6
(x) 3
( ) 1
---
Perechile sunt $(a,s)$, $(n,a)$, $(a,n)$, toate diferite, deci $k=\mathbf{3}$. (Șirul nu este palindrom.)
:::

:::grila G6. Suma cifrelor
Ce se afișează?

`char s[20]="a1b23c4"; int S=0;`

`for (int i=0;s[i];i++) if (isdigit(s[i])) S+=s[i]-'0';`

`cout<<S;`
( ) 28
( ) 1234
( ) 4
(x) 10
---
Se adună cifrele $1+2+3+4=\mathbf{10}$ (nu numerele $1+23+4=28$).
:::

:::grila G7. Cuvinte cu strtok
Câte cuvinte numără secvența următoare?

`char s[30]="ana,are mere"; int k=0;`

`char *p=strtok(s," ,");`

`while (p!=NULL) { k++; p=strtok(NULL," ,"); }`

`cout<<k;`
( ) 2
(x) 3
( ) 4
( ) 1
---
Separatorii sunt spațiul *și* virgula, deci cuvintele sunt `ana`, `are`, `mere`: $k=\mathbf{3}$.
:::

:::grila G8. strncpy
Ce se afișează după `char s[20]="calculator"; strncpy(s,"xyz",2); cout<<s;`?
(x) xylculator
( ) xyzculator
( ) xy
( ) calculator
---
Se copiază doar $2$ caractere (`xy`) peste primele două din `s`; restul rămâne: `xy` + `lculator`. Răspuns: `xylculator`.
:::

:::grila G9. Cifrul lui Cezar
Ce se afișează după secvența următoare?

`char s[10]="xyz";`

`for (int i=0;s[i];i++) s[i]=(s[i]-'a'+3)%26+'a';`

`cout<<s;`
( ) {|}
(x) abc
( ) xyz
( ) cba
---
`x` are poziția $23$: $(23+3)\%26=0\to$ `a`; `y`: $(24+3)\%26=27\%26=1\to$ `b`; `z`: $(25+3)\%26=28\%26=2\to$ `c`. Răspuns: `abc`. Fără `%26` s-ar fi obținut caractere din afara alfabetului.
:::

:::grila G10. Lungimea înainte și după
Ce se afișează?

`char s[20]="mississippi"; int i=0; cout<<strlen(s);`

`while (i<strlen(s)) if (s[i]=='s') strcpy(s+i,s+i+1); else i++;`

`cout<<" "<<s;`
( ) 7 miiippi
( ) 11 mississippi
( ) 11 miiipi
(x) 11 miiippi
---
Lungimea se afișează *înainte* de ștergeri: $11$. Se șterg cei $4$ de `s`: rămâne `miiippi` (lungime $7$). Răspuns: `11 miiippi`.
:::

:::grila G11. Transformare în litere mari
Ce se afișează după secvența următoare?

`char s[20]="Ab1z";`

`for (int i=0;s[i];i++) if (s[i]>='a'&&s[i]<='z') s[i]=s[i]-32;`

`cout<<s;`
(x) AB1Z
( ) AB0Z
( ) Ab1z
( ) AB1z
---
Doar literele mici se modifică: `b`$\to$`B`, `z`$\to$`Z`; `A` și cifra `1` rămân. Răspuns: `AB1Z`.
:::

:::grila G12. Numărarea cuvintelor
Textul `s` este `"␣␣ana␣␣are␣mere␣"` (cu `␣` pentru spațiu; `k=0`, `i` întreg). Câte cuvinte numără secvența următoare?

`for (i=0;s[i];i++)`

`if (s[i]!=' ' && (i==0 || s[i-1]==' ')) k++;`
( ) 6
(x) 3
( ) 2
( ) 4
---
Se numără începuturile de cuvânt: `ana`, `are`, `mere`: $k=\mathbf{3}$ ($6$ este numărul spațiilor).
:::

:::grila G13. Coduri de caractere
Se știe că `'a'` are codul $97$. Ce se afișează după `char s[10]="info"; char c=s[1];`

`cout<<c<<(int)c<<" "<<(char)(c+1)<<" "<<('z'-'a'+1);`
(x) n110 o 26
( ) n111 o 26
( ) i105 j 25
( ) n110 o 25
---
$c=$ `'n'`, codul $97+13=110$, caracterul următor este `'o'`, iar `'z'`$-$`'a'`$+1=26$. Răspuns: `n110 o 26`.
:::

:::grila G14. strchr și strrchr
Pentru `char s[20]="informatica";` ce afișează secvența următoare?

`cout<<strchr(s,'m')<<" "<<strchr(s,'m')-s;`

`cout<<" "<<strrchr(s,'i')-s;`
( ) matica 4 8
( ) atica 5 8
(x) matica 5 8
( ) matica 5 0
---
`strchr` dă „șirul de la prima `m`”: `matica`; poziția lui `m` este $5$; ultima `i` este pe poziția $8$. Răspuns: `matica 5 8`.
:::

## 11. Probleme cu programe

:::exemplu P1. Vocale și majuscule (BAC 2009, tip „inserare”)
Se citește un cuvânt de cel mult $20$ de litere mici. Fiecare vocală se înlocuiește cu vocala urmată de litera mare corespunzătoare (`bacalaureat` $\to$ `baAcaAlaAuUreEaAt`).

*Idee:* parcurgi șirul cu $i$; la vocală inserezi `t[i]-'a'+'A'` pe poziția $i+1$ și treci la $i+2$. Rezolvat în programul din secțiunea 4 (a doua parte a lui `main`). Cu `sterge` din același program se rezolvă și „elimină ultima consoană”: parcurgi de la sfârșit până găsești prima consoană.
:::

:::exemplu P2. Prima literă a fiecărui cuvânt (BAC 2009)
Un text cu cel mult $255$ de caractere, cuvinte despărțite prin unul sau mai multe spații, litere mici. Prima literă a fiecărui cuvânt devine mare.

*Idee:* la început sau după un spațiu, dacă urmează o literă, se aplică `c-'a'+'A'`; fiind date doar litere mici, nu e nevoie de `strtok`, iar spațiile multiple se păstrează. Cu `strtok` (secțiunea 5) spațiile multiple dispar, deci enunțul trebuie citit cu atenție.
:::

:::exemplu P3. Anagrame
Se citesc două cuvinte; să se afișeze `DA` dacă sunt anagrame.

*Idee:* se sortează literele ambelor cuvinte și se compară cu `strcmp` (secțiunea 6); sau se compară vectorii de frecvențe `fr[]` (secțiunea 8).
:::

:::exemplu P4. Comprimare
Din `aaabbc` se obține `a3b2c1`.

*Idee:* grupuri de litere egale cu doi indici $i$, $j$: $j$ avansează cât timp $s[j]=s[i]$, apoi se scrie litera și $j-i$ (secțiunea 8). Pentru decomprimare se face invers: după fiecare literă se citește numărul format din cifrele care urmează (cu $nr\cdot 10+cifra$) și litera se repetă de atâtea ori.
:::

:::retinut
Pentru fiecare problemă de șiruri: (1) citește exact enunțul (litere mici sau toate? spații multiple? lungimea maximă?); (2) alege între parcurgere cu indice și `strtok`; (3) pune explicit terminatorul oricărui șir construit de mână; (4) verifică pe un exemplu foarte scurt (șir de $1$ caracter, șir fără vocale, șir cu spații la capete).
:::

## 12. Recapitulare: formule și greșeli frecvente

:::formule
- `char s[N]`: $n\le N-1$ caractere utile, $s[n]=$ `'\0'`; `strlen` costă $O(n)$.
- Cifră $\leftrightarrow$ valoare: `c-'0'` / `'0'+v`. Literă mică $\leftrightarrow$ poziție: `c-'a'` / `'a'+p`. Mic $\to$ mare: `c-'a'+'A'` ($=c-32$).
- Ștergere la poziția $p$: `strcpy(s+p,s+p+1)`; inserare: mutare la dreapta cu terminator, apoi `s[p]=c`.
- Poziția unei apariții: `strstr(s,t)-s`, `strchr(s,c)-s`.
- Palindrom: $s[i]=s[n-1-i]$ pentru $i<n/2$. Anagrame: șirurile sortate sunt egale.
- Cezar: $(c-$ `'a'` $+k)\%26+$ `'a'`. Număr din cifre: $nr\cdot10+(c-$ `'0'`$)$.
:::

:::atentie
- Nu lăsa un șir construit manual fără terminator; nu compara șiruri cu `==`.
- După o ștergere în ciclu, nu avansa indicele; după o inserare, sari peste caracterul inserat.
- `strncpy` nu pune terminatorul automat; `strtok` strică șirul original.
- Majusculele sunt înaintea minusculelor în ordinea ASCII.
- Numărul de cuvinte nu este „spații $+1$” decât pentru un singur spațiu între cuvinte.
:::

### Surse

Subiecte II și III din variantele de BAC 2009 (informatică, C/C++), folosite doar ca tipuri de itemi, reformulate; culegere de grile de BAC, capitolul de șiruri; programa de BAC pentru informatică (șiruri de caractere, `<cstring>`). Toate programele din fișă au fost compilate fără avertismente și comparate cu o soluție de referință pe mii de teste aleatoare; rezultatele grilelor au fost obținute rulând secvențele.
