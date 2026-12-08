import { db, HUES } from "./db";
import { hashPassword } from "./password";

export const USERNAME_RULE = "3–24 caractere: litere mici, cifre, . _ -";

/** Schimbă numele de utilizator; progresul e legat de id, nu de nume, deci rămâne neatins. */
export function renameUser(id: number, rawUsername: string): { ok: string } | { error: string } {
  const username = rawUsername.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,24}$/.test(username)) return { error: `Numele de utilizator: ${USERNAME_RULE}.` };
  const d = db();
  if (d.prepare("SELECT 1 FROM users WHERE username = ? AND id <> ?").get(username, id)) return { error: "Există deja un cont cu acest nume." };
  d.prepare("UPDATE users SET username = ? WHERE id = ?").run(username, id);
  return { ok: username };
}

/** Creează un cont nou; folosit de administrator și de înscriere. */
export function createUser(rawUsername: string, rawName: string, password: string): { id: number } | { error: string } {
  const username = rawUsername.trim().toLowerCase();
  const name = rawName.trim().slice(0, 40) || username;
  if (!/^[a-z0-9._-]{3,24}$/.test(username)) return { error: `Numele de utilizator: ${USERNAME_RULE}.` };
  if (password.length < 8) return { error: "Parola trebuie să aibă cel puțin 8 caractere." };
  const d = db();
  if (d.prepare("SELECT 1 FROM users WHERE username = ?").get(username)) return { error: "Există deja un cont cu acest nume." };
  const used = new Set((d.prepare("SELECT hue FROM users").all() as { hue: number }[]).map((r) => r.hue));
  const hue = HUES.find((h) => !used.has(h)) ?? HUES[used.size % HUES.length];
  const id = Number(
    d.prepare("INSERT INTO users (username, name, pass, hue, created_at) VALUES (?, ?, ?, ?, ?)").run(
      username, name, hashPassword(password), hue, Date.now(),
    ).lastInsertRowid,
  );
  return { id };
}

/** Înscrierea liberă: oprită cu SIGNUP_DISABLED=1, cu cod dacă e setat SIGNUP_CODE, plafonată la MAX_USERS conturi. */
export function signupConfig() {
  return {
    enabled: process.env.SIGNUP_DISABLED !== "1",
    needsCode: !!process.env.SIGNUP_CODE,
    maxUsers: Number(process.env.MAX_USERS) || 40,
  };
}
