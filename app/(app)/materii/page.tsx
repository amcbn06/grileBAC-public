import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { chapterProgress } from "@/lib/practice";
import { subjects } from "@/lib/subjects";
import { nr } from "@/lib/format";

const GROUPS = [
  { id: "bac", name: "Bacalaureat" },
  { id: "admitere", name: "Admitere" },
] as const;

export default async function SubjectsPage() {
  const user = await requireUser();
  return (
    <div className="column">
      <h1 className="greeting">Alege materia.</h1>
      {GROUPS.map((g) => {
        const list = subjects().filter((s) => s.group === g.id);
        if (!list.length) return null;
        return (
          <section key={g.id} className="column" aria-labelledby={`g-${g.id}`}>
            <h2 id={`g-${g.id}`} className="subject-group">{g.name}</h2>
            <div className="grid">
              {list.map((s) => {
                if (!s.available) {
                  return (
                    <div key={s.id} className="panel tile s6 subject-card soon" aria-disabled="true">
                      <span className="label">{s.scope}</span>
                      <span className="value">{s.name}</span>
                      <span className="cap">Încă nu are grile.</span>
                    </div>
                  );
                }
                const p = chapterProgress(user.id, s.id);
                const total = p.reduce((a, c) => a + c.total, 0);
                const seen = p.reduce((a, c) => a + c.seen, 0);
                const wrong = p.reduce((a, c) => a + c.wrong, 0);
                return (
                  <Link key={s.id} href={`/${s.id}`} className="panel tile s6 subject-card">
                    <span className="label">{s.scope}</span>
                    <span className="value">{s.name}</span>
                    <span className="cap">
                      {seen} rezolvate din {total}
                      {wrong > 0 && <> · <span style={{ color: "var(--negative)" }}>{nr(wrong, "grilă", "grile")} de recuperat</span></>}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
