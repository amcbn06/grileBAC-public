import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { leaderboard } from "@/lib/practice";
import { Avatar } from "@/components/Avatar";
import { nr } from "@/lib/format";
import { requireSubject } from "@/lib/subjects";

export default async function LeaderboardPage({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string }>;
  searchParams: Promise<{ p?: string }>;
}) {
  const s = requireSubject((await params).subject);
  const user = await requireUser();
  const period = (await searchParams).p === "tot" ? "all" : "week";
  const rows = leaderboard(s.id, period);
  const leader = rows[0];
  return (
    <div className="column">
      <h1 className="title">Clasament: {s.name}</h1>
      <p className="lede">
        {leader && leader.ok > 0 ? (
          <><b>{leader.id === user.id ? "Tu ești" : `${leader.name} e`} pe primul loc</b> {period === "week" ? "săptămâna asta" : "de la început"}, cu {nr(leader.ok, "grilă corectă", "grile corecte")} din prima.</>
        ) : (
          <>Nimeni n-a răspuns încă {period === "week" ? "săptămâna asta" : ""}.</>
        )}{" "}
        Se numără doar prima încercare la fiecare grilă, deci reîncercările nu urcă pe nimeni.
      </p>
      <nav className="tabs" aria-label="Perioada">
        <Link href={`/${s.id}/clasament`} aria-current={period === "week" ? "page" : undefined}>Săptămâna asta</Link>
        <Link href={`/${s.id}/clasament?p=tot`} aria-current={period === "all" ? "page" : undefined}>De la început</Link>
      </nav>
      <div className="grid" style={{ marginTop: 20 }}>
        <section className="panel s12" aria-label="Clasament">
          <table className="board">
            <thead>
              <tr>
                <th className="rank">Loc</th>
                <th>Elev</th>
                <th className="n">Corecte din prima</th>
                <th className="n">Grile încercate</th>
                <th className="n">Precizie</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id} className={r.id === user.id ? "me" : undefined}>
                  <td className="rank">{i + 1}</td>
                  <td>
                    <span className="who">
                      <Avatar name={r.name} hue={r.hue} />
                      {r.name}{r.id === user.id && <span className="muted">(tu)</span>}
                    </span>
                  </td>
                  <td className="n">{r.ok}</td>
                  <td className="n">{r.n}</td>
                  <td className="n">{r.n ? `${Math.round((100 * r.ok) / r.n)}%` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
