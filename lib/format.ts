/** Numerale cu substantiv în română: 1 grilă, 2 grile, 20 de grile, 101 grile, 120 de grile. */
export function nr(n: number, one: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const r = n % 100;
  return n === 0 || (r >= 1 && r <= 19) ? `${n} ${many}` : `${n} de ${many}`;
}
