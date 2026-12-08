import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { requireSubject } from "@/lib/subjects";
import { lessons } from "@/lib/lessons";

export default async function ResursePage({ params }: { params: Promise<{ subject: string }> }) {
  const s = requireSubject((await params).subject);
  const list = lessons(s.id);
  if (!list.length) notFound();
  await requireUser();
  return (
    <div className="column">
      <p style={{ margin: 0 }}><Link href={`/${s.id}`} className="muted">← Acasă</Link></p>
      <h1 className="title">Resurse</h1>
      <p className="lede" style={{ marginBottom: 24 }}>
        Lecții pentru {s.name.toLowerCase()}, cu exemple de tip subiect. Fiecare are o pagină interactivă, cu explicații și rezolvări care se deschid, grile și demonstrații pas cu pas, și fișierul PDF de descărcat.
      </p>
      <div className="rows" style={{ gap: 10 }}>
        {list.map((l) => (
          <Link key={l.slug} href={`/${s.id}/resurse/${l.slug}`} className="lec-card">
            <h2>{l.title}</h2>
            {l.subtitle && <p style={{ color: "var(--text)" }}>{l.subtitle}</p>}
            {l.summary && <p>{l.summary}</p>}
            <span className="tags">
              <span className="tag">pagină interactivă</span>
              {l.pdf && <span className="tag">PDF</span>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
