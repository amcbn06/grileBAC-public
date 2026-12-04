// Modul examen: o variantă oficială întreagă, notată ca la BAC. Regulile (puncte pe item, corecturi) vin din data/subjects.json.
import { bank, toPublic, type PublicQuestion, type Session } from "./bank";
import { db } from "./db";
import { submitAnswer } from "./practice";
import { requireSubject } from "./subjects";

/** Puncte pe item și dacă există corecturi. Bio: 2p pe grilă, 2p pe A/F, 2p pe corectura fiecărei afirmații false; mate: 5p pe item. */
export function rules(subject: string) {
  const e = requireSubject(subject).exam;
  return { points: e?.pointsPerItem ?? 2, corrections: e?.corrections ?? false };
}

export type ExamPaper = {
  key: string;
  label: string;
  /** titlul probei, ex. „Subiectul I” */
  title: string;
  subject: string;
  points: number;
  corrections: boolean;
  tfHeading: string;
  tfPoints: string;
  questions: PublicQuestion[];
};

export function paper(subject: string, key: string): ExamPaper | null {
  const { sessions, byId } = bank(subject);
  const s = sessions.find((x) => x.key === key);
  if (!s) return null;
  const { points, corrections } = rules(subject);
  const e = requireSubject(subject).exam;
  return {
    key: s.key,
    label: s.label,
    title: e?.title ?? "Subiectul I",
    subject,
    points,
    corrections,
    tfHeading: e?.tfHeading ?? "Adevărat sau fals",
    tfPoints: e?.tfPoints ?? "",
    questions: s.items.map((id) => toPublic(byId.get(id)!)),
  };
}

/** Variantă aleatoare, de preferat una pe care utilizatorul n-a dat-o încă. */
export function randomSessionKey(userId: number, subject: string): string | null {
  const { sessions } = bank(subject);
  if (!sessions.length) return null;
  const done = new Set(
    (db().prepare("SELECT DISTINCT session_key FROM exams WHERE user_id = ? AND subject = ?").all(userId, subject) as { session_key: string }[]).map(
      (r) => r.session_key,
    ),
  );
  const fresh = sessions.filter((s) => !done.has(s.key));
  const pool = fresh.length ? fresh : sessions;
  return pool[Math.floor(Math.random() * pool.length)].key;
}

export type ItemResult = { id: string; choice: number | boolean | null; correct: boolean; answer: number | boolean; explanation: string };
export type ExamResult = {
  examId: number;
  autoPoints: number;
  /** puncte posibile pentru corecturi: câte afirmații sunt false × puncte pe item (le notează elevul singur); 0 la materiile fără corecturi */
  correctionPoints: number;
  maxPoints: number;
  items: ItemResult[];
};

export function grade(userId: number, subject: string, s: Session, answers: Record<string, unknown>, seconds: number): ExamResult {
  const { byId } = bank(subject);
  const { points, corrections } = rules(subject);
  const items: ItemResult[] = s.items.map((id) => {
    const q = byId.get(id)!;
    const raw = answers[id];
    const valid =
      q.type === "truefalse"
        ? typeof raw === "boolean"
        : Number.isInteger(raw) && (raw as number) >= 0 && (raw as number) < (q.options?.length ?? 0);
    if (!valid) return { id, choice: null, correct: false, answer: q.answer, explanation: q.explanation };
    // fiecare răspuns intră și în progres, în lista de recuperat și în clasament, ca la exersare
    const r = submitAnswer(userId, q, raw as number | boolean);
    return { id, choice: raw as number | boolean, correct: r.correct, answer: q.answer, explanation: q.explanation };
  });
  const autoPoints = items.filter((i) => i.correct).length * points;
  const correctionPoints = corrections
    ? items.filter((i) => byId.get(i.id)!.type === "truefalse" && i.answer === false).length * points
    : 0;
  const maxPoints = items.length * points + correctionPoints;
  const examId = Number(
    db()
      .prepare("INSERT INTO exams (user_id, subject, session_key, auto_points, max_points, seconds, at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(userId, subject, s.key, autoPoints, maxPoints, Math.max(0, Math.round(seconds)), Date.now()).lastInsertRowid,
  );
  return { examId, autoPoints, correctionPoints, maxPoints, items };
}

/** Elevul își notează singur corecturile: maximum câte un item (2p la bio) pe fiecare afirmație falsă. */
export function setSelfPoints(userId: number, examId: number, points: number): boolean {
  const row = db().prepare("SELECT subject, session_key FROM exams WHERE id = ? AND user_id = ?").get(examId, userId) as
    | { subject: string; session_key: string }
    | undefined;
  if (!row) return false;
  const { corrections, points: perItem } = rules(row.subject);
  const b = bank(row.subject);
  const s = b.sessions.find((x) => x.key === row.session_key);
  const falseCount = corrections && s ? s.items.filter((id) => b.byId.get(id)!.answer === false).length : 0;
  const capped = Math.max(0, Math.min(points, falseCount * perItem));
  db().prepare("UPDATE exams SET self_points = ? WHERE id = ?").run(capped, examId);
  return true;
}

export type ExamRow = { id: number; session_key: string; label: string; points: number; max: number; seconds: number; at: number };

export function history(userId: number, subject: string, limit = 10): ExamRow[] {
  const { sessions } = bank(subject);
  return (
    db()
      .prepare("SELECT id, session_key, auto_points, self_points, max_points, seconds, at FROM exams WHERE user_id = ? AND subject = ? ORDER BY at DESC LIMIT ?")
      .all(userId, subject, limit) as { id: number; session_key: string; auto_points: number; self_points: number; max_points: number; seconds: number; at: number }[]
  ).map((r) => ({
    id: r.id,
    session_key: r.session_key,
    label: sessions.find((s) => s.key === r.session_key)?.label ?? r.session_key,
    points: r.auto_points + r.self_points,
    max: r.max_points,
    seconds: r.seconds,
    at: r.at,
  }));
}
