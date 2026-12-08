"use client";
import { useActionState } from "react";
import { createUserAction, passwordAction, profileAction, resetPasswordAction, usernameAction, type FormState } from "@/app/actions";

function Msg({ state }: { state: FormState }) {
  if (state?.error) return <p className="msg err" role="alert">{state.error}</p>;
  if (state?.ok) return <p className="msg ok" role="status">{state.ok}</p>;
  return null;
}

export function ProfileForm({ name }: { name: string }) {
  const [state, action, pending] = useActionState(profileAction, undefined);
  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="name">Nume</label>
        <input id="name" name="name" className="input" defaultValue={name} maxLength={40} required />
      </div>
      <Msg state={state} />
      <div><button className="btn primary" disabled={pending}>Salvează</button></div>
    </form>
  );
}

export function UsernameForm({ username }: { username: string }) {
  const [state, action, pending] = useActionState(usernameAction, undefined);
  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="uname">Nume de utilizator</label>
        <input id="uname" name="username" className="input" defaultValue={username} autoCapitalize="none" autoComplete="username" minLength={3} maxLength={24} pattern="[A-Za-z0-9._\-]{3,24}" title="3–24 caractere: litere, cifre, . _ -" required />
      </div>
      <div className="field">
        <label htmlFor="uname-pass">Parola, ca să confirmi</label>
        <input id="uname-pass" name="current" type="password" className="input" autoComplete="current-password" required />
      </div>
      <Msg state={state} />
      <div><button className="btn primary" disabled={pending}>Schimbă numele de utilizator</button></div>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(passwordAction, undefined);
  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="current">Parola actuală</label>
        <input id="current" name="current" type="password" className="input" autoComplete="current-password" required />
      </div>
      <div className="field">
        <label htmlFor="next">Parola nouă</label>
        <input id="next" name="next" type="password" className="input" autoComplete="new-password" minLength={8} required />
      </div>
      <Msg state={state} />
      <div><button className="btn primary" disabled={pending}>Schimbă parola</button></div>
    </form>
  );
}

export function CreateUserForm() {
  const [state, action, pending] = useActionState(createUserAction, undefined);
  return (
    <form action={action} className="form">
      <div className="form-row">
        <div className="field">
          <label htmlFor="nu-username">Nume de utilizator</label>
          <input id="nu-username" name="username" className="input" autoCapitalize="none" required />
        </div>
        <div className="field">
          <label htmlFor="nu-name">Nume afișat</label>
          <input id="nu-name" name="name" className="input" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="nu-password">Parolă inițială</label>
        <input id="nu-password" name="password" type="text" className="input" minLength={8} autoComplete="off" required />
      </div>
      <Msg state={state} />
      <div><button className="btn primary" disabled={pending}>Creează contul</button></div>
    </form>
  );
}

export function ResetPasswordForm({ id }: { id: number }) {
  const [state, action, pending] = useActionState(resetPasswordAction, undefined);
  return (
    <form action={action} className="form-row">
      <input type="hidden" name="id" value={id} />
      <div className="field">
        <label htmlFor={`rp-${id}`}>Parolă nouă</label>
        <input id={`rp-${id}`} name="password" type="text" className="input" minLength={8} autoComplete="off" required />
      </div>
      <button className="btn" disabled={pending}>Resetează</button>
      <Msg state={state} />
    </form>
  );
}
