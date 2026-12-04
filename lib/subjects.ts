// Registrul materiilor: data/subjects.json, citit o dată la pornire.
import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";

export type Subject = {
  id: string;
  name: string;
  scope: string;
  available: boolean;
  cards: boolean;
  /** „bac” sau „admitere”: secțiunea din /materii */
  group: "bac" | "admitere";
  /** câte variante are o grilă (4, 6 la UPB, 4 sau 5 la ATM) */
  options: number | number[];
  exam?: {
    title: string;
    pointsPerItem: number;
    corrections: boolean;
    /** textul de deschidere de pe pagina de examen */
    label: string;
    /** antetul și punctajul secțiunii A/F (doar bio) */
    tfHeading?: string;
    tfPoints?: string;
  };
};

const g = globalThis as unknown as { __subjects?: Subject[] };

/** Toate materiile din registru, inclusiv cele încă indisponibile (pentru alegerea materiei). */
export function subjects(): Subject[] {
  return (g.__subjects ??= JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "subjects.json"), "utf8")) as Subject[]);
}

/** Materia cu acest id, dacă există și e disponibilă. */
export function subject(id: string | null | undefined): Subject | undefined {
  return subjects().find((s) => s.id === id && s.available);
}

export function requireSubject(id: string): Subject {
  return subject(id) ?? notFound();
}
