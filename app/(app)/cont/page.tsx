import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { questionById } from "@/lib/bank";
import { deleteUserAction, logoutAction, themeAction } from "@/app/actions";
import { cookies } from "next/headers";
import { Avatar } from "@/components/Avatar";
import { nr } from "@/lib/format";
import { Rich } from "@/components/Rich";
import { CreateUserForm, PasswordForm, ProfileForm, ResetPasswordForm, UsernameForm } from "./forms";

const when = new Intl.DateTimeFormat("ro-RO", { timeZone: "Europe/Bucharest", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default async function AccountPage() {
  const user = await requireUser();
  const theme = (await cookies()).get("theme")?.value ?? "system";
  const users = user.is_admin
    ? (db().prepare("SELECT id, username, name, is_admin, hue, is_demo FROM users ORDER BY is_demo, id").all() as {
        id: number; username: string; name: string; is_admin: number; hue: number; is_demo: number;
      }[])
    : [];
  const reports = user.is_admin
    ? (db()
        .prepare("SELECT r.id, r.question_id, r.text, r.at, u.name FROM reports r LEFT JOIN users u ON u.id = r.user_id ORDER BY r.at DESC LIMIT 20")
        .all() as { id: number; question_id: string; text: string; at: number; name: string | null }[])
    : [];
  return (
    <div className="column">
      <h1 className="title">Cont</h1>
      <p className="lede">Conectat ca <b>{user.username}</b>{user.is_admin ? ", administrator" : ""}.</p>
      <div className="settings">
        <section className="setting">
          <div><h2>Nume afișat</h2><p>Apare în salut și în clasament.</p></div>
          <ProfileForm name={user.name} />
        </section>
        <section className="setting">
          <div><h2>Aspect</h2><p>Automat urmează setarea telefonului sau a calculatorului.</p></div>
          <form action={themeAction} className="form">
            <div className="segmented" role="group" aria-label="Temă">
              {[
                ["system", "Automat"],
                ["light", "Luminos"],
                ["dark", "Întunecat"],
              ].map(([value, label]) => (
                <button key={value} name="theme" value={value} type="submit" aria-pressed={theme === value}>
                  {label}
                </button>
              ))}
            </div>
          </form>
        </section>
        <section className="setting">
          <div><h2>Nume de utilizator</h2><p>Cu el intri în cont. Progresul rămâne la fel. 3–24 caractere: litere, cifre, . _ -</p></div>
          <UsernameForm username={user.username} />
        </section>
        <section className="setting">
          <div><h2>Parolă</h2><p>Cel puțin 8 caractere.</p></div>
          <PasswordForm />
        </section>
        {user.is_admin ? (
          <>
            <section className="setting">
              <div>
                <h2>Conturi</h2>
                <p>{nr(users.filter((u) => !u.is_demo).length, "cont real", "conturi reale")}{users.some((u) => u.is_demo) ? `, plus ${nr(users.filter((u) => u.is_demo).length, "cont", "conturi")} de demonstrație, care nu se pot autentifica` : ""}.</p>
              </div>
              <div className="form">
                <div className="users">
                  {users.map((u) => (
                    <div key={u.id} className="user-row">
                      <div className="top">
                        <Avatar name={u.name} hue={u.hue} />
                        <span style={{ flex: 1, minWidth: 0 }}>
                          {u.name} <span className="muted">· {u.username}</span>
                        </span>
                        {u.is_admin ? <span className="tag">administrator</span> : null}
                        {u.is_demo ? <span className="tag">demo</span> : null}
                      </div>
                      {u.id !== user.id && (
                        <details>
                          <summary>Gestionează</summary>
                          {!u.is_demo && <ResetPasswordForm id={u.id} />}
                          <form action={deleteUserAction} style={{ marginTop: 10 }}>
                            <input type="hidden" name="id" value={u.id} />
                            <button className="btn danger" type="submit">Șterge contul {u.username}</button>
                          </form>
                        </details>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
            <section className="setting">
              <div><h2>Cont nou</h2><p>Trimite-i elevului numele de utilizator și parola; o poate schimba din pagina Cont.</p></div>
              <CreateUserForm />
            </section>
            <section className="setting">
              <div><h2>Greșeli semnalate</h2><p>Ultimele 20, cu grila la care se referă.</p></div>
              <div className="form">
                {reports.length === 0 && <p className="muted" style={{ margin: 0 }}>Nicio semnalare deocamdată.</p>}
                {reports.map((r) => {
                  const q = questionById(r.question_id);
                  return (
                    <div key={r.id} className="user-row">
                      <span className="muted" style={{ fontSize: 13 }}>
                        {r.name ?? "cont șters"} · {when.format(r.at)} · {q?.source.label ?? r.question_id}
                      </span>
                      <span>{q && <Rich text={q.statement} format={q.format} />}</span>
                      <b style={{ fontWeight: 500 }}>„{r.text}”</b>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        ) : null}
        <section className="setting">
          <div><h2>Ieșire</h2><p>Închide sesiunea pe acest dispozitiv.</p></div>
          <form action={logoutAction}><button className="btn" type="submit">Ieși din cont</button></form>
        </section>
      </div>
    </div>
  );
}
