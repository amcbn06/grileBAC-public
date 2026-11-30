# Surse

Collected 2026-11-29.

## Programa
- BAC 2027 uses the full programa (OMECTS 4800/2010): clasa XI (all of anatomie) + clasa XII (genetică moleculară, genetică umană, ecologie umană). Summary seen at teste-bacalaureat.ro/programa-bacalaureat/programa-bac-biologie.html. Chapter list in `taxonomy.json`.
- 2021–2026 used a reduced programa: clasa XII was only genetică moleculară (checked in the 2022 programa, isjbotosani.ro, and in the 2025 simulare programa, hotnews.ro). So subjects from 2021–2026 have no genetică umană/ecologie items. The 2027 model already has an ecologie item again.
- TODO: get the official BAC 2027 programa PDF (edu.ro) and diff its clasa XI list against `taxonomy.json`.

## Subiecte + bareme oficiale
- `urls.txt`: 110 Romanian-language PDFs, downloaded to `data/raw/` (gitignored) (LRO), 2015–2026: sesiuni, simulări, modele. Mirror: subiectebac.ro/bio911 (official file names, PDFs as published by the ministry). Plus the 2027 model + barem (alba24.ro).
- Unpaired: 2015 var. 2 (barem only). 2016 var. 9: barem found on ebacalaureat.ro (2026-11-29), imported.
- subiecte.edu.ro only keeps the current year (2027 for now), so it can't be used for older years.
- Roughly 55 subject/barem pairs. Each one gives 5 grile (I.C) + 3 adevărat/fals (I.D), so about 440 official items. I.A (completare) can become grile with chosen distractors.
- Not found: "arhivabac". Older years (2008–2014, incl. the 100-variant years) not collected yet.

## Exam format (2024 var. 4, 2027 model)
- Subiectul I (30p): A completare 4p, B "numiți/asociați" 6p, C 5 grile with 4 options (a–d, A–D from 2027) 10p, D 3 adevărat/fals with correction, no negation allowed, 10p.
- Subiectul II (30p): A genetică moleculară problem 18p, B problem (often grupe sanguine) 12p.
- Subiectul III (30p): two parts with short answers + minieseu.

## Ghid (user-provided)
- `~/Downloads/384022912-Ghid-Pentru-Bacalaureat-de-Nota-10-XI-XII-S-Ene.pdf`: S. Ene (coord.), *Ghid pentru bacalaureat de nota 10, Biologie XI–XII*, Ed. Gimnasium, 2018. Scanned, 246 pages, no text layer (OCR needed; tesseract isn't installed). PDF page = printed page − 1.
- Printed pp. 11–63: clasa XI theory (same order as the programa); pp. 64–86: clasa XII (genetică moleculară 64, genetică umană 75, ecologie umană 79); pp. 87–208: 45 practice tests in BAC format with bareme; pp. 209–247: past BAC subjects (no year labels).
- Copyrighted. Use: fact reference for writing our own questions and explanations, especially for genetică umană and ecologie, where official items are rare. Don't import its 45 tests verbatim (open question for the user).

## Not used
- Corint manual: paraphrase only, no copied text or figures.
- ginamed.ro: UX inspiration only.
