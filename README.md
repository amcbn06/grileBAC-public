# grileBAC

**Un site de exersat grile pentru BAC: biologie, matematică și informatică.**
Alegi materia, rezolvi grile din subiectele oficiale, vezi imediat explicația, iar ce ai greșit rămâne pus deoparte până îți iese de două ori. Poți da și variante întregi de examen, cu cronometru, și te compari cu prietenii într-un clasament.

Făcut pentru un grup mic de elevi care se pregătesc împreună. Site-ul nostru e privat (cu cont), dar codul e aici, ca să-l poți rula sau adapta și tu.

![Alegerea materiei](docs/screenshots/materii.png)

## Ce poți face pe site

| | |
|---|---|
| **Exersezi pe capitole** | Alegi un capitol (de exemplu „Sistemul nervos” sau „Grafuri”) și primești grilele lui, întâi pe cele pe care nu le-ai văzut. |
| **Exersezi din toată materia** | Grile amestecate din toate capitolele, ca la o recapitulare. |
| **Recuperezi greșelile** | O grilă greșită intră într-o listă și iese abia după două răspunsuri corecte, în zile diferite. |
| **Dai un examen întreg** | O variantă oficială completă, cu cronometru și notare ca la BAC. |
| **Citești lecții** (informatică) | Pagini de resurse cu teoria, grile și programe rezolvate, demonstrații pas cu pas (DFS, BFS, sortare topologică), rezolvări care se deschid și PDF de descărcat. |
| **Înveți formulele** (matematică) | Flashcarduri: te gândești la formulă, întorci cardul și spui dacă o știai. |
| **Te compari cu prietenii** | Clasament pe săptămână și de la început. Contează doar prima încercare la fiecare grilă, deci reîncercările nu urcă pe nimeni. |

### Un capitol
Fiecare pătrățel e o grilă: verde = corectă, roșu = de recuperat, gri = nevăzută.

![Pagina unui capitol](docs/screenshots/bio-capitol.png)

### Exersarea
După fiecare răspuns apare varianta corectă, o explicație scurtă și sursa grilei (anul, sesiunea, varianta, itemul). La matematică, formulele se afișează ca în carte.

![Exersare la matematică, după un răspuns greșit](docs/screenshots/mate-exersare.png)

### Examenul
La informatică, codul apare exact ca în subiect.

![Examen la informatică](docs/screenshots/info-examen.png)

### Pagina ta de pornire
Ce ai rezolvat, cât ai nimerit din prima, ce ai de recuperat și cum stai la fiecare capitol.

![Pagina de acasă la biologie](docs/screenshots/bio-acasa.png)

### Formulele și clasamentul

![Flashcarduri cu formule](docs/screenshots/mate-formule.png)

![Clasament](docs/screenshots/clasament.png)

### Merge și pe telefon

<img src="docs/screenshots/telefon-info.png" alt="Exersare la informatică pe telefon" width="320">

*Capturile sunt făcute pe o instanță de test, cu utilizatori inventați.*

## Ce conține

| Materie | Grile | Variante de examen | Despre |
|---|---|---|---|
| **Biologie** | 460 | 55 | Anatomie și fiziologie umană, genetică și ecologie umană (clasele XI–XII). 48 dintre ele sunt probleme de genetică generate de calculator, cu rezolvarea pas cu pas. |
| **Matematică** | 1106 | 176 | Subiectul I, profilul mate-info, din 2008 până în 2027. Plus 259 de flashcarduri cu formule. |
| **Informatică** | 327 | 53 | Subiectul I, mate-info, limbajul C/C++, din 2015 până în 2027. Din 2015–2018 sunt doar grilele cu variante (4 pe variantă, din subiectele I, II și III), deci acele variante apar la exersare, nu ca examen întreg. |
| **Informatică · ATM** | 442 | 10 | Admitere la Academia Tehnică Militară, C/C++: 352 de probleme din culegerea ATM 2025 (ușor-mediu și mediu-dificil), cele 6 chestionare oficiale din 2021–2024 și subiectele din 2025–2026 (iulie și simulare; fără barem oficial, răspunsurile sunt calculate). Chestionarele și subiectele apar ca examen, problemele din culegere doar la exersare. |

