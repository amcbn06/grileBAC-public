import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { requireSubject } from "@/lib/subjects";
import { Flashcards } from "./Flashcards";

export default async function FormulePage({ params }: { params: Promise<{ subject: string }> }) {
  const s = requireSubject((await params).subject);
  if (!s.cards) notFound();
  await requireUser();
  return (
    <div className="column">
      <p style={{ margin: 0 }}><Link href={`/${s.id}`} className="muted">← Acasă</Link></p>
      <h1 className="title">Formule</h1>
      <p className="lede" style={{ marginBottom: 20 }}>
        Cardurile cu formulele de care ai nevoie la {s.name.toLowerCase()}. Gândește-te la formulă, întoarce cardul și spune dacă o știai.
      </p>
      <Flashcards subject={s.id} />
    </div>
  );
}
