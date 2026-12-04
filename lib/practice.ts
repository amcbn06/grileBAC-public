// Progres, alegerea următoarei întrebări, răspunsuri, greșeli și clasament.
import { bank, type Question } from "./bank";
import { db } from "./db";
import { dayKey, weekStartKey } from "./time";

export type QState = "unseen" | "ok" | "wrong";
export type Mode = "chapter" | "random" | "wrong";

/** O grilă greșită iese din lista de recuperat după atâtea răspunsuri corecte la rând, în zile diferite. */
export const RECOVER_AFTER = 2;

export function questionStates(userId: number, subject: string): Map<string, QState> {
  const d = db();
  const states = new Map<string, QState>();
  const rows = d
    .prepare("SELECT question_id, MAX(correct) AS ok FROM attempts WHERE user_id = ? AND subject = ? AND archived = 0 GROUP BY question_id")
    .all(userId, subject) as { question_id: string; ok: number }[];
  for (const r of rows) states.set(r.question_id, r.ok ? "ok" : "wrong");
  const wrong = d.prepare("SELECT question_id FROM wrong WHERE user_id = ? AND subject = ?").all(userId, subject) as { question_id: string }[];
  for (const w of wrong) states.set(w.question_id, "wrong");
  return states;
}

export type ChapterProgress = { id: string; name: string; cls: number; total: number; ok: number; wrong: number; seen: number; cells: QState[] };

export function chapterProgress(userId: number, subject: string): ChapterProgress[] {
  const { chapters, byChapter } = bank(subject);
  const states = questionStates(userId, subject);
  return chapters.map((c) => {
    const qs = byChapter.get(c.id) ?? [];
    const cells = qs.map((q) => states.get(q.id) ?? "unseen");
    return {
      id: c.id,
      name: c.name,
      cls: c.class,
      total: qs.length,
      ok: cells.filter((s) => s === "ok").length,
      wrong: cells.filter((s) => s === "wrong").length,
      seen: cells.filter((s) => s !== "unseen").length,
      cells,
    };
  });
}

function pick<T>(xs: T[]): T | undefined {
  return xs[Math.floor(Math.random() * xs.length)];
}

export type Next = { question: Question | null; /** câte grile are tura (capitolul, materia sau lista de recuperat) */ poolSize: number };

/**
 * Alege următoarea întrebare. `recent` = id-urile deja arătate în tura curentă: nu se repetă niciodată în aceeași
 * tură, iar când s-au terminat întoarce `null`, ca exersarea să se oprească în loc să o ia în buclă.
 */
export function nextQuestion(userId: number, subject: string, mode: Mode, chapter: string | null, recent: string[]): Next {
  const { questions, byChapter, byId } = bank(subject);
  const states = questionStates(userId, subject);
  const shown = new Set(recent);

  let pool: Question[];
  if (mode === "wrong") {
    // grilele de recuperat de la începutul turei: cele încă în listă plus cele deja arătate în tură
    const ids = new Set([...states].filter(([, s]) => s === "wrong").map(([id]) => id));
    for (const id of recent) if (byId.has(id)) ids.add(id);
    pool = [...ids].map((id) => byId.get(id)!).filter((q) => !chapter || q.chapter === chapter);
  } else {
    pool = mode === "chapter" && chapter ? byChapter.get(chapter) ?? [] : questions;
  }
  const left = pool.filter((q) => !shown.has(q.id));
  const poolSize = pool.length;
  if (!left.length) return { question: null, poolSize };

  if (mode === "wrong") {
    const stillWrong = left.filter((q) => states.get(q.id) === "wrong");
    return { question: pick(stillWrong) ?? null, poolSize };
  }
  const unseen = left.filter((q) => !states.has(q.id));
  const wrong = left.filter((q) => states.get(q.id) === "wrong");
  if (mode === "chapter") {
    // întâi ce n-a văzut, apoi greșelile, apoi restul
    return { question: pick(unseen) ?? pick(wrong) ?? pick(left)!, poolSize };
  }
  // toată materia: de obicei ceva nou, uneori o greșeală sau o recapitulare
  const r = Math.random();
  if (unseen.length && r < 0.7) return { question: pick(unseen)!, poolSize };
  if (wrong.length && r < 0.85) return { question: pick(wrong)!, poolSize };
  return { question: pick(left)!, poolSize };
}

export type AnswerResult = {
  correct: boolean;
  answer: number | boolean;
  explanation: string;
  /** null dacă grila nu e (sau nu mai e) în lista de recuperat */
  recovery: null | { streak: number; needed: number; done: boolean; sameDay: boolean };
};