**Urmează:** informatica de la UPB.

### De unde vin grilele
- **Subiectele și baremele** sunt cele oficiale, publicate de Ministerul Educației. Răspunsul corect vine din barem.
- **Explicațiile, încadrarea pe capitole și corecturile** sunt scrise de noi, nu copiate din manuale sau culegeri.
- La matematică, variantele din 2008 nu au barem oficial. Răspunsurile lor au fost calculate și apoi recalculate independent.
- La informatică, cheile vin din barem. Cele care depind de un cod au fost verificate rulându-l, iar cele de grafuri și backtracking prin enumerarea tuturor cazurilor.

### Cât de sigure sunt
Toate grilele sunt marcate **„draft”**: nu le-a verificat un profesor. Dacă vezi o greșeală, apasă „Semnalează o greșeală” sub grilă (sau deschide un *issue* aici). Cine administrează site-ul vede semnalările.

## Disclaimer

- **grileBAC nu are scop lucrativ.** Nu are reclame, plăți sau abonamente și nu aduce niciun venit. E o unealtă făcută ca elevii să poată învăța mai ușor.
- **Nu e afiliat** cu Ministerul Educației, cu ATM, cu UPB sau cu autorii vreunui manual sau culegere.
- **Materialele altora rămân ale lor.** Subiectele, baremele și orice alt material de pregătire aparțin titularilor lor și sunt folosite aici doar în scop educațional, necomercial. Dacă ești titular și vrei ca ceva să fie retras, deschide un *issue* și retragem imediat.
- **Pot exista greșeli** (vezi mai sus, „Cât de sigure sunt”). Site-ul nu înlocuiește pregătirea cu un profesor și nu garantează nicio notă.

## Licență

