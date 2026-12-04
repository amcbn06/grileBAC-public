# A doua verificare a grilelor (2026-11-29)

Am citit toate cele 412 grile (266 cu variante, 146 adevărat/fals), cheia fiecăreia și corectura sau explicația
scrisă de noi. Toate rămân `draft` până le aprobi tu (`python3 pipeline/bio/approve.py …`, vezi mai jos).

## Ce s-a verificat

- **Cheile din barem**: la toate cele 266 de grile, varianta marcată corectă e corectă biologic. Nicio cheie nu
  pare decalată de extragerea din PDF (eroarea cea mai probabilă: o variantă lipsă care mută literele).
- **Adevărat/fals**: toate cheile A/F se potrivesc cu conținutul.
- **Explicații**: fiecare grilă are acum una (`E:` în `data/bio/src/`). La grile spune de ce varianta e corectă și,
  unde ajută, de ce cele apropiate nu sunt. La afirmațiile false e forma adevărată; la cele adevărate, motivul.
- **Text**: un artefact de extragere reparat ("uretra 1" → "uretra", 2018 model C4). După reparare grila a devenit
  identică cu alta, deci acum sunt 412, nu 413.

## De citit cu atenție (decizia ta)

| Grilă | Ce e de discutat |
|---|---|
| 2022 model, I.C.1 („Hormon hipofizar este: ADH / insulina / STH / tiroxina”) | Baremul dă STH. ADH-ul e și el eliberat de neurohipofiză (produs de hipotalamus), deci un elev bun poate ezita. Explicația spune asta. Variante: o păstrăm așa, sau o scoatem. |
| 2023 simulare, I.C.1 (entorse → sistemul osos) | Entorsa e o leziune de ligament; programa o trece la „sistemul osos”, deci cheia e corectă pentru BAC. |
| 2022 simulare, I.D.3 („…stimulării sistemului nervos somatic simpatic”) | Afirmația oficială e formulată ciudat (somatic + simpatic). Corectura noastră („…stimulării parasimpaticului”) schimbă mai mult de un cuvânt. |
| 2023 var. 5, I.D.2 („Urechea medie reprezintă segmentul intermediar…”) | Corectura noastră: „Calea de conducere (nervul cohlear) reprezintă segmentul intermediar…”. Baremul acceptă și alte variante; verifică formularea. |
| 2017 var. 4, I.D.2 și 2020 var. 5, I.D.2 | Corecturile sunt mai lungi decât o „modificare parțială”; sunt corecte, dar pot fi scurtate. |
| Afirmațiile false în general (108) | Baremul acceptă orice corectură corectă fără negație; a noastră e doar una dintre ele. În aplicație apare ca „Forma adevărată”, nu ca singurul răspuns acceptat. |

## Capitolele

Capitolele sunt puse de noi (baremul nu le are). Le-am revăzut pe toate la prima trecere. Cazuri la limită, unde
am ales după ce testează enunțul:

- mușchi care apar printre oase (de ex. „Croitorul este un exemplu de os…”) → *Sistemul muscular*;
- „La realizarea funcțiilor de nutriție/relație participă sistemul…” → *Alcătuirea corpului uman*;
- coma → *Sistemul nervos*; entorse și luxații → *Sistemul osos*.

## Cum aprobi

```bash
python3 pipeline/bio/approve.py 2024-          # tot anul 2024, după ce l-ai citit
python3 pipeline/bio/approve.py 2022-mod-c1    # o grilă anume
python3 pipeline/bio/approve.py --undo 2022-mod-c1
npm run data && npm run build              # apoi repornește aplicația
```
