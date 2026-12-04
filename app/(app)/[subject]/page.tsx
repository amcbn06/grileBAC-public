import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { bank } from "@/lib/bank";
import { chapterProgress, leaderboard, summary } from "@/lib/practice";
import { Strip, StripLegend } from "@/components/Strip";
import { Avatar } from "@/components/Avatar";
import { bankSource, classLabel, nr } from "@/lib/format";
import { requireSubject } from "@/lib/subjects";

const dateFmt = new Intl.DateTimeFormat("ro-RO", { timeZone: "Europe/Bucharest", weekday: "long", day: "numeric", month: "long" });

export default async function Home({ params }: { params: Promise<{ subject: string }> }) {
  const sub = requireSubject((await params).subject).id;
  const base = `/${sub}`;
  const user = await requireUser();
  const progress = chapterProgress(user.id, sub);
  const s = summary(user.id, sub);
  const total = bank(sub).questions.length;
  const seen = progress.reduce((a, c) => a + c.seen, 0);
  const wrong = progress.reduce((a, c) => a + c.wrong, 0);
  const byWrong = progress.filter((c) => c.wrong > 0).sort((a, b) => b.wrong - a.wrong);
  const board = leaderboard(sub, "week").slice(0, 5);
  const firstName = user.name.split(" ")[0];
  const pct = s.firstN ? Math.round((100 * s.firstOk) / s.firstN) : null;
  const next = progress.find((c) => c.total > 0 && c.seen < c.total);

  let finding: React.ReactNode;
  if (seen === 0) finding = <>Ai <b>{nr(total, "grilă", "grile")}</b>, {bankSource(sub)}. Alege un capitol și începe.</>;
  else if (wrong > 0)
    finding = (
      <>
        Ai <b>{nr(wrong, "grilă", "grile")} de recuperat</b>, cele mai multe la {byWrong[0].name} ({byWrong[0].wrong}).
      </>
    );
  else finding = <>Nicio grilă de recuperat. Ai rezolvat {seen} din {total}.</>;

  const groups = [...new Set(progress.map((c) => c.cls))]
    .sort((a, b) => a - b)
    .map((cls) => ({ label: classLabel(cls), items: progress.filter((c) => c.cls === cls) }));

  return (
    <div className="column">
      <h1 className="greeting">Bună, {firstName}.</h1>
      <p className="lede">
        {finding} <span className="muted">Azi e {dateFmt.format(new Date())}.</span>
      </p>

      <div className="grid">
        <div className="panel tile s3">
          <span className="label">Rezolvate</span>
          <span className="value num">{seen}<small>din {total}</small></span>
          <span className="cap">{seen === 0 ? "Încă nimic, e normal." : `${seen * 100 < total ? "sub 1" : Math.round((100 * seen) / total)}% din banca de grile`}</span>
        </div>
        <div className="panel tile s3">
          <span className="label">Corecte din prima</span>
          <span className="value num">{pct === null ? "—" : `${pct}%`}</span>
          <span className="cap">{s.firstN ? `${s.firstOk} din ${nr(s.firstN, "grilă", "grile")}` : "Se calculează după primul răspuns"}</span>
        </div>
        <div className={`panel tile s3${wrong ? " alert" : ""}`}>
          <span className="label">De recuperat</span>
          <span className="value num">{wrong}</span>
          <span className="cap">{wrong ? <Link href={`${base}/exersare?mode=wrong`}>Reia greșelile</Link> : "Nimic de recuperat"}</span>
        </div>
        <div className="panel tile s3">
          <span className="label">Săptămâna asta</span>
          <span className="value num">{s.answeredWeek}</span>
          <span className="cap">
            {s.streakDays > 0 ? `răspunsuri; ${nr(s.streakDays, "zi", "zile")} la rând` : "răspunsuri de luni încoace"}
          </span>
        </div>
      </div>

      <div className="grid top">
        <section className="panel s8" aria-labelledby="h-cap">
          <div className="panel-head">
            <h2 id="h-cap">Capitole</h2>
            <span className="muted" style={{ fontSize: 13 }}>o celulă pe grilă</span>
          </div>
          <div className="chapters">
            {groups.map((g) => (
              <div key={g.label} className="chapters">
                <p className="group-label">{g.label}</p>
                {g.items.map((c) =>
                  c.total === 0 ? (
                    <Link key={c.id} href={`${base}/capitol/${c.id}`} className="chap empty">
                      <span className="name">{c.name}</span>
                      <span className="strip-note">Grilele vin în curând</span>
                      <span className="count">—</span>
                    </Link>
                  ) : (
                    <Link key={c.id} href={`${base}/capitol/${c.id}`} className="chap">
                      <span className="name">{c.name}</span>
                      <Strip cells={c.cells} />
                      <span className="count num"><b>{c.ok}</b> / {c.total}</span>
                    </Link>
                  ),
                )}
              </div>
            ))}
          </div>
          <StripLegend />
        </section>

        <div className="stack s4 first-on-phone">
          <section className="panel" aria-labelledby="h-ex">
            <div className="panel-head"><h2 id="h-ex">Exersează</h2></div>
            <div className="actions">
              {next && (
                <>
                  <Link className="btn primary block" href={`${base}/exersare?mode=chapter&c=${next.id}`}>
                    Continuă: {next.name}
                  </Link>
                  <p className="hint">{nr(next.total - next.seen, "grilă nevăzută", "grile nevăzute")} în capitol</p>
                </>
              )}
              <Link className="btn block" href={`${base}/exersare?mode=random`}>Toată materia</Link>
              <p className="hint">Grile amestecate din toate capitolele</p>
              <Link className="btn block" href={`${base}/exersare?mode=wrong`} aria-disabled={wrong === 0}>
                Grile de recuperat <span className="num">{wrong}</span>
              </Link>
              <p className="hint">Ies din listă după 2 răspunsuri corecte, în zile diferite</p>
            </div>
          </section>
          <section className="panel" aria-labelledby="h-wr">
            <div className="panel-head">
              <h2 id="h-wr">De recuperat, pe capitole<span className="chip num">{wrong}</span></h2>
              {wrong > 0 && <Link href={`${base}/exersare?mode=wrong`}>Reia toate</Link>}
            </div>
            <div className="rows">
              {byWrong.length === 0 && <p className="empty-note">Nicio grilă greșită. Când greșești una, apare aici.</p>}
              {byWrong.slice(0, 5).map((c) => (
                <Link key={c.id} href={`${base}/exersare?mode=wrong&c=${c.id}`} className="row">
                  <span className="grow">{c.name}</span>
                  <span className="right num" style={{ color: "var(--negative)" }}>{c.wrong}</span>
                </Link>
              ))}
            </div>
          </section>
          <section className="panel" aria-labelledby="h-lb">
            <div className="panel-head">
              <h2 id="h-lb">Clasamentul săptămânii</h2>
              <Link href={`${base}/clasament`}>Tot clasamentul</Link>
            </div>
            <div className="rows">
              {board.map((p, i) => (
                <div key={p.id} className={`row${p.id === user.id ? " me" : ""}`}>
                  <span className="muted num" style={{ width: 16 }}>{i + 1}</span>
                  <Avatar name={p.name} hue={p.hue} />
                  <span className="grow">{p.name}{p.id === user.id && <span className="muted"> (tu)</span>}</span>
                  <span className="right num">{p.ok} <span className="muted">corecte</span></span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
