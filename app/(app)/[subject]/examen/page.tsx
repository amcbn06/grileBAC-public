import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { bank } from "@/lib/bank";
import { history } from "@/lib/exam";
import { examIntro, nr } from "@/lib/format";
import { requireSubject } from "@/lib/subjects";

const when = new Intl.DateTimeFormat("ro-RO", { timeZone: "Europe/Bucharest", day: "numeric", month: "short" });
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default async function ExamListPage({ params }: { params: Promise<{ subject: string }> }) {
  const s = requireSubject((await params).subject);
  const base = `/${s.id}/examen`;
  const user = await requireUser();
  const { sessions } = bank(s.id);
  const past = history(user.id, s.id, 50);
  const best = new Map<string, { points: number; max: number }>();
  for (const e of past) {
    const b = best.get(e.session_key);
    if (!b || e.points > b.points) best.set(e.session_key, { points: e.points, max: e.max });
  }
  const years = [...new Set(sessions.map((s) => s.year))].sort((a, b) => b - a);
  return (
    <div className="column">
      <h1 className="title">Examen: {s.exam?.title ?? "Subiectul I"}</h1>
      <p className="lede">
        {examIntro(s.id)}
      </p>
      <div className="grid top">
        <section className="panel s8" aria-labelledby="h-var">
          <div className="panel-head">
            <h2 id="h-var">Variante<span className="chip num">{sessions.length}</span></h2>
            <span className="muted" style={{ fontSize: 13 }}>{best.size ? `ai dat ${nr(best.size, "variantă", "variante")}` : "niciuna dată încă"}</span>
          </div>
          {years.map((y) => (
            <div key={y}>
              <p className="group-label">{y}</p>
              <div className="exam-grid">
                {sessions.filter((s) => s.year === y).map((s) => {
                  const b = best.get(s.key);
                  return (
                    <Link key={s.key} href={`${base}/${s.key}`} className="row">
                      <span className="grow">{s.label.replace(`BAC ${y}, `, "")}</span>
                      <span className="right num muted">{b ? `${b.points}/${b.max}` : "—"}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
        <div className="stack s4 first-on-phone">
          <section className="panel" aria-labelledby="h-start">
            <div className="panel-head"><h2 id="h-start">Începe</h2></div>
            <div className="actions">
              <Link className="btn primary block" href={`${base}/start`}>Variantă aleatoare</Link>
              <p className="hint">Alege una pe care n-ai dat-o încă</p>
            </div>
          </section>
          <section className="panel" aria-labelledby="h-hist">
            <div className="panel-head"><h2 id="h-hist">Ultimele examene</h2></div>
            <div className="rows">
              {past.length === 0 && <p className="empty-note">Încă niciun examen.</p>}
              {past.slice(0, 8).map((e) => (
                <Link key={e.id} href={`${base}/${e.session_key}`} className="row">
                  <span className="grow">{e.label.replace("BAC ", "")}<br /><span className="muted" style={{ fontSize: 13 }}>{when.format(e.at)} · {mmss(e.seconds)}</span></span>
                  <span className="right num"><b style={{ fontWeight: 500 }}>{e.points}</b><span className="muted">/{e.max}</span></span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
