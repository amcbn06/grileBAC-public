# bioBAC

Grile pentru BAC biologie, *Anatomie și fiziologie umană, genetică și ecologie umană* (XI–XII): exersare pe capitole sau din toată materia, grile greșite puse deoparte până le recuperezi, resetare pe capitol și un clasament pentru un grup mic (sub 10 elevi).

## Rulare locală

```bash
cp .env.example .env      # setează APP_USERNAME și APP_PASSWORD pentru primul administrator
npm install
npm run build
npm start                 # http://localhost:3000
```

Dezvoltare cu reîncărcare: `npm run dev`. La prima pornire, cu baza de date goală, se creează administratorul din `.env`; cu `DEMO_SEED=1` se adaugă și trei colegi de demonstrație cu activitate, care nu se pot autentifica (se pot șterge din pagina Cont).

## Cum funcționează

- **Exersare**: pe capitol (întâi grilele nevăzute, apoi greșelile), din toată materia, sau doar grilele de recuperat. Tastele 1–4 aleg varianta, A/F la adevărat-fals, Enter trece mai departe. Răspunsul corect nu ajunge în browser înainte să răspunzi.
- **Examen**: o variantă oficială întreagă de la Subiectul I (C + D), cu cronometru și notare ca la BAC (2p pe item, plus corecturile afirmațiilor false, pe care elevul și le notează singur). Maximum 20p (A și B nu sunt incluși).
- **Explicații**: fiecare grilă are o explicație scurtă; la afirmațiile false, forma adevărată.
- **Genetică moleculară**: 48 de probleme generate din cod (`pipeline/bio/genetics.py`), cu răspunsul calculat și rezolvarea pas cu pas.
- **Grile de recuperat**: o grilă greșită iese din listă după 2 răspunsuri corecte la rând, în zile diferite.
- **Resetare capitol**: șterge progresul și greșelile capitolului; clasamentul rămâne neschimbat.
- **Clasament**: răspunsurile corecte din prima încercare, pe săptămână (de luni, ora României) și de la început.
- **Conturi**: înscriere din pagina de login (cu cod opțional, plafon de conturi și limită pe IP) sau create de administrator în pagina Cont. Parole cu scrypt, sesiuni în cookie httpOnly, limită de încercări la autentificare.
- **Greșeli semnalate**: butonul de sub fiecare grilă; administratorul le vede în pagina Cont.

## Date

Banca de întrebări e în `data/bio/questions/*.json`, generată din `data/bio/src/*.txt` cu `npm run data`. Cum adaugi grile noi: [docs/ADAUGARE-GRILE.md](docs/ADAUGARE-GRILE.md). Detalii: `CLAUDE.md`, `PLAN.md`, `data/bio/sources.md`. Toate grilele sunt `draft`: cheile vin din bareme; capitolele, explicațiile și corecturile sunt scrise de noi. A doua verificare și ce e de decis: [docs/VERIFICARE.md](docs/VERIFICARE.md). Aprobare: `python3 pipeline/bio/approve.py <id sau prefix>`.

## Tehnic

Next.js 16 (App Router), React 19, SQLite prin `node:sqlite` (Node ≥ 22.13), fără alte dependențe la rulare. Stil: CSS simplu cu tokeni în `app/globals.css`.

## Deploy pe Railway

Live: https://biobac.up.railway.app (proiectul Railway `biobac`, serviciul `app`, deploy din 2026-11-29).

- Volum `app-volume` montat la `/data`; baza de date e `DATABASE_PATH=/data/biobac.db` și supraviețuiește deploy-urilor.
- Variabile: `APP_USERNAME`, `APP_PASSWORD` (parola e și local, în `.env.railway`, ignorat de git), `NODE_ENV=production`, `DEMO_SEED=0`.
- Administratorul se creează la prima autentificare din `APP_USERNAME`/`APP_PASSWORD`. După aceea parola se schimbă din pagina Cont; variabila nu mai contează.
- Deploy automat la fiecare push pe `main` (serviciul e legat la GitHub, `amcbn06/bioBAC`). Manual, din folder: `railway up --ci --service app`; `.railwayignore` ține atunci afară `.env`, PDF-urile și baza locală.
- Înscrierea liberă e pornită implicit; `SIGNUP_CODE` cere un cod, `SIGNUP_DISABLED=1` o închide, `MAX_USERS` plafonează conturile (implicit 40).
- Loguri: `railway logs`.
