// Modul examen: o variantă oficială întreagă de la Subiectul I.C + I.D, notată ca la BAC.
import { bank, toPublic, type PublicQuestion, type Session } from "./bank";
import { db } from "./db";
import { submitAnswer } from "./practice";

/** Puncte pe item, ca în barem: 2p pe grilă, 2p pe A/F, 2p pe corectura fiecărei afirmații false. */
export const POINTS = 2;

export type ExamPaper = { key: string; label: string; questions: PublicQuestion[] };

export function paper(key: string): ExamPaper | null {
  const { sessions, byId } = bank();
  const s = sessions.find((x) => x.key === key);
  if (!s) return null;
  return { key: s.key, label: s.label, questions: s.items.map((id) => toPublic(byId.get(id)!)) };
}

/** Variantă aleatoare, de preferat una pe care utilizatorul n-a dat-o încă. */
export function randomSessionKey(userId: number): string {
  const { sessions } = bank();
  const done = new Set(
    (db().prepare("SELECT DISTINCT session_key FROM exams WHERE user_id = ?").all(userId) as { session_key: string }[]).map(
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
  /** puncte posibile pentru corecturi: câte afirmații sunt false × 2p (le notează elevul singur) */
  correctionPoints: number;
  maxPoints: number;
  items: ItemResult[];
};

export function grade(userId: number, s: Session, answers: Record<string, unknown>, seconds: number): ExamResult {
  const { byId } = bank();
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
  const autoPoints = items.filter((i) => i.correct).length * POINTS;
  const correctionPoints = items.filter((i) => byId.get(i.id)!.type === "truefalse" && i.answer === false).length * POINTS;
  const maxPoints = items.length * POINTS + correctionPoints;
  const examId = Number(
    db()
      .prepare("INSERT INTO exams (user_id, session_key, auto_points, max_points, seconds, at) VALUES (?, ?, ?, ?, ?, ?)")
      .run(userId, s.key, autoPoints, maxPoints, Math.max(0, Math.round(seconds)), Date.now()).lastInsertRowid,
  );
  return { examId, autoPoints, correctionPoints, maxPoints, items };
}

/** Elevul își notează singur corecturile: maximum 2p pe fiecare afirmație falsă. */
export function setSelfPoints(userId: number, examId: number, points: number): boolean {
  const row = db().prepare("SELECT max_points, auto_points FROM exams WHERE id = ? AND user_id = ?").get(examId, userId) as
    | { max_points: number; auto_points: number }
    | undefined;
  if (!row) return false;
  const exam = db().prepare("SELECT session_key FROM exams WHERE id = ?").get(examId) as { session_key: string };
  const s = bank().sessions.find((x) => x.key === exam.session_key);
  const falseCount = s ? s.items.filter((id) => bank().byId.get(id)!.answer === false).length : 0;
  const capped = Math.max(0, Math.min(points, falseCount * POINTS));
  db().prepare("UPDATE exams SET self_points = ? WHERE id = ?").run(capped, examId);
  return true;
}

export type ExamRow = { id: number; session_key: string; label: string; points: number; max: number; seconds: number; at: number };

export function history(userId: number, limit = 10): ExamRow[] {
  const { sessions } = bank();
  return (
    db()
      .prepare("SELECT id, session_key, auto_points, self_points, max_points, seconds, at FROM exams WHERE user_id = ? ORDER BY at DESC LIMIT ?")
      .all(userId, limit) as { id: number; session_key: string; auto_points: number; self_points: number; max_points: number; seconds: number; at: number }[]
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
