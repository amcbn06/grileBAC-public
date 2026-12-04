# grileBAC

Grile pentru BAC, pe materii: **biologie** (*Anatomie și fiziologie umană, genetică și ecologie umană*, XI–XII), **matematică** (M_mate-info, Subiectul I) și **informatică** (mate-info, C/C++, Subiectul I). Urmează admiterea la ATM și UPB (informatică). La fiecare materie: exersare pe capitole sau din toată materia, grile greșite puse deoparte până le recuperezi, examen cu variante oficiale, resetare pe capitol și un clasament pentru un grup mic de prieteni. Fiecare materie își are „lumea” ei: `/bio/...`, `/mate/...`, `/info/...`; alegerea materiei e la `/materii`.

Live: https://grilebac.up.railway.app (privat, cu cont). Fostul bioBAC; mate a fost importată din `subiectul-1`.

## Cum arată

Capturile sunt făcute pe o instanță locală cu utilizatori de demonstrație (`DEMO_SEED=1`).

**Alegerea materiei.** Bacalaureat și admitere, cu progresul tău la fiecare.

![Alegerea materiei](docs/screenshots/materii.png)

**Acasă, la o materie.** Ce ai rezolvat, cât ai nimerit din prima, ce ai de recuperat și progresul pe fiecare capitol, câte o celulă pe grilă.

![Pagina de acasă la biologie](docs/screenshots/bio-acasa.png)

**Un capitol.** Fiecare pătrățel e o grilă: nevăzută, rezolvată corect sau de recuperat.

![Pagina unui capitol](docs/screenshots/bio-capitol.png)

**Exersare.** După răspuns vezi varianta corectă, explicația și sursa (an, sesiune, variantă, item). La mate formulele sunt randate cu KaTeX.

![Exersare la matematică, după un răspuns greșit](docs/screenshots/mate-exersare.png)

**Examen.** O variantă oficială întreagă, cu cronometru și notare ca la BAC. La informatică, codul apare ca în subiect.

![Examen la informatică](docs/screenshots/info-examen.png)

**Formule.** Flashcarduri cu formulele de la mate: te gândești, întorci cardul și spui dacă o știai.

![Flashcarduri cu formule](docs/screenshots/mate-formule.png)

**Clasament.** Răspunsurile corecte din prima încercare, pe săptămână și de la început.

![Clasament](docs/screenshots/clasament.png)

**Pe telefon.**

<img src="docs/screenshots/telefon-info.png" alt="Exersare la informatică pe telefon" width="320">

## Rulare locală

```bash
cp .env.example .env      # setează APP_USERNAME și APP_PASSWORD pentru primul administrator
npm install
npm run build
npm start                 # http://localhost:3000
```

Dezvoltare cu reîncărcare: `npm run dev`. La prima pornire, cu baza de date goală, se creează administratorul din `.env`; cu `DEMO_SEED=1` se adaugă și trei colegi de demonstrație cu activitate, care nu se pot autentifica (se pot șterge din pagina Cont).

## Cum funcționează

- **Materii**: registrul e `data/subjects.json` (id, nume, dacă are flashcarduri, regulile examenului). Progresul, greșelile și clasamentul sunt pe materie; seria de zile numără orice materie.
- **Exersare**: pe capitol (întâi grilele nevăzute, apoi greșelile), din toată materia, sau doar grilele de recuperat. Tastele 1–4 (sau 1–6) aleg varianta, A/F la adevărat-fals, Enter trece mai departe. Răspunsul corect nu ajunge în browser înainte să răspunzi.
- **Examen**: o variantă oficială întreagă, cu cronometru. La bio: Subiectul I (C + D), notare ca la BAC (2p pe item, plus corecturile afirmațiilor false, pe care elevul și le notează singur), maximum 20p (A și B nu sunt incluși). La mate: cei 6 itemi de la Subiectul I, 5p fiecare, 30p. La informatică: cei 5 itemi de la Subiectul I, 4p fiecare, 20p.
- **Explicații**: fiecare grilă are o explicație scurtă; la afirmațiile false, forma adevărată. La mate formulele se randează cu KaTeX, la informatică codul apare în blocuri monospace.
- **Formule** (mate): 259 de flashcarduri cu formule, cu progres salvat pe server (`/mate/formule`).
- **Genetică moleculară**: 48 de probleme generate din cod (`pipeline/bio/genetics.py`), cu răspunsul calculat și rezolvarea pas cu pas.
- **Grile de recuperat**: o grilă greșită iese din listă după 2 răspunsuri corecte la rând, în zile diferite.
- **Resetare capitol**: șterge progresul și greșelile capitolului; clasamentul rămâne neschimbat.
- **Clasament**: răspunsurile corecte din prima încercare, pe săptămână (de luni, ora României) și de la început.
- **Conturi**: înscriere din pagina de login (cu cod opțional, plafon de conturi și limită pe IP) sau create de administrator în pagina Cont. Parole cu scrypt, sesiuni în cookie httpOnly, limită de încercări la autentificare.
- **Greșeli semnalate**: butonul de sub fiecare grilă; administratorul le vede în pagina Cont.

