// Banca de întrebări pe materii: data/<materie>/taxonomy.json + questions/*.json, citite o dată la pornire.
import fs from "node:fs";
import path from "node:path";
import { subject, subjects } from "./subjects";

export type Chapter = { id: string; name: string; class: number; group?: string; topics: string[] };

export type Question = {
  id: string;
  subject: string;
  /** „tex”: textele conțin formule între $...$ */
  format?: "text" | "tex";
  chapter: string;
  source: {
    kind: "official" | "generated" | "book";
    label: string;
    year?: number;
    session?: string;
    item?: string;
    pdf?: string;
    /** ex. „răspuns calculat, fără barem oficial” */
    note?: string;
  };
  type: "single" | "truefalse";
  statement: string;
  options?: string[];
  answer: number | boolean;
  explanation: string;
  review_status: string;
};

/** Ce primește clientul înainte să răspundă: fără cheie și fără explicație. */
export type PublicQuestion = Pick<Question, "id" | "subject" | "format" | "chapter" | "type" | "statement" | "options"> & {
  source: string;
  sourceNote?: string;
  chapterName: string;
};

/** O variantă oficială completă, cu itemii în ordine (bio: 5 de la I.C și 3 de la I.D; mate: cei 6 de la Subiectul I). */
export type Session = { key: string; year: number; session: string; label: string; pdf?: string; items: string[] };

export type Card = { id: string; group: string; front: string; back: string; prompt?: string };

type Bank = {
  sessions: Session[];
  chapters: Chapter[];
  chapterById: Map<string, Chapter>;
  questions: Question[];
  byId: Map<string, Question>;
  byChapter: Map<string, Question[]>;
};

const g = globalThis as unknown as { __banks?: Map<string, Bank>; __index?: Map<string, Question> };

/** Banca unei materii (cu cache). Id-ul trebuie să fie al unei materii din registru. */
export function bank(subjectId: string): Bank {
  const cache = (g.__banks ??= new Map());
  const hit = cache.get(subjectId);
  if (hit) return hit;
  const dir = path.join(process.cwd(), "data", subjectId);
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
  const b: Bank = {
    sessions: Object.entries(rawSessions).map(([key, s]) => ({ key, ...s })),
    chapters,
    chapterById: new Map(chapters.map((c) => [c.id, c])),
    questions,
    byId: new Map(questions.map((q) => [q.id, q])),
    byChapter,
  };
  cache.set(subjectId, b);
  return b;
}

/** Întrebarea cu acest id, din oricare materie disponibilă (id-urile sunt unice global). */
export function questionById(id: string): Question | undefined {
  if (!g.__index) {
    g.__index = new Map();
    for (const s of subjects().filter((x) => x.available)) for (const q of bank(s.id).questions) g.__index.set(q.id, q);
  }
  return g.__index.get(id);
}

export function toPublic(q: Question): PublicQuestion {
  return {
    id: q.id,
    subject: q.subject,
    format: q.format,
    chapter: q.chapter,
    chapterName: bank(q.subject).chapterById.get(q.chapter)?.name ?? q.chapter,
    type: q.type,
    statement: q.statement,
    options: q.options,
    source: q.source.label,
    sourceNote: q.source.note,
  };
}

/** Flashcardurile materiei, dacă are `cards: true`. */
export function cards(subjectId: string): Card[] {
  if (!subject(subjectId)?.cards) return [];
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", subjectId, "flashcards.json"), "utf8")).cards;
}
