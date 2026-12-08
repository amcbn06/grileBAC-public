"use server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { logIn, logOut, noteSignup, requireAdmin, requireUser, signupAllowed, startSession } from "@/lib/auth";
import { createUser, renameUser, signupConfig } from "@/lib/users";
import { timingSafeEqual } from "node:crypto";
import { bank } from "@/lib/bank";
import { subject } from "@/lib/subjects";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { resetChapter } from "@/lib/practice";

export type FormState = { error?: string; ok?: string } | undefined;

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function loginAction(_: FormState, f: FormData): Promise<FormState> {
  const r = await logIn(str(f, "username"), String(f.get("password") ?? ""));
  if (r === "limited") return { error: "Prea multe încercări. Mai încearcă peste 15 minute." };
  if (r === "invalid") return { error: "Numele de utilizator sau parola nu se potrivesc." };
  redirect("/");
}

export async function logoutAction() {
  await logOut();
  redirect("/login");
}

export async function resetChapterAction(f: FormData) {
  const user = await requireUser();
  const s = subject(str(f, "subject"));
  if (!s) redirect("/");
  const chapter = str(f, "chapter");
  if (!bank(s.id).chapterById.has(chapter)) redirect(`/${s.id}`);
  resetChapter(user.id, s.id, chapter);
  revalidatePath("/", "layout");
  redirect(`/${s.id}/capitol/${chapter}?resetat=1`);
}

export async function profileAction(_: FormState, f: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = str(f, "name").slice(0, 40);
  if (!name) return { error: "Numele afișat nu poate fi gol." };
  db().prepare("UPDATE users SET name = ? WHERE id = ?").run(name, user.id);
  revalidatePath("/", "layout");
  return { ok: "Numele a fost salvat." };
}

export async function usernameAction(_: FormState, f: FormData): Promise<FormState> {
  const user = await requireUser();
  const row = db().prepare("SELECT pass FROM users WHERE id = ?").get(user.id) as { pass: string };
  if (!verifyPassword(String(f.get("current") ?? ""), row.pass)) return { error: "Parola nu e corectă." };
  const r = renameUser(user.id, str(f, "username"));
  if ("error" in r) return r;
  revalidatePath("/", "layout");
  return { ok: `Numele de utilizator este acum „${r.ok}”. Data viitoare intri cu el.` };
}

export async function passwordAction(_: FormState, f: FormData): Promise<FormState> {
  const user = await requireUser();
  const current = String(f.get("current") ?? "");
  const next = String(f.get("next") ?? "");
  const row = db().prepare("SELECT pass FROM users WHERE id = ?").get(user.id) as { pass: string };
  if (!verifyPassword(current, row.pass)) return { error: "Parola actuală nu e corectă." };
  if (next.length < 8) return { error: "Parola nouă trebuie să aibă cel puțin 8 caractere." };
  db().prepare("UPDATE users SET pass = ? WHERE id = ?").run(hashPassword(next), user.id);
  return { ok: "Parola a fost schimbată." };
}

export async function createUserAction(_: FormState, f: FormData): Promise<FormState> {
  await requireAdmin();
  const r = createUser(str(f, "username"), str(f, "name"), String(f.get("password") ?? ""));
  if ("error" in r) return { error: r.error };
  revalidatePath("/cont");
  return { ok: `Contul „${str(f, "username").toLowerCase()}” a fost creat.` };
}

export async function resetPasswordAction(_: FormState, f: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(f.get("id"));
  const password = String(f.get("password") ?? "");
  if (password.length < 8) return { error: "Parola trebuie să aibă cel puțin 8 caractere." };
  db().prepare("UPDATE users SET pass = ? WHERE id = ? AND is_demo = 0").run(hashPassword(password), id);
  db().prepare("DELETE FROM sessions WHERE user_id = ?").run(id);
  return { ok: "Parola a fost resetată." };
}

export async function deleteUserAction(f: FormData) {
  const admin = await requireAdmin();
  const id = Number(f.get("id"));
  if (id !== admin.id) db().prepare("DELETE FROM users WHERE id = ?").run(id);
  revalidatePath("/", "layout");
  redirect("/cont");
}

export async function themeAction(f: FormData) {
  await requireUser();
  const theme = String(f.get("theme") ?? "");
  const jar = await cookies();
  if (theme === "light" || theme === "dark") {
    jar.set("theme", theme, { path: "/", maxAge: 365 * 86400, sameSite: "lax", httpOnly: true });
  } else {
    jar.delete("theme");
  }
  revalidatePath("/", "layout");
}

export async function signupAction(_: FormState, f: FormData): Promise<FormState> {
  const cfg = signupConfig();
  if (!cfg.enabled) return { error: "Înscrierea e închisă. Cere un cont administratorului." };
  if (cfg.needsCode) {
    const given = Buffer.from(str(f, "code"));
    const expected = Buffer.from(process.env.SIGNUP_CODE ?? "");
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) return { error: "Codul de înscriere nu e corect." };
  }
  if (String(f.get("password") ?? "") !== String(f.get("password2") ?? "")) return { error: "Parolele nu coincid." };
  const { n } = db().prepare("SELECT COUNT(*) AS n FROM users WHERE is_demo = 0").get() as { n: number };
  if (n >= cfg.maxUsers) return { error: "S-a atins numărul maxim de conturi. Cere unul administratorului." };
  if (!(await signupAllowed())) return { error: "Prea multe conturi create de pe această rețea. Mai încearcă peste o oră." };
  const r = createUser(str(f, "username"), str(f, "name"), String(f.get("password") ?? ""));
  if ("error" in r) return { error: r.error };
  await noteSignup();
  await startSession(r.id);
  redirect("/");
}
