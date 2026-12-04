import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { bank } from "@/lib/bank";
import { history } from "@/lib/exam";
import { nr } from "@/lib/format";

const when = new Intl.DateTimeFormat("ro-RO", { timeZone: "Europe/Bucharest", day: "numeric", month: "short" });
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default async function ExamListPage() {
  const user = await requireUser();
  const { sessions } = bank("bio");
  const past = history(user.id, "bio", 50);
  const best = new Map<string, { points: number; max: number }>();
  for (const e of past) {
    const b = best.get(e.session_key);
    if (!b || e.points > b.points) best.set(e.session_key, { points: e.points, max: e.max });
  }
  const years = [...new Set(sessions.map((s) => s.year))].sort((a, b) => b - a);
  return (
    <div className="column">
      <h1 className="title">Examen: Subiectul I</h1>
      <p className="lede">
        O variantă oficială întreagă, cu itemii C (5 grile) și D (3 afirmații adevărat/fals), notată ca la BAC: 2p pe
        răspuns și 2p pe fiecare corectură. Itemii A și B nu sunt incluși, deci maximul e 20 de puncte, nu 30.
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
                    <Link key={s.key} href={`/examen/${s.key}`} className="row">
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
              <Link className="btn primary block" href="/examen/start">Variantă aleatoare</Link>
              <p className="hint">Alege una pe care n-ai dat-o încă</p>
            </div>
          </section>
          <section className="panel" aria-labelledby="h-hist">
            <div className="panel-head"><h2 id="h-hist">Ultimele examene</h2></div>
            <div className="rows">
              {past.length === 0 && <p className="empty-note">Încă niciun examen.</p>}
              {past.slice(0, 8).map((e) => (
                <Link key={e.id} href={`/examen/${e.session_key}`} className="row">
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
