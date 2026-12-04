"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PublicQuestion } from "@/lib/bank";
import type { AnswerResult, Mode } from "@/lib/practice";
import { nr } from "@/lib/format";
import { isCodeOption, Rich } from "@/components/Rich";

type Phase = "loading" | "ask" | "sending" | "answered" | "empty" | "done" | "error";
const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function Practice(props: { subject: string; mode: Mode; chapter: string | null; title: string; back: { href: string; label: string } }) {
  const { subject, mode, chapter, title, back } = props;
  const [phase, setPhase] = useState<Phase>("loading");
  const [q, setQ] = useState<PublicQuestion | null>(null);
  const [choice, setChoice] = useState<number | boolean | null>(null);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [stats, setStats] = useState({ n: 0, ok: 0 });
  const [reporting, setReporting] = useState<"closed" | "open" | "sent">("closed");
  const [reportText, setReportText] = useState("");
  const [poolSize, setPoolSize] = useState(0);
  const recent = useRef<string[]>([]);
  const missed = useRef(new Set<string>());
  const nextBtn = useRef<HTMLButtonElement>(null);

  const load = useCallback(async () => {
    setPhase("loading");
    setChoice(null);
    setResult(null);
    setReporting("closed");
    setReportText("");
    const params = new URLSearchParams({ s: subject, mode });
    if (chapter) params.set("c", chapter);
    params.set("recent", recent.current.join(","));
    try {
      const r = await fetch(`/api/next?${params}`, { cache: "no-store" });
      if (r.status === 401) return void (window.location.href = "/login");
      if (!r.ok) throw new Error(String(r.status));
      const data = (await r.json()) as { question: PublicQuestion | null; poolSize: number };
      setPoolSize(data.poolSize);
      // fără întrebare: fie nu e nimic aici, fie s-a terminat tura (nu o luăm de la capăt singuri)
      if (!data.question) return setPhase(recent.current.length ? "done" : "empty");
      recent.current.push(data.question.id);
      setQ(data.question);
      setPhase("ask");
    } catch {
      setPhase("error");
    }
  }, [subject, mode, chapter]);

  useEffect(() => {
    load();
  }, [load]);

  function newRound() {
    recent.current = [];
    missed.current.clear();
    setStats({ n: 0, ok: 0 });
    load();
  }

  const answer = useCallback(
    async (c: number | boolean) => {
      if (!q || phase !== "ask") return;
      setChoice(c);
      setPhase("sending");
      try {
        const r = await fetch("/api/answer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: q.id, choice: c }),
        });
        if (!r.ok) throw new Error(String(r.status));
        const res = (await r.json()) as AnswerResult;
        setResult(res);
        setStats((s) => ({ n: s.n + 1, ok: s.ok + (res.correct ? 1 : 0) }));
        if (!res.correct) missed.current.add(q.id);
        setPhase("answered");
      } catch {
        setChoice(null);
        setPhase("error");
      }
    },
    [q, phase],
  );

  useEffect(() => {
    if (phase === "answered") nextBtn.current?.focus({ preventScroll: true });
  }, [phase]);

  // tastatura: 1-4 / a-d alege, A/F la adevărat-fals, Enter trece mai departe
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.tagName === "TEXTAREA" || t.tagName === "INPUT") return;
      const k = e.key.toLowerCase();
      if (phase === "ask" && q) {
        if (q.type === "truefalse") {
          if (k === "a" || k === "1") answer(true);
          if (k === "f" || k === "2") answer(false);
        } else {
          const i = "123456".indexOf(k) >= 0 ? "123456".indexOf(k) : "abcdef".indexOf(k);
          if (i >= 0 && i < (q.options?.length ?? 0)) answer(i);
        }
      } else if (phase === "answered" && k === "enter" && t.tagName !== "BUTTON") {
        load();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, q, answer, load]);

  async function sendReport() {
    if (!q || !reportText.trim()) return;
    const r = await fetch("/api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: q.id, text: reportText }),
    });
    if (r.ok) setReporting("sent");
  }

  const answered = phase === "answered" && result;

  return (
    <div className="practice">
      <div className="p-head">
        <Link href={back.href} className="back">← {back.label}</Link>
        <span className="score" aria-live="polite">
          {poolSize > 0 && phase !== "done" && <>Grila <b className="num">{Math.min(recent.current.length, poolSize)}</b> din <b className="num">{poolSize}</b> · </>}
          {stats.n === 0 ? "tură nouă" : <>corecte: <b className="num">{stats.ok}</b> din <b className="num">{stats.n}</b></>}
        </span>
      </div>
      <h1 className="p-title">{title}</h1>

      {phase === "loading" && <div className="skeleton" aria-label="Se încarcă întrebarea" />}

      {phase === "error" && (
        <div className="feedback bad">
          <p className="verdict">Nu s-a putut încărca.</p>
          <p>Verifică conexiunea și încearcă din nou.</p>
          <div className="p-actions"><button className="btn primary" onClick={load}>Încearcă din nou</button></div>
        </div>
      )}

      {phase === "empty" && (
        <div className="feedback">
          <p className="verdict">{mode === "wrong" ? "Nicio grilă de recuperat aici." : "Nu sunt grile aici încă."}</p>
          <p className="muted">{mode === "wrong" ? "Grilele greșite apar aici până le recuperezi." : "Alege alt capitol."}</p>
          <div className="p-actions">
            {chapter && mode === "wrong" && <Link className="btn primary" href={`/${subject}/exersare?mode=chapter&c=${chapter}`}>Exersează capitolul</Link>}
            <Link className="btn" href={`/${subject}/exersare?mode=random`}>Toată materia</Link>
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="feedback ok">
          <p className="verdict" style={{ color: "var(--text)" }}>
            {mode === "chapter" && (poolSize === 1 ? "Ai terminat singura grilă din capitol." : `Ai trecut prin toate cele ${nr(poolSize, "grilă", "grile")} din capitol.`)}
            {mode === "wrong" && "Ai trecut prin toate grilele de recuperat."}
            {mode === "random" && "Ai trecut prin toată banca de grile."}
          </p>
          <p>
            Corecte: <b className="num">{stats.ok}</b> din <b className="num">{stats.n}</b>.
            {mode === "wrong" && stats.ok > 0 && " Cele răspunse corect ies din listă după încă un răspuns corect, într-o altă zi."}
          </p>
          <div className="p-actions">
            {missed.current.size > 0 && mode !== "wrong" && (
              <Link className="btn primary" href={`/${subject}/exersare?mode=wrong${chapter ? `&c=${chapter}` : ""}`}>
                Reia cele greșite ({missed.current.size})
              </Link>
            )}
            <button className={missed.current.size > 0 && mode !== "wrong" ? "btn" : "btn primary"} onClick={newRound}>
              Încă o tură
            </button>
            <Link className="linkbtn" href={back.href}>Înapoi la {back.label}</Link>
          </div>
        </div>
      )}

      {q && (phase === "ask" || phase === "sending" || phase === "answered") && (
        <article className="q-card" aria-labelledby="q-statement">
          <p className="q-source">{q.source}{q.sourceNote ? ` (${q.sourceNote})` : ""}{mode !== "chapter" ? ` · ${q.chapterName}` : ""}</p>
          {q.type === "single" ? (
            <>
              <h2 id="q-statement" className="q-statement"><Rich text={q.statement} format={q.format} /></h2>
              <div className="options" role="group" aria-label="Variante de răspuns">
                {q.options!.map((o, i) => {
                  let cls = isCodeOption(o) ? "opt wide" : "opt";
                  let mark = "";
                  if (answered) {
                    if (i === result.answer) { cls += " is-correct"; mark = "Corect"; }
                    else if (i === choice) { cls += " is-wrong"; mark = "Alegerea ta"; }
                    else cls += " is-dim";
                  }
                  return (
                    <button key={i} className={cls} disabled={phase !== "ask"} onClick={() => answer(i)}>
                      <span className="key">{LETTERS[i]}</span>
                      <span className="opt-text"><Rich text={o} format={q.format} /></span>
                      {mark && <span className="mark">{mark}</span>}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <p className="q-source" style={{ marginTop: -4 }}>Adevărat sau fals?</p>
              <h2 id="q-statement" className="q-statement tf"><Rich text={q.statement} format={q.format} /></h2>
              <div className="options tf" role="group" aria-label="Adevărat sau fals">
                {[true, false].map((v) => {
                  let cls = "opt";
                  if (answered) {
                    if (v === result.answer) cls += " is-correct";
                    else if (v === choice) cls += " is-wrong";
                    else cls += " is-dim";
                  }
                  return (
                    <button key={String(v)} className={cls} disabled={phase !== "ask"} onClick={() => answer(v)}>
                      <span className="key">{v ? "A" : "F"}</span>
                      <span>{v ? "Adevărat" : "Fals"}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {answered && (
            <div className={`feedback ${result.correct ? "ok" : "bad"}`} role="status">
              <p className="verdict">
                {result.correct
                  ? "Corect."
                  : q.type === "single"
                    ? `Greșit. Răspunsul corect e ${LETTERS[result.answer as number]}.`
                    : `Greșit. Afirmația e ${result.answer ? "adevărată" : "falsă"}.`}
              </p>
              {q.type === "truefalse" && result.answer === false && result.explanation && (
                <p className="fix">Forma adevărată: <Rich text={result.explanation} format={q.format} /></p>
              )}
              {(q.type === "single" || result.answer === true) && result.explanation && <p><Rich text={result.explanation} format={q.format} /></p>}
              {result.recovery && (
                <p className="note">
                  {!result.correct && "A intrat la grilele de recuperat. Iese după 2 răspunsuri corecte, în zile diferite."}
                  {result.correct && result.recovery.done && "Recuperată: a ieșit din grilele de recuperat."}
                  {result.correct && !result.recovery.done && result.recovery.sameDay &&
                    "Ai răspuns deja corect azi. Mai răspunde o dată corect, într-o altă zi, ca să iasă din listă."}
                  {result.correct && !result.recovery.done && !result.recovery.sameDay &&
                    `${result.recovery.streak} din ${result.recovery.needed} răspunsuri corecte. Mai una, într-o altă zi.`}
                </p>
              )}
            </div>
          )}

          {answered && (
            <div className="p-actions">
              <button ref={nextBtn} className="btn primary" onClick={load}>Următoarea</button>
              <span className="kbd">Enter</span>
              {reporting === "closed" && (
                <button className="linkbtn" style={{ marginLeft: "auto" }} onClick={() => setReporting("open")}>
                  Semnalează o greșeală
                </button>
              )}
              {reporting === "sent" && <span className="msg ok" style={{ marginLeft: "auto" }}>Mulțumim, am notat.</span>}
            </div>
          )}
          {answered && reporting === "open" && (
            <div className="report">
              <label htmlFor="report" className="sr">Ce e greșit la această grilă?</label>
              <textarea
                id="report"
                className="input"
                placeholder="Ce e greșit la această grilă?"
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                autoFocus
              />
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn" onClick={sendReport} disabled={!reportText.trim()}>Trimite</button>
                <button className="linkbtn" onClick={() => setReporting("closed")}>Renunță</button>
              </div>
            </div>
          )}
          {phase === "ask" && (
            <p className="kbd" style={{ marginTop: 14 }}>
              {q.type === "single" ? `Tastele 1–${q.options!.length} aleg varianta.` : "Tasta A pentru adevărat, F pentru fals."}
            </p>
          )}
        </article>
      )}
    </div>
  );
}
