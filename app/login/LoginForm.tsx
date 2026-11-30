"use client";
import { useActionState } from "react";
import { loginAction } from "@/app/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="username">Nume de utilizator</label>
        <input id="username" name="username" className="input" autoComplete="username" autoCapitalize="none" required />
      </div>
      <div className="field">
        <label htmlFor="password">Parolă</label>
        <input id="password" name="password" type="password" className="input" autoComplete="current-password" required />
      </div>
      {state?.error && <p className="msg err" role="alert">{state.error}</p>}
      <button className="btn primary" type="submit" disabled={pending}>{pending ? "Se verifică…" : "Intră"}</button>
    </form>
  );
}
