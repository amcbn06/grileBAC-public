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
  if (subject === "bio") return "din subiectele de BAC și probleme de genetică";
  return subject === "atm-info" || subject === "upb-info" ? "din subiectele oficiale de admitere" : "din subiectele oficiale de BAC";
}
