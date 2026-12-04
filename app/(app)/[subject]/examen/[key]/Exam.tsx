"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ExamPaper, ExamResult } from "@/lib/exam";
import { isCodeOption, Rich } from "@/components/Rich";

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function Exam({ paper }: { paper: ExamPaper }) {
  const POINTS = paper.points;
  const base = `/${paper.subject}/examen`;
  const [answers, setAnswers] = useState<Record<string, number | boolean>>({});
  const [fixes, setFixes] = useState<Record<string, string>>({});
  const [seconds, setSeconds] = useState(0);
  const [phase, setPhase] = useState<"writing" | "confirm" | "sending" | "graded" | "error">("writing");
  const [result, setResult] = useState<ExamResult | null>(null);
  const [selfOk, setSelfOk] = useState<Record<string, boolean>>({});
  const started = useRef(Date.now());

  useEffect(() => {
    if (phase === "graded") return;
    const t = setInterval(() => setSeconds(Math.floor((Date.now() - started.current) / 1000)), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const grile = paper.questions.filter((q) => q.type === "single");
  const tf = paper.questions.filter((q) => q.type === "truefalse");
  const missing = paper.questions.filter((q) => answers[q.id] === undefined).length;
  const graded = phase === "graded" && result;
  const byId = new Map(result?.items.map((i) => [i.id, i]));

  function choose(id: string, v: number | boolean) {
    if (phase === "graded" || phase === "sending") return;
    setAnswers((a) => ({ ...a, [id]: v }));
    if (phase === "confirm") setPhase("writing");
  }

  async function submit() {
    if (missing > 0 && phase !== "confirm") return setPhase("confirm");
    setPhase("sending");
    try {
      const r = await fetch("/api/exam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ s: paper.subject, key: paper.key, answers, seconds: (Date.now() - started.current) / 1000 }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setResult(await r.json());
      setPhase("graded");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setPhase("error");
    }
  }

  async function markSelf(id: string, ok: boolean) {
    const next = { ...selfOk, [id]: ok };
    setSelfOk(next);
    if (!result) return;
    const points = Object.values(next).filter(Boolean).length * POINTS;
    await fetch("/api/exam/self", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ examId: result.examId, points }),
    }).catch(() => {});
  }

  const selfPoints = Object.values(selfOk).filter(Boolean).length * POINTS;
  // corecturile se pot nota doar la afirmațiile false marcate corect cu F, ca în barem
  const correctable = result ? result.items.filter((i) => i.answer === false && i.choice === false) : [];

  return (
    <div className="practice">
      <div className="p-head">
        <Link href={base} className="back">← Examen</Link>
        <span className="score num" aria-label="Timp scurs">{mmss(seconds)}</span>
      </div>
      <h1 className="p-title">{paper.label}, {paper.title}</h1>

      {graded && (
        <section className="exam-score" aria-live="polite">
          <p className="exam-points num">
            {result.autoPoints + selfPoints}<span> din {result.maxPoints} puncte</span>
          </p>
          <p className="muted" style={{ margin: 0 }}>
            {result.autoPoints} puncte pentru răspunsuri{result.correctionPoints > 0 && (
              <>, {selfPoints} din {result.correctionPoints} pentru corecturi (le notezi tu, mai jos)</>
            )}. Timp: {mmss(seconds)}.
          </p>
        </section>
      )}

      <section className="exam-part" aria-labelledby="h-c">
        <h2 id="h-c" className="exam-h">{paper.corrections ? "C. " : ""}Alege răspunsul corect <span className="muted">{grile.length * POINTS} puncte</span></h2>
        {grile.map((q, n) => {
          const r = byId.get(q.id);
          return (
            <article key={q.id} className="exam-item">
              <p className="exam-q"><span className="num">{n + 1}.</span> <Rich text={q.statement} format={q.format} /></p>
              <div className="options" role="radiogroup" aria-label={`Item ${n + 1}`}>
                {q.options!.map((o, i) => {
                  let cls = isCodeOption(o) ? "opt wide" : "opt";
                  if (graded) {
                    if (i === r!.answer) cls += " is-correct";
                    else if (i === r!.choice) cls += " is-wrong";
                    else cls += " is-dim";
                  } else if (answers[q.id] === i) cls += " is-selected";
                  return (
                    <button key={i} className={cls} role="radio" aria-checked={answers[q.id] === i} disabled={!!graded || phase === "sending"} onClick={() => choose(q.id, i)}>
                      <span className="key">{LETTERS[i]}</span>
                      <span className="opt-text"><Rich text={o} format={q.format} /></span>
                    </button>
                  );
                })}
              </div>
              {graded && (
                <p className={`exam-verdict ${r!.correct ? "ok" : "bad"}`}>
                  {r!.correct ? `Corect, ${POINTS}p.` : r!.choice === null ? `Necompletat. Răspuns: ${LETTERS[r!.answer as number]}.` : `Greșit. Răspuns: ${LETTERS[r!.answer as number]}.`}{" "}
                  <span className="muted"><Rich text={r!.explanation} format={q.format} /></span>
                </p>
              )}
            </article>
          );
        })}
      </section>

      {tf.length > 0 && <section className="exam-part" aria-labelledby="h-d">
        <h2 id="h-d" className="exam-h">{paper.tfHeading} <span className="muted">{paper.tfPoints}</span></h2>
        <p className="muted" style={{ marginTop: 0 }}>Dacă o afirmație e falsă, modific-o parțial ca să devină adevărată. Nu se acceptă negația.</p>
        {tf.map((q, n) => {
          const r = byId.get(q.id);
          const v = answers[q.id];
          return (
            <article key={q.id} className="exam-item">
              <p className="exam-q tf"><span className="num">{n + 1}.</span> {q.statement}</p>
              <div className="options tf" role="radiogroup" aria-label={`Afirmația ${n + 1}`}>
                {[true, false].map((b) => {
                  let cls = "opt";
                  if (graded) {
                    if (b === r!.answer) cls += " is-correct";
                    else if (b === r!.choice) cls += " is-wrong";
                    else cls += " is-dim";
                  } else if (v === b) cls += " is-selected";
                  return (
                    <button key={String(b)} className={cls} role="radio" aria-checked={v === b} disabled={!!graded || phase === "sending"} onClick={() => choose(q.id, b)}>
                      <span className="key">{b ? "A" : "F"}</span>
                      <span>{b ? "Adevărat" : "Fals"}</span>
                    </button>
                  );
                })}
              </div>
              {v === false && !graded && (
                <div className="field" style={{ marginTop: 10 }}>
                  <label htmlFor={`fix-${q.id}`} className="muted" style={{ fontWeight: 400 }}>Corectura ta</label>
                  <textarea
                    id={`fix-${q.id}`}
                    className="input"
                    rows={2}
                    value={fixes[q.id] ?? ""}
                    onChange={(e) => setFixes((f) => ({ ...f, [q.id]: e.target.value }))}
                    placeholder="Scrie afirmația modificată"
                  />
                </div>
              )}
              {graded && (
                <div className={`exam-verdict ${r!.correct ? "ok" : "bad"}`}>
                  {r!.correct ? `Corect, ${POINTS}p.` : r!.choice === null ? "Necompletat." : "Greșit."}{" "}
                  {r!.answer === false ? (
                    <>
                      <span className="muted">Forma adevărată (un exemplu):</span> <span className="fix">{r!.explanation}</span>
                      {r!.choice === false && (
                        <div className="self-check">
                          {fixes[q.id]?.trim() ? <p style={{ margin: "8px 0" }}>Tu ai scris: „{fixes[q.id].trim()}”</p> : <p className="muted" style={{ margin: "8px 0" }}>N-ai scris o corectură.</p>}
                          <div className="segmented" role="group" aria-label="Notează-ți corectura">
                            <button aria-pressed={selfOk[q.id] === true} onClick={() => markSelf(q.id, true)}>Corectura mea e bună, +{POINTS}p</button>
                            <button aria-pressed={selfOk[q.id] === false} onClick={() => markSelf(q.id, false)}>Nu, 0p</button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <span className="muted">{r!.explanation}</span>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </section>}

      {!graded && (
        <div className="p-actions">
          <button className="btn primary" onClick={submit} disabled={phase === "sending"}>
            {phase === "sending" ? "Se corectează…" : phase === "confirm" ? "Predă oricum" : "Predă lucrarea"}
          </button>
          {phase === "confirm" && <span className="msg err">Mai ai {missing === 1 ? "un item necompletat" : `${missing} itemi necompletați`}.</span>}
          {phase === "error" && <span className="msg err">Nu s-a putut trimite. Încearcă din nou.</span>}
          {phase === "writing" && <span className="muted" style={{ fontSize: 13 }}>{paper.questions.length - missing} din {paper.questions.length} completate</span>}
        </div>
      )}
      {graded && (
        <div className="p-actions">
          <Link className="btn primary" href={`${base}/start`}>Altă variantă</Link>
          <Link className="btn" href={base}>Înapoi la examene</Link>
          {correctable.length > 0 && Object.keys(selfOk).length < correctable.length && (
            <span className="muted" style={{ fontSize: 13 }}>Notează-ți corecturile de mai sus ca scorul să fie complet.</span>
          )}
        </div>
      )}
    </div>
  );
}
