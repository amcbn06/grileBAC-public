/** Numerale cu substantiv în română: 1 grilă, 2 grile, 20 de grile, 101 grile, 120 de grile. */
export function nr(n: number, one: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const r = n % 100;
  return n === 0 || (r >= 1 && r <= 19) ? `${n} ${many}` : `${n} de ${many}`;
}

/** Cifre romane pentru clase: 9 → IX, 12 → XII. */
export function roman(n: number): string {
  const t = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]] as const;
  let out = "";
  for (const [v, s] of t) while (n >= v) { out += s; n -= v; }
  return out;
}

/** „Clasa a IX-a” */
export const classLabel = (n: number) => `Clasa a ${roman(n)}-a`;

/** Ce conține banca fiecărei materii, pentru mesajul de la început. */
export function bankSource(subject: string): string {
  return subject === "mate" ? "din subiectele oficiale de BAC" : "din subiectele de BAC și probleme de genetică";
}

/** Textul de deschidere de la Examen, pe materie. */
export function examIntro(subject: string): string {
  if (subject === "mate") return "O variantă oficială întreagă de la Subiectul I: 6 itemi, 5 puncte fiecare, 30 de puncte în total.";
  return "O variantă oficială întreagă, cu itemii C (5 grile) și D (3 afirmații adevărat/fals), notată ca la BAC: 2p pe răspuns și 2p pe fiecare corectură. Itemii A și B nu sunt incluși, deci maximul e 20 de puncte, nu 30.";
}
