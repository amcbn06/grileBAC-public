import { requireUser } from "@/lib/auth";
import { bank } from "@/lib/bank";
import type { Mode } from "@/lib/practice";
import { Practice } from "./Practice";

export default async function PracticePage({ searchParams }: { searchParams: Promise<{ mode?: string; c?: string }> }) {
  await requireUser();
  const sp = await searchParams;
  const mode: Mode = sp.mode === "chapter" || sp.mode === "wrong" ? sp.mode : "random";
  const chapter = sp.c && bank("bio").chapterById.has(sp.c) ? bank("bio").chapterById.get(sp.c)! : null;
  const effective: Mode = mode === "chapter" && !chapter ? "random" : mode;
  let title = "Toată materia";
  if (effective === "chapter") title = chapter!.name;
  if (effective === "wrong") title = chapter ? `Grile de recuperat: ${chapter.name}` : "Grile de recuperat";
  const back = chapter ? { href: `/capitol/${chapter.id}`, label: chapter.name } : { href: "/", label: "Acasă" };
  // cheia repornește sesiunea când se schimbă modul sau capitolul
  return <Practice subject="bio" key={`${effective}-${chapter?.id ?? ""}`} mode={effective} chapter={chapter?.id ?? null} title={title} back={back} />;
}
