"use client";
// Grilă din lecție: alegi o variantă, vezi imediat dacă e corectă și explicația. Rezultatul nu se păstrează (exersarea propriu-zisă e pe site).
import { useState } from "react";

export type QuizOption = { node: React.ReactNode; ok: boolean };

export function Quiz({ title, statement, options, explain }: { title?: string; statement: React.ReactNode; options: QuizOption[]; explain: React.ReactNode }) {
  const [pick, setPick] = useState<number | null>(null);
  const done = pick !== null;
  const right = done && options[pick].ok;
  return (
    <section className="lec-box lec-quiz" aria-label={title ?? "Grilă"}>
      <header className="lec-box-h"><span>{title ?? "Grilă"}</span><span className="lec-tag">grilă</span></header>
      <div className="lec-box-b">
        <div className="lec-stmt">{statement}</div>
        <div className="options lec-opts" role="group" aria-label="Variante de răspuns">
          {options.map((o, i) => {
            const cls = done ? (o.ok ? "is-correct" : i === pick ? "is-wrong" : "is-dim") : "";
            return (
              <button key={i} type="button" className={`opt ${cls}`} disabled={done} aria-pressed={pick === i} onClick={() => setPick(i)}>
                <span className="key">{String.fromCharCode(97 + i)}</span>
                <span className="opt-text">{o.node}</span>
                {done && o.ok && <span className="mark">corect</span>}
                {done && !o.ok && i === pick && <span className="mark">greșit</span>}
              </button>
            );
          })}
        </div>
        {done && (
          <div className={`feedback ${right ? "ok" : "bad"}`} role="status">
            <p className="verdict">{right ? "Corect." : "Nu e varianta corectă."}</p>
            <div className="lec-explain">{explain}</div>
            <div className="p-actions"><button type="button" className="btn" onClick={() => setPick(null)}>Încearcă din nou</button></div>
          </div>
        )}
      </div>
    </section>
  );
}
