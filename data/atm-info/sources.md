# Surse: informatică la admitere ATM (C/C++)

Importate pe 2026-12-05 din materiale locale (în afara repo-ului), cu sursa trecută la fiecare grilă. Utilizatorul a decis (2026-12-04) că pot intra pe site-ul privat, necomercial.

- **Culegerea ATM 2025** (Aciobăniței, Togan coord., Editura ATM, ISBN 978-973-640-355-2): 323 de probleme, din 352 (197 ușor-mediu, 155 mediu-dificil). Enunțul, variantele, cheia și explicația vin din carte, extrase automat cu `pipeline/atm-info/extract_culegere.py` (capitolele după titlurile din carte). `source.kind: "book"`.
- **Chestionarele oficiale** iulie 2021, iulie 2022, iulie 2023, sept. 2023, iulie 2024, sept. 2024 (9 probleme fiecare, 54 în total), din ultimul capitol al culegerii, cu `pipeline/atm-info/extract_chestionare.py`. Cheile sunt din tabelul oficial de la sfârșitul culegerii; iulie 2024 a fost verificat încrucișat cu `arhiva/2024/Raspunsuri_chestionar_iulie_2024.pdf` (varianta B, aceleași probleme în altă ordine). 2021–2022 au 5 variante, restul 4. Nu au explicații (cartea nu le dă). `source.kind: "official"`.
- Matricile, fracțiile și exponenții se pierd în textul extras. Cele 3 chestionare cu matrici (2021 #6, 2022 #5, 2023 #8) și puterile din 2023 #9 au fost refăcute după imaginea paginii; exponenții din notațiile O(...) sunt reparați automat (`fix_bigo`).
- **Nu au intrat 29 de probleme din culegere** (matrice, fracții sau figuri în enunț/variante, listate în `EXCLUDE` din `extract_culegere.py`): ușor-mediu 21, 50, 60, 69, 72, 79, 106, 174, 176, 178, 179, 183, 190; mediu-dificil 11, 14, 32, 34, 35, 38, 39, 42, 53, 55, 77, 110, 126, 143, 149, 151. De refăcut după imaginea paginii.
- Probleme de verificat: ușor-mediu 93 folosește `vocale` în variante și `voc` în cod (greșeala e din carte).
- Nu au intrat încă: subiectele ATM 2025–2026 (iulie, simulare), fără cheie oficială, de calculat.
- Nu intră: pregătirile ATM 2025/2026 și PDF-urile scanate (decizia utilizatorului).
