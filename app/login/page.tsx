import Link from "next/link";
import { redirect } from "next/navigation";
import { signupConfig } from "@/lib/users";
import { currentUser } from "@/lib/auth";
import { bank } from "@/lib/bank";
import { Mark } from "@/components/Mark";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  if (await currentUser()) redirect("/");
  const { questions, chapters } = bank("bio");
  const years = questions.flatMap((q) => (q.source.kind === "official" ? [Number(q.id.slice(0, 4))] : []));
  const filled = chapters.filter((c) => questions.some((q) => q.chapter === c.id)).length;
  return (
    <div className="login">
      <section className="login-art">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Mark />
          <span className="brand-name">bioBAC</span>
        </div>
        <p className="greeting">Anatomie, grilă cu grilă.</p>
        <div>
          <p className="lede">
            Grilele din subiectele oficiale de BAC la anatomie și fiziologie umană, genetică și ecologie umană, pe
            capitole, cu greșelile tale puse deoparte până le recuperezi.
          </p>
          <div className="facts" style={{ marginTop: 28 }}>
            <div><b className="num">{questions.length}</b>grile</div>
            <div><b className="num">{Math.min(...years)}–{Math.max(...years)}</b>subiecte oficiale</div>
            <div><b className="num">{filled} din {chapters.length}</b>capitole acoperite</div>
          </div>
        </div>
      </section>
      <section className="login-form">
        <h1>Intră în cont</h1>
        <LoginForm />
        {signupConfig().enabled && (
          <p className="muted" style={{ marginTop: 20 }}>
            Nu ai cont? <Link href="/inregistrare">Creează unul</Link>
          </p>
        )}
      </section>
    </div>
  );
}
