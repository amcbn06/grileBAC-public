import Link from "next/link";
import { redirect } from "next/navigation";
import { signupConfig } from "@/lib/users";
import { currentUser } from "@/lib/auth";
import { bank } from "@/lib/bank";
import { subjects } from "@/lib/subjects";
import { Mark } from "@/components/Mark";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  if (await currentUser()) redirect("/");
  const subs = subjects().filter((s) => s.available);
  const questions = subs.flatMap((s) => bank(s.id).questions);
  // anul vine din sursă, nu din id (la informatică id-ul începe cu „inf-”)
  const years = subs
    .filter((s) => s.group === "bac")
    .flatMap((s) => bank(s.id).questions)
    .flatMap((q) => (q.source.kind === "official" && q.source.year ? [q.source.year] : []));
  return (
    <div className="login">
      <section className="login-art">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Mark />
          <span className="brand-name">grileBAC</span>
        </div>
        <p className="greeting">Grilă cu grilă, până la BAC.</p>
        <div>
          <p className="lede">
            Grile din subiectele oficiale de BAC la biologie (anatomie și fiziologie umană, genetică, ecologie umană),
            matematică și informatică, pe capitole, cu greșelile tale puse deoparte până le recuperezi.
          </p>
          <div className="facts" style={{ marginTop: 28 }}>
            <div><b className="num">{questions.length}</b>grile</div>
            <div><b className="num">{Math.min(...years)}–{Math.max(...years)}</b>subiecte oficiale</div>
            <div><b className="num">{subs.length}</b>materii</div>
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
