import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { requireSubject } from "@/lib/subjects";
import { lesson } from "@/lib/lessons";
import { parse, type Block } from "@/components/lesson/parse";
import { Blocks } from "@/components/lesson/render";
import { SolutionsToggle } from "@/components/lesson/LessonControls";
import { Inline } from "@/components/lesson/Inline";
import { LessonLayout } from "@/components/lesson/LessonLayout";

type Heading = Extract<Block, { t: "h" }>;

function Toc({ heads }: { heads: Heading[] }) {
  return (
    <nav className="lec-toc" aria-label="Cuprinsul lecției">
      <h2>Cuprins</h2>
      <ol>
        {heads.map((h) => (
          <li key={h.id} className={h.level === 1 ? "part" : undefined}>
            <a href={`#${h.id}`}><Inline text={h.text} /></a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function LessonPage({ params }: { params: Promise<{ subject: string; lesson: string }> }) {
  const p = await params;
  const s = requireSubject(p.subject);
  const l = lesson(s.id, p.lesson);
  if (!l) notFound();
  await requireUser();
  const blocks = parse(l.body);
  const heads = blocks.filter((b): b is Heading => b.t === "h" && b.level <= 2);
  const pdf = `/${s.id}/resurse/${l.slug}/pdf`;
  return (
    <div className="lec-page">
      <p style={{ margin: 0 }}><Link href={`/${s.id}/resurse`} className="muted">← Resurse</Link></p>
      <p className="lec-eyebrow">{s.name} · fișă de pregătire</p>
      <h1 className="greeting" style={{ marginTop: 6 }}>{l.title}</h1>
      {l.subtitle && <p className="lede">{l.subtitle}</p>}
      <div className="lec-actions">
        {l.pdf && <a className="btn primary" href={`${pdf}?download=1`}>Descarcă PDF</a>}
        {l.pdf && <a className="btn" href={pdf} target="_blank" rel="noopener noreferrer">Deschide PDF</a>}
        <SolutionsToggle />
      </div>
      <details className="lec-toc-m">
        <summary>Cuprins</summary>
        <Toc heads={heads} />
      </details>
      <LessonLayout toc={<Toc heads={heads} />}>
        <Blocks blocks={blocks} ctx={{ subject: s.id, slug: l.slug, figures: l.figures }} />
      </LessonLayout>
    </div>
  );
}
