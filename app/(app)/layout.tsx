import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { logoutAction } from "@/app/actions";
import { Mark } from "@/components/Mark";
import { Avatar } from "@/components/Avatar";
import { SideNav, TopNav } from "@/components/Nav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const { n } = db().prepare("SELECT COUNT(*) AS n FROM wrong WHERE user_id = ?").get(user.id) as { n: number };
  return (
    <div className="shell">
      <aside className="side">
        <Link href="/" className="brand">
          <Mark />
          <span className="brand-name">
            bioBAC<span className="brand-scope">Anatomie · XI–XII</span>
          </span>
        </Link>
        <SideNav wrongCount={n} />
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
        <Link href="/" className="brand" aria-label="bioBAC, acasă">
          <Mark size={22} />
          <span className="brand-name">bioBAC</span>
        </Link>
        <TopNav />
      </header>
      <main className="canvas">{children}</main>
    </div>
  );
}