Codul și textele scrise de noi (explicații, încadrarea pe capitole, scripturile) sunt sub licența **[Creative Commons Atribuire-Necomercial 4.0 (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/deed.ro)**, © 2026 amcbn06. Le poți copia, modifica și distribui, cu menționarea sursei, **doar în scop necomercial**. Textul complet e în [LICENSE](LICENSE).

Licența nu acoperă materialele altora: subiectele și baremele oficiale, ca și orice culegere, rămân sub drepturile titularilor lor.

## Cum funcționează, pe scurt

```mermaid
flowchart LR
  A["Subiecte și bareme oficiale<br/>(PDF)"] --> B["Rescrise ca fișiere text<br/>cu răspuns și explicație"]
  B --> C["Scripturi care verifică<br/>fiecare grilă"]
  C --> D["Grile gata de folosit<br/>(fișiere JSON)"]
  D --> E["Site-ul grileBAC"]
  F[("Baza de date:<br/>conturi, progres,<br/>clasament")] <--> E
```

Grilele sunt fișiere, nu intrări într-o bază de date. Baza de date ține doar ce face fiecare elev: răspunsurile, greșelile, scorurile. Așa, grilele pot fi corectate cu un editor de text și verificate automat înainte să ajungă pe site.

| Parte | Cu ce e făcută | De ce |
|---|---|---|
| Site-ul | Next.js (React, TypeScript) | Un singur program face și paginile, și partea de server. |
| Conturi și progres | SQLite (inclus în Node.js) | Pentru un grup mic, un singur fișier e mai simplu decât un server de baze de date. |
| Formule | KaTeX | Formulele de la matematică arată ca în manual. |
| Verificarea grilelor | Scripturi Python | Un script respinge grilele cu variante duplicate, cheie lipsă sau capitol inexistent. |
| Găzduire | Railway, cu volum persistent | Deploy automat la fiecare modificare, iar baza de date supraviețuiește deploy-urilor. |

**Despre conturi:** parolele sunt salvate doar sub formă de hash (scrypt), sesiunile stau într-un cookie care nu poate fi citit din JavaScript, iar autentificarea are limită de încercări. Răspunsul corect nu ajunge în browser înainte să răspunzi, deci nu poate fi „citit” din pagină. Înscrierea se poate închide, poate cere un cod sau poate fi plafonată ca număr de conturi.

---

## Pentru cei care vor să ruleze sau să modifice proiectul

<details>
<summary><b>Rulare locală</b></summary>

Ai nevoie de Node.js 22.13 sau mai nou și de Python 3.

```bash
cp .env.example .env      # setează APP_USERNAME și APP_PASSWORD pentru primul administrator
npm install
npm run build
npm start                 # http://localhost:3000
```

Pentru dezvoltare cu reîncărcare automată: `npm run dev`. La prima pornire, cu baza de date goală, se creează administratorul din `.env`. Cu `DEMO_SEED=1` se adaugă și trei colegi de demonstrație cu activitate, ca să aibă clasamentul ce arăta (nu se pot autentifica și se pot șterge din pagina Cont).

După orice modificare în `data/`: `npm run data` reconstruiește grilele și le validează.

</details>

<details>
<summary><b>Cum e organizat codul</b></summary>

```
app/            paginile și rutele site-ului (Next.js)
components/     piese de interfață (navigare, formule și cod, avatare)
lib/            logica: banca de grile, progres, examen, conturi, baza de date
data/
  subjects.json   lista materiilor și regulile de examen
  bio/  mate/  info/
    taxonomy.json   capitolele materiei
    src/            grilele, scrise în format text compact (se editează aici)
    questions/      grilele generate din src/ (nu se editează de mână)
    sources.md      de unde vin
    urls.txt        lista PDF-urilor oficiale (PDF-urile nu sunt în repo)
pipeline/       scripturi Python: construire, validare, extragere din PDF
docs/           ghiduri pentru adăugarea și verificarea grilelor
```

Fiecare materie își are folderul `data/<materie>/` și scripturile `pipeline/<materie>/`. `pipeline/validate.py` validează toate materiile odată: capitole existente, chei valide, id-uri unice între materii, variante de examen complete.

Cum adaugi grile noi: [biologie](docs/ADAUGARE-GRILE.md), [matematică](docs/MATE.md), informatică (formatul sursei e descris în `pipeline/info/build.py`). Cum se verifică și se aprobă: [docs/VERIFICARE.md](docs/VERIFICARE.md).

</details>

<details>
<summary><b>Adăugarea unei materii noi</b></summary>

1. O intrare în `data/subjects.json`: `id`, `name`, `scope`, `available`, `group` (`bac` sau `admitere`), `options` (câte variante de răspuns are o grilă), `cards` (flashcarduri) și `exam` (punctajul și textul examenului).
2. Folderul `data/<id>/` cu `taxonomy.json` (același format ca în `data/bio/taxonomy.json`).
3. `pipeline/<id>/build.py`, care scrie `data/<id>/questions/*.json` și `sessions.json` în formatul comun, plus un pas în scriptul `data` din `package.json`. Textele pot fi simple, cu formule între `$...$` (`format: "tex"`) sau cu cod între ```` ```cpp ```` și ```` ``` ```` (`format: "code"`). Id-urile grilelor trebuie să fie unice între materii.

Admiterea (`atm-info`, `upb-info`) e deja în registru, marcată `available: false`.

</details>

<details>
<summary><b>Găzduire și deploy</b></summary>

Serviciul rulează pe [Railway](https://railway.com), cu deploy automat la fiecare push pe `main`.

- Un volum persistent e montat la `/data`, iar baza de date e `DATABASE_PATH=/data/biobac.db`.
- Variabile de mediu: `APP_USERNAME` și `APP_PASSWORD` (primul administrator, creat la prima autentificare), `NODE_ENV=production`, `DEMO_SEED=0`.
- Înscriere: e deschisă implicit. `SIGNUP_CODE` cere un cod, `SIGNUP_DISABLED=1` o închide, iar `MAX_USERS` plafonează numărul de conturi (implicit 40).
- Un deploy manual, din folder: `railway up --ci --service app`. `.railwayignore` ține afară de upload fișierele locale (`.env`, PDF-urile, baza locală).
- La pornire, o bază de date veche, doar cu biologie, primește automat coloana `subject`, iar rândurile existente rămân la biologie.

</details>

<details>
<summary><b>Istoric</b></summary>

Proiectul a început ca „bioBAC”, doar cu biologie. Matematica a fost mutată aici dintr-un proiect separat, cu aceleași grile, iar informatica a fost adăugată ulterior.

</details>
