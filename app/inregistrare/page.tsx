import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { signupConfig } from "@/lib/users";
import { Mark } from "@/components/Mark";
import { SignupForm } from "./SignupForm";

export default async function SignupPage() {
  if (await currentUser()) redirect("/");
  const cfg = signupConfig();
  return (
    <div className="login">
      <section className="login-art">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Mark />
          <span className="brand-name">grileBAC</span>
        </div>
        <p className="greeting">Un cont, progresul tău.</p>
        <p className="lede">
          Contul ține minte ce ai rezolvat la biologie și la matematică, grilele de recuperat și examenele date. Numele afișat apare în clasament.
        </p>
      </section>
      <section className="login-form">
        <h1>Creează cont</h1>
        {cfg.enabled ? (
          <SignupForm needsCode={cfg.needsCode} />
        ) : (
          <p className="muted">Înscrierea e închisă. Cere un cont administratorului grupului.</p>
        )}
        <p className="muted" style={{ marginTop: 20 }}>
          Ai deja cont? <Link href="/login">Intră</Link>
        </p>
      </section>
    </div>
  );
}
