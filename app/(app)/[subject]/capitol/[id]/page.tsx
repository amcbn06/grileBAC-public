import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { bank } from "@/lib/bank";
import { chapterProgress } from "@/lib/practice";
import { resetChapterAction } from "@/app/actions";
import { Strip, StripLegend } from "@/components/Strip";
import { classLabel, nr } from "@/lib/format";
import { requireSubject } from "@/lib/subjects";

function sourceLine(subject: string, chapter: string, total: number) {
  if (!total) return "Încă nu are grile.";
  const qs = bank(subject).byChapter.get(chapter) ?? [];
  const official = qs.filter((q) => q.source.kind === "official").length;
  const book = qs.filter((q) => q.source.kind === "book").length;
  if (book) {
    const rest = total - book - official;
    return `${nr(book, "problemă din culegere", "probleme din culegere")}${official ? ` și ${nr(official, "grilă din chestionarele oficiale", "grile din chestionarele oficiale")}` : ""}${rest ? ` și ${nr(rest, "generată", "generate")}` : ""}.`;
  }
  if (official === total) return `${nr(total, "grilă", "grile")} din subiectele oficiale.`;
  if (official === 0) return `${nr(total, "problemă generată", "probleme generate")}, în stilul Subiectului al II-lea.`;
  return `${nr(official, "grilă oficială", "grile oficiale")} și ${nr(total - official, "generată", "generate")}.`;
}

export default async function ChapterPage({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string; id: string }>;
  searchParams: Promise<{ resetat?: string }>;
}) {
  const { subject, id } = await params;
  const sub = requireSubject(subject).id;
  const base = `/${sub}`;
  const { resetat } = await searchParams;
  const user = await requireUser();
  const chapter = bank(sub).chapterById.get(id);
  if (!chapter) notFound();
  const p = chapterProgress(user.id, sub).find((c) => c.id === id)!;
  const unseen = p.total - p.seen;

  return (
    <div className="column">
      <p style={{ margin: 0 }}><Link href={base} className="muted">← Acasă</Link></p>
      <h1 className="title">{chapter.name}</h1>
      <p className="lede">
        {classLabel(chapter.class)}{chapter.group ? `, ${chapter.group.toLowerCase()}` : ""}.{" "}
        {sourceLine(sub, id, p.total)}
      </p>
      {resetat && <p className="notice">Capitolul a fost resetat. Clasamentul păstrează răspunsurile date până acum.</p>}

      {p.total === 0 ? (
        <div className="grid">
          <section className="panel s12">
            <h2 className="section-h">Grilele vin în curând</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              La BAC, acest capitol apare doar în problemele de la Subiectul al II-lea, nu printre grile. Urmează grile
              scrise pe baza programei.
            </p>
          </section>
        </div>
      ) : (
        <>
          <div className="grid">
            <div className="panel tile s3">
              <span className="label">Corecte</span>
              <span className="value num" style={{ color: "var(--accent)" }}>{p.ok}</span>
              <span className="cap">din {p.total}</span>
            </div>
            <div className={`panel tile s3${p.wrong ? " alert" : ""}`}>
              <span className="label">De recuperat</span>
              <span className="value num">{p.wrong}</span>
              <span className="cap">{p.wrong ? <Link href={`${base}/exersare?mode=wrong&c=${id}`}>Reia greșelile</Link> : "Niciuna"}</span>
            </div>
            <div className="panel tile s3">
              <span className="label">Nevăzute</span>
              <span className="value num">{unseen}</span>
              <span className="cap">{unseen ? "Exersarea le arată întâi pe acestea" : "Le-ai văzut pe toate"}</span>
            </div>
            <div className="panel tile s3" style={{ justifyContent: "center", gap: 8 }}>
              <Link className="btn primary block" href={`${base}/exersare?mode=chapter&c=${id}`}>Exersează capitolul</Link>
              {p.wrong > 0 && (
                <Link className="btn block" href={`${base}/exersare?mode=wrong&c=${id}`}>
                  Reia greșelile <span className="num">{p.wrong}</span>
                </Link>
              )}
            </div>
          </div>

          <div className="grid">
            <section className="panel s12" aria-labelledby="h-strip">
              <div className="panel-head"><h2 id="h-strip">Fiecare grilă din capitol</h2></div>
              <Strip cells={p.cells} big />
              <StripLegend />
            </section>
          </div>
        </>
      )}

      <div className="grid top">
        <section className="panel s8" aria-labelledby="h-top">
          <div className="panel-head"><h2 id="h-top">Ce cuprinde, după programă</h2></div>
          <ul className="topics">
            {chapter.topics.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>
        <section className="panel s4" aria-labelledby="h-reset">
          <div className="panel-head"><h2 id="h-reset">Resetare</h2></div>
          <p className="muted" style={{ marginTop: 0 }}>
            Șterge progresul și greșelile din acest capitol, ca să-l iei de la capăt. Clasamentul nu se schimbă.
          </p>
          <details className="danger">
            <summary>Resetează capitolul</summary>
            <form action={resetChapterAction}>
              <input type="hidden" name="subject" value={sub} />
              <input type="hidden" name="chapter" value={id} />
              <button className="btn danger" type="submit" disabled={p.seen === 0}>
                Da, resetează {chapter.name}
              </button>
            </form>
          </details>
        </section>
      </div>
    </div>
  );
}
