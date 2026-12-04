// SQLite (node:sqlite) pentru utilizatori, sesiuni și progres. Un singur fișier; la <10 utilizatori ajunge.
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { hashPassword } from "./password";
import { bank } from "./bank";
import { subjects } from "./subjects";
import { dayKey } from "./time";

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  pass TEXT NOT NULL,
  is_admin INTEGER NOT NULL DEFAULT 0,
  hue INTEGER NOT NULL,
  is_demo INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  chapter TEXT NOT NULL,
  correct INTEGER NOT NULL,
  first_try INTEGER NOT NULL,
  archived INTEGER NOT NULL DEFAULT 0,
  day TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_user ON attempts(user_id, archived, question_id);
CREATE INDEX IF NOT EXISTS attempts_first ON attempts(first_try, day);
CREATE TABLE IF NOT EXISTS wrong (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  chapter TEXT NOT NULL,
  streak INTEGER NOT NULL DEFAULT 0,
  last_day TEXT,
  PRIMARY KEY (user_id, question_id)
);
CREATE TABLE IF NOT EXISTS exams (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  session_key TEXT NOT NULL,
  auto_points INTEGER NOT NULL,
  self_points INTEGER NOT NULL DEFAULT 0,
  max_points INTEGER NOT NULL,
  seconds INTEGER NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS exams_user ON exams(user_id, at);
CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  question_id TEXT NOT NULL,
  text TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS card_progress (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL, card_id TEXT NOT NULL, known INTEGER NOT NULL, seen_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, subject, card_id)
);
`;

/** Bazele vechi (doar bio) primesc coloana `subject`, cu 'bio' pe rândurile existente. Idempotentă. */
function migrate(d: DatabaseSync) {
  for (const t of ["attempts", "wrong", "exams", "reports"]) {
    const cols = d.prepare(`PRAGMA table_info(${t})`).all() as { name: string }[];
    if (!cols.some((c) => c.name === "subject")) d.exec(`ALTER TABLE ${t} ADD COLUMN subject TEXT NOT NULL DEFAULT 'bio'`);
  }
  d.exec(`
    CREATE INDEX IF NOT EXISTS attempts_user_subject ON attempts(user_id, subject, archived, question_id);
    CREATE INDEX IF NOT EXISTS attempts_first_subject ON attempts(subject, first_try, day);
  `);
}

// Nuanțe stabile pentru avataruri, la cel puțin 30° una de alta; fără violet/indigo.
export const HUES = [15, 175, 75, 205, 135, 330, 45, 105, 350, 160];

const g = globalThis as unknown as { __db?: DatabaseSync };

export function db(): DatabaseSync {
  if (g.__db) return g.__db;
  const file = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "local.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const d = new DatabaseSync(file);
  d.exec(SCHEMA);
  migrate(d);
  seed(d);
  g.__db = d;
  return d;
}

function seed(d: DatabaseSync) {
  const { n } = d.prepare("SELECT COUNT(*) AS n FROM users").get() as { n: number };
  if (n > 0) return;
  const username = process.env.APP_USERNAME;
  const password = process.env.APP_PASSWORD;
  if (!username || !password) {
    throw new Error("Baza de date e goală: setează APP_USERNAME și APP_PASSWORD pentru primul administrator.");
  }
  d.prepare("INSERT INTO users (username, name, pass, is_admin, hue, created_at) VALUES (?, ?, ?, 1, ?, ?)").run(
    username, process.env.APP_DISPLAY_NAME || username, hashPassword(password), HUES[0], Date.now(),
  );
  if (process.env.DEMO_SEED === "1") seedDemo(d);
}

/** Colegi de demonstrație cu activitate din ultimele 12 zile, ca să aibă clasamentele ce arăta. Nu se pot autentifica. */
function seedDemo(d: DatabaseSync) {
  const people = [
    { name: "Ioana", accuracy: 0.84, perDay: 26 },
    { name: "Matei", accuracy: 0.71, perDay: 18 },
    { name: "Sara", accuracy: 0.77, perDay: 9 },
  ];
  // bio din plin, mate mai puțin
  const plan = [
    { subject: "bio", share: 1 },
    { subject: "mate", share: 0.4 },
  ].filter((p) => subjects().some((s) => s.id === p.subject && s.available));
  let seedN = 7;
  const rand = () => ((seedN = (seedN * 16807) % 2147483647) / 2147483647);
  const insUser = d.prepare(
    "INSERT INTO users (username, name, pass, is_admin, hue, is_demo, created_at) VALUES (?, ?, ?, 0, ?, 1, ?)",
  );
  const insAttempt = d.prepare(
    "INSERT INTO attempts (user_id, subject, question_id, chapter, correct, first_try, day, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  );
  const insWrong = d.prepare(
    "INSERT OR REPLACE INTO wrong (user_id, subject, question_id, chapter, streak, last_day) VALUES (?, ?, ?, ?, 0, NULL)",
  );
  const delWrong = d.prepare("DELETE FROM wrong WHERE user_id = ? AND question_id = ?");
  d.exec("BEGIN");
  people.forEach((p, i) => {
    // parolă aleatoare, nefolosită: conturile demo nu sunt pentru autentificare
    const id = Number(
      insUser.run(`demo-${p.name.toLowerCase()}`, p.name, hashPassword(crypto.randomUUID()), HUES[i + 1], Date.now())
        .lastInsertRowid,
    );
    for (const { subject, share } of plan) {
      const { questions } = bank(subject);
      const seen = new Set<string>();
      for (let day = 12; day >= 0; day--) {
        const count = Math.round(p.perDay * share * (0.4 + rand() * 1.2));
        for (let k = 0; k < count; k++) {
          const q = questions[Math.floor(rand() * questions.length)];
          const at = Date.now() - day * 86400000 - Math.floor(rand() * 8 * 3600000);
          const ok = rand() < p.accuracy;
          insAttempt.run(id, subject, q.id, q.chapter, ok ? 1 : 0, seen.has(q.id) ? 0 : 1, dayKey(new Date(at)), at);
          seen.add(q.id);
          if (ok) delWrong.run(id, q.id);
          else insWrong.run(id, subject, q.id, q.chapter);
        }
      }
    }
  });
  d.exec("COMMIT");
}
