// Banca de întrebări: data/taxonomy.json + data/questions/*.json, citite o dată la pornire.
import fs from "node:fs";
import path from "node:path";

export type Chapter = { id: string; name: string; class: 11 | 12; group?: string; topics: string[] };

export type Question = {
  id: string;
  subject: string;
  chapter: string;
  source: { kind: "official" | "generated"; label: string; year?: number; session?: string; item?: string; pdf?: string };
  type: "single" | "truefalse";
  statement: string;
  options?: string[];
  answer: number | boolean;
  explanation: string;
  review_status: string;
};

/** Ce primește clientul înainte să răspundă: fără cheie și fără explicație. */
export type PublicQuestion = Pick<Question, "id" | "chapter" | "type" | "statement" | "options"> & {
  source: string;
  chapterName: string;
};

/** O variantă oficială completă: cei 5 itemi de la I.C și cei 3 de la I.D, în ordine. */
export type Session = { key: string; year: number; session: string; label: string; pdf: string; items: string[] };

type Bank = {
  sessions: Session[];
  chapters: Chapter[];
  chapterById: Map<string, Chapter>;
  questions: Question[];
  byId: Map<string, Question>;
  byChapter: Map<string, Question[]>;
};

const g = globalThis as unknown as { __bank?: Bank };

export function bank(): Bank {
  if (g.__bank) return g.__bank;
  const dir = path.join(process.cwd(), "data", "bio");
  const chapters: Chapter[] = JSON.parse(fs.readFileSync(path.join(dir, "taxonomy.json"), "utf8")).chapters;
  const qdir = path.join(dir, "questions");
  const questions: Question[] = fs
    .readdirSync(qdir)
    .filter((f) => f.endsWith(".json") && f !== "sessions.json")
    .sort()
    .flatMap((f) => JSON.parse(fs.readFileSync(path.join(qdir, f), "utf8")) as Question[]);
  const byChapter = new Map<string, Question[]>(chapters.map((c) => [c.id, []]));
  for (const q of questions) byChapter.get(q.chapter)?.push(q);
  const rawSessions: Record<string, Omit<Session, "key">> = JSON.parse(fs.readFileSync(path.join(qdir, "sessions.json"), "utf8"));
  g.__bank = {
    sessions: Object.entries(rawSessions).map(([key, s]) => ({ key, ...s })),
    chapters,
    chapterById: new Map(chapters.map((c) => [c.id, c])),
    questions,
    byId: new Map(questions.map((q) => [q.id, q])),
    byChapter,
  };
  return g.__bank;
}

export function toPublic(q: Question): PublicQuestion {
  return {
    id: q.id,
    chapter: q.chapter,
    chapterName: bank().chapterById.get(q.chapter)?.name ?? q.chapter,
    type: q.type,
    statement: q.statement,
    options: q.options,
    source: q.source.label,
  };
}