export function submitAnswer(userId: number, q: Question, choice: number | boolean): AnswerResult {
  const d = db();
  const correct = q.type === "truefalse" ? choice === q.answer : choice === q.answer;
  const today = dayKey();
  const prior = d.prepare("SELECT 1 FROM attempts WHERE user_id = ? AND question_id = ? LIMIT 1").get(userId, q.id);
  d.prepare(
    "INSERT INTO attempts (user_id, subject, question_id, chapter, correct, first_try, day, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  ).run(userId, q.subject, q.id, q.chapter, correct ? 1 : 0, prior ? 0 : 1, today, Date.now());

  const w = d.prepare("SELECT streak, last_day FROM wrong WHERE user_id = ? AND question_id = ?").get(userId, q.id) as
    | { streak: number; last_day: string | null }
    | undefined;
  let recovery: AnswerResult["recovery"] = null;
  if (!correct) {
    d.prepare(
      `INSERT INTO wrong (user_id, subject, question_id, chapter, streak, last_day) VALUES (?, ?, ?, ?, 0, NULL)
       ON CONFLICT(user_id, question_id) DO UPDATE SET streak = 0, last_day = NULL`,
    ).run(userId, q.subject, q.id, q.chapter);
    recovery = { streak: 0, needed: RECOVER_AFTER, done: false, sameDay: false };
  } else if (w) {
    const sameDay = w.last_day === today;
    const streak = sameDay ? w.streak : w.streak + 1;
    const done = streak >= RECOVER_AFTER;
    if (done) d.prepare("DELETE FROM wrong WHERE user_id = ? AND question_id = ?").run(userId, q.id);
    else d.prepare("UPDATE wrong SET streak = ?, last_day = ? WHERE user_id = ? AND question_id = ?").run(streak, today, userId, q.id);
    recovery = { streak, needed: RECOVER_AFTER, done, sameDay };
  }
  return { correct, answer: q.answer, explanation: q.explanation, recovery };
}

/** Resetarea unui capitol: progresul se arhivează (clasamentul păstrează primele încercări), greșelile se șterg. */
export function resetChapter(userId: number, subject: string, chapter: string) {
  const d = db();
  d.prepare("UPDATE attempts SET archived = 1 WHERE user_id = ? AND subject = ? AND chapter = ?").run(userId, subject, chapter);
  d.prepare("DELETE FROM wrong WHERE user_id = ? AND subject = ? AND chapter = ?").run(userId, subject, chapter);
}

export type Standing = { id: number; name: string; hue: number; ok: number; n: number };

/** Clasament după răspunsurile corecte din prima încercare; reîncercările nu contează. */
export function leaderboard(subject: string, period: "week" | "all"): Standing[] {
  const since = period === "week" ? weekStartKey() : "0000-00-00";
  return db()
    .prepare(
      `SELECT u.id, u.name, u.hue,
              COALESCE(SUM(a.correct), 0) AS ok, COUNT(a.id) AS n
       FROM users u
       LEFT JOIN attempts a ON a.user_id = u.id AND a.subject = ? AND a.first_try = 1 AND a.day >= ?
       GROUP BY u.id
       ORDER BY ok DESC, n ASC, u.name`,
    )
    .all(subject, since) as Standing[];
}

export type Summary = { answeredWeek: number; firstOk: number; firstN: number; streakDays: number };

/** Totalurile sunt pe materie; seria de zile numără grilele de la orice materie. */
export function summary(userId: number, subject: string): Summary {
  const d = db();
  const week = d
    .prepare("SELECT COUNT(*) AS n FROM attempts WHERE user_id = ? AND subject = ? AND day >= ?")
    .get(userId, subject, weekStartKey()) as { n: number };
  const first = d
    .prepare("SELECT COALESCE(SUM(correct), 0) AS ok, COUNT(*) AS n FROM attempts WHERE user_id = ? AND subject = ? AND first_try = 1")
    .get(userId, subject) as { ok: number; n: number };
  const days = new Set(
    (d.prepare("SELECT DISTINCT day FROM attempts WHERE user_id = ?").all(userId) as { day: string }[]).map((r) => r.day),
  );
  // zile la rând cu cel puțin o grilă, până azi (sau ieri, dacă azi încă n-a lucrat)
  let streak = 0;
  const cur = new Date();
  if (!days.has(dayKey(cur))) cur.setTime(cur.getTime() - 86400000);
  while (days.has(dayKey(cur))) {
    streak++;
    cur.setTime(cur.getTime() - 86400000);
  }
  return { answeredWeek: week.n, firstOk: first.ok, firstN: first.n, streakDays: streak };
}

export function addReport(userId: number, q: Question, text: string) {
  db().prepare("INSERT INTO reports (user_id, subject, question_id, text, at) VALUES (?, ?, ?, ?, ?)").run(userId, q.subject, q.id, text, Date.now());
}