## Date

Fiecare materie are un folder `data/<materie>/`: `taxonomy.json` (capitolele), `src/*.txt` (sursa editabilă), `questions/*.json` (generat, nu se editează de mână), `sources.md`, `urls.txt` și, local, `raw/` (PDF-uri oficiale, gitignored). Scripturile sunt în `pipeline/<materie>/`; `pipeline/validate.py` validează toate materiile. `npm run data` rulează build-urile și validarea.

Cum adaugi grile noi: bio în [docs/ADAUGARE-GRILE.md](docs/ADAUGARE-GRILE.md), mate în [docs/MATE.md](docs/MATE.md), informatică în `pipeline/info/build.py` (formatul sursei) și [docs/PLAN-INFO.md](docs/PLAN-INFO.md) (ce urmează). Detalii: `CLAUDE.md`, `PLAN.md`, `docs/PLAN-GRILEBAC.md`, `data/bio/sources.md`, `data/mate/sources.md`, `data/info/sources.md`. Toate grilele sunt `draft`: cheile vin din bareme; capitolele, explicațiile și corecturile sunt scrise de noi. A doua verificare și ce e de decis: [docs/VERIFICARE.md](docs/VERIFICARE.md). Aprobare: `python3 pipeline/bio/approve.py <id sau prefix>`.

## O materie nouă

1. O intrare în `data/subjects.json` (`id`, `name`, `scope`, `available`, `cards`, `exam`).
2. Folderul `data/<id>/` cu `taxonomy.json` (formatul din `data/bio/taxonomy.json`: `subject`, `source`, `chapters[]`).
3. `pipeline/<id>/build.py`, care scrie `data/<id>/questions/*.json` și `sessions.json` în formatul comun (câmpuri ca în `data/mate/questions/`; `format: "tex"` pentru formule între `$...$`), plus un pas în scriptul `data` din `package.json`. Id-urile întrebărilor trebuie să fie unice între materii.
4. Admiterea (`atm-info`, `upb-info`) e deja în registru, cu `available: false` și `group: "admitere"`; `options` poate fi 4–6 variante.

## Tehnic

Next.js 16 (App Router), React 19, SQLite prin `node:sqlite` (Node ≥ 22.13), KaTeX pentru formule, fără alte dependențe la rulare. La pornire, o bază de date veche (doar bio) primește coloana `subject` (`'bio'` pe rândurile existente). Stil: CSS simplu cu tokeni în `app/globals.css`.

## Deploy pe Railway

Live: https://grilebac.up.railway.app (proiectul Railway `biobac`, serviciul `app`, deploy din 2026-11-29; adresa schimbată din `biobac.up.railway.app` pe 2026-12-04). Vechiul serviciu `subiectul-1` a fost oprit pe 2026-12-04.

- Volum `app-volume` montat la `/data`; baza de date e `DATABASE_PATH=/data/biobac.db` și supraviețuiește deploy-urilor.
- Variabile: `APP_USERNAME`, `APP_PASSWORD` (parola e și local, în `.env.railway`, ignorat de git), `NODE_ENV=production`, `DEMO_SEED=0`.
- Administratorul se creează la prima autentificare din `APP_USERNAME`/`APP_PASSWORD`. După aceea parola se schimbă din pagina Cont; variabila nu mai contează.
- Deploy automat la fiecare push pe `main` (serviciul e legat la GitHub, `amcbn06/grileBAC`). Manual, din folder: `railway up --ci --service app`; `.railwayignore` ține atunci afară `.env`, PDF-urile și baza locală.
- Înscrierea liberă e pornită implicit; `SIGNUP_CODE` cere un cod, `SIGNUP_DISABLED=1` o închide, `MAX_USERS` plafonează conturile (implicit 40).
- Loguri: `railway logs`.
