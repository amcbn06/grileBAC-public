import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, randomBytes } from "node:crypto";
import { db } from "./db";
import { verifyPassword } from "./password";

export type User = { id: number; username: string; name: string; is_admin: number; hue: number };

const COOKIE = "bb_session";
const DAYS = 30;
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const row = db()
    .prepare(
      `SELECT u.id, u.username, u.name, u.is_admin, u.hue FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires > ?`,
    )
    .get(sha(token), Date.now()) as User | undefined;
  return row ?? null;
}

export async function requireUser(): Promise<User> {
  const u = await currentUser();
  if (!u) redirect("/login");
  return u;
}

export async function requireAdmin(): Promise<User> {
  const u = await requireUser();
  if (!u.is_admin) redirect("/");
  return u;
}

// Limită simplă de încercări: 8 pe 15 minute pentru fiecare nume de utilizator și fiecare IP.
const tries = new Map<string, number[]>();
function limited(key: string): boolean {
  const now = Date.now();
  const list = (tries.get(key) ?? []).filter((t) => now - t < 15 * 60000);
  tries.set(key, list);
  return list.length >= 8;
}
function note(key: string) {
  tries.get(key)?.push(Date.now()) ?? tries.set(key, [Date.now()]);
}

export type LoginResult = "ok" | "invalid" | "limited";

export async function logIn(username: string, password: string): Promise<LoginResult> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const keys = [`u:${username.toLowerCase()}`, `ip:${ip}`];
  if (keys.some(limited)) return "limited";
  const row = db()
    .prepare("SELECT id, pass, is_demo FROM users WHERE username = ?")
    .get(username) as { id: number; pass: string; is_demo: number } | undefined;
  if (!row || row.is_demo || !verifyPassword(password, row.pass)) {
    keys.forEach(note);
    return "invalid";
  }
  await startSession(row.id);
  return "ok";
}

export async function startSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  const expires = Date.now() + DAYS * 86400000;
  db().prepare("DELETE FROM sessions WHERE expires < ?").run(Date.now());
  db().prepare("INSERT INTO sessions (token_hash, user_id, expires) VALUES (?, ?, ?)").run(sha(token), userId, expires);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DAYS * 86400,
  });
}

/** Limită pe IP pentru înscrieri: cel mult 5 conturi create pe oră de pe aceeași adresă (greșelile nu se numără). */
const signups = new Map<string, number[]>();
async function clientIp() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
}
export async function signupAllowed(): Promise<boolean> {
  const list = (signups.get(await clientIp()) ?? []).filter((t) => Date.now() - t < 3600000);
  return list.length < 5;
}
export async function noteSignup() {
  const ip = await clientIp();
  signups.set(ip, [...(signups.get(ip) ?? []).filter((t) => Date.now() - t < 3600000), Date.now()]);
}

export async function logOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) db().prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha(token));
  jar.delete(COOKIE);
}

/** Pentru rutele API: cererile POST trebuie să vină de pe același site. */
export async function sameOrigin(): Promise<boolean> {
  const h = await headers();
  const origin = h.get("origin");
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
