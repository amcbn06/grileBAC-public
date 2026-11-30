"use client";
import { useActionState } from "react";
import { signupAction } from "@/app/actions";

export function SignupForm({ needsCode }: { needsCode: boolean }) {
  const [state, action, pending] = useActionState(signupAction, undefined);
  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="name">Nume afișat</label>
        <input id="name" name="name" className="input" maxLength={40} autoComplete="nickname" placeholder="ex. Andrei" required />
      </div>
      <div className="field">
        <label htmlFor="username">Nume de utilizator</label>
        <input
          id="username"
          name="username"
          className="input"
          autoComplete="username"
          autoCapitalize="none"
          pattern="[a-zA-Z0-9._\-]{3,24}"
          aria-describedby="username-rule"
          required
        />
        <span id="username-rule" className="muted" style={{ fontSize: 13 }}>3–24 caractere: litere, cifre, . _ -</span>
      </div>
      <div className="field">
        <label htmlFor="password">Parolă</label>
        <input id="password" name="password" type="password" className="input" autoComplete="new-password" minLength={8} aria-describedby="pw-rule" required />
        <span id="pw-rule" className="muted" style={{ fontSize: 13 }}>Cel puțin 8 caractere</span>
      </div>
      <div className="field">
        <label htmlFor="password2">Parola, încă o dată</label>
        <input id="password2" name="password2" type="password" className="input" autoComplete="new-password" minLength={8} required />
      </div>
      {needsCode && (
        <div className="field">
          <label htmlFor="code">Cod de înscriere</label>
          <input id="code" name="code" className="input" autoComplete="off" aria-describedby="code-rule" required />
          <span id="code-rule" className="muted" style={{ fontSize: 13 }}>Îl primești de la administratorul grupului</span>
        </div>
      )}
      {state?.error && <p className="msg err" role="alert">{state.error}</p>}
      <button className="btn primary" type="submit" disabled={pending}>{pending ? "Se creează…" : "Creează contul"}</button>
    </form>
  );
}
