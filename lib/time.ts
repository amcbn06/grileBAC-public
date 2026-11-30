// Zilele și săptămânile se socotesc după ora României, nu după ora serverului.
const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest", year: "numeric", month: "2-digit", day: "2-digit" });

/** "2026-11-29" */
export function dayKey(d = new Date()): string {
  return fmt.format(d);
}

/** Ziua de luni a săptămânii curente, ca "2026-11-23". */
export function weekStartKey(d = new Date()): string {
  const [y, m, day] = dayKey(d).split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, day));
  utc.setUTCDate(utc.getUTCDate() - ((utc.getUTCDay() + 6) % 7));
  return utc.toISOString().slice(0, 10);
}
