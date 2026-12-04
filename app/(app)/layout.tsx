import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { subjects } from "@/lib/subjects";
import { logoutAction } from "@/app/actions";
import { Avatar } from "@/components/Avatar";
import { Brand, SideNav, TopNav } from "@/components/Nav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  // grilele de recuperat, pe materii: { bio: n, mate: m }
  const rows = db().prepare("SELECT subject, COUNT(*) AS n FROM wrong WHERE user_id = ? GROUP BY subject").all(user.id) as {
    subject: string;
    n: number;
  }[];
  const wrong = Object.fromEntries(rows.map((r) => [r.subject, r.n]));
  const nav = subjects()
    .filter((s) => s.available)
    .map((s) => ({ id: s.id, name: s.name, scope: s.scope, cards: s.cards }));
  return (
    <div className="shell">
      <aside className="side">
        <Brand subjects={nav} />
        <SideNav subjects={nav} wrong={wrong} />
        <div className="side-foot">
          <Avatar name={user.name} hue={user.hue} />
          <div className="who">
            <b>{user.name}</b>
            <form action={logoutAction}>
              <button className="linkbtn" type="submit">Ieși din cont</button>
            </form>
          </div>
        </div>
      </aside>
      <header className="topbar">
        <Brand subjects={nav} compact />
        <TopNav subjects={nav} wrong={wrong} />
      </header>
      <main className="canvas">{children}</main>
    </div>
  );
}
