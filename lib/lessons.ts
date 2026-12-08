// Lecțiile unei materii: data/<materie>/lectii/<lecție>/{lectie.md, figuri.json, cod/*.cpp, lectie.pdf}. Formatul e descris în docs/LECTII.md.
import fs from "node:fs";
import path from "node:path";
import type { GraphSpec } from "@/components/lesson/Graph";

export type LessonMeta = { slug: string; title: string; subtitle: string; summary: string; order: number; pdf: boolean };
export type Lesson = LessonMeta & { body: string; figures: Record<string, GraphSpec> };

const SAFE = /^[a-z0-9][a-z0-9-]*$/;
const root = (subject: string) => path.join(process.cwd(), "data", subject, "lectii");
const g = globalThis as unknown as { __lessons?: Map<string, Lesson> };

function frontmatter(src: string): { meta: Record<string, string>; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(src);
  if (!m) return { meta: {}, body: src };
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: src.slice(m[0].length) };
}

/** O lecție, sau undefined dacă nu există. În producție se ține în memorie; la dezvoltare se citește de fiecare dată, ca să se vadă modificările. */
export function lesson(subject: string, slug: string): Lesson | undefined {
  if (!SAFE.test(subject) || !SAFE.test(slug)) return undefined;
  const cache = (g.__lessons ??= new Map());
  const id = `${subject}/${slug}`;
  if (process.env.NODE_ENV === "production" && cache.has(id)) return cache.get(id);
  const dir = path.join(root(subject), slug);
  let src: string;
  try {
    src = fs.readFileSync(path.join(dir, "lectie.md"), "utf8");
  } catch {
    return undefined;
  }
  const { meta, body } = frontmatter(src);
  let figures: Record<string, GraphSpec> = {};
  try {
    figures = JSON.parse(fs.readFileSync(path.join(dir, "figuri.json"), "utf8"));
  } catch {
    /* lecție fără figuri */
  }
  const l: Lesson = {
    slug,
    title: meta.title ?? slug,
    subtitle: meta.subtitle ?? "",
    summary: meta.summary ?? "",
    order: Number(meta.order) || 0,
    pdf: fs.existsSync(path.join(dir, "lectie.pdf")),
    body,
    figures,
  };
  cache.set(id, l);
  return l;
}

/** Lecțiile materiei, după câmpul `order`. */
export function lessons(subject: string): LessonMeta[] {
  if (!SAFE.test(subject)) return [];
  let dirs: string[] = [];
  try {
    dirs = fs.readdirSync(root(subject), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  } catch {
    return [];
  }
  return dirs
    .map((d) => lesson(subject, d))
    .filter((l): l is Lesson => !!l)
    .map(({ body: _b, figures: _f, ...meta }) => meta)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export const hasLessons = (subject: string) => lessons(subject).length > 0;

/** Un program din lecție (cod/<nume>), cu nume validat. */
export function lessonCode(subject: string, slug: string, name: string): string | null {
  if (!SAFE.test(subject) || !SAFE.test(slug) || !/^[\w-]+\.(cpp|c|txt)$/.test(name)) return null;
  try {
    return fs.readFileSync(path.join(root(subject), slug, "cod", name), "utf8").replace(/\s+$/, "");
  } catch {
    return null;
  }
}

export function lessonPdf(subject: string, slug: string): Buffer | null {
  if (!SAFE.test(subject) || !SAFE.test(slug)) return null;
  try {
    return fs.readFileSync(path.join(root(subject), slug, "lectie.pdf"));
  } catch {
    return null;
  }
}
