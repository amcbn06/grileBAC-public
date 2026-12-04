"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Rich } from "@/components/Rich";

type Card = { id: string; group: string; front: string; back: string; prompt?: string; known: boolean | null };

const shuffle = <T,>(a: T[]) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

// Un card poate avea mai multe formule pe același rând (`\quad`) sau text amestecat cu ele.
// Le despărțim în rânduri, fiecare formulă pe rândul ei; textul din jur rămâne lipit de formula lui.
const promptItems = (t: string) => t.match(/\$[^$]+\$/g) ?? [t];
function splitRows(src: string): string[] {
  const rows: string[] = [];
  let cur = "", math = false, depth = 0;
  const flush = () => { if (cur.trim()) rows.push(cur.trim()); cur = ""; };
  for (let i = 0; i < src.length; i++) {
    const c = src[i], rest = src.slice(i);
    if (c === "$") { math = !math; depth = 0; cur += c; continue; }
    if (math) {
      if (c === "{") depth++;
      else if (c === "}") depth--;
      else if (c === "\\" && depth === 0) {
        const m = /^(\\q?quad|\\ \\ )/.exec(rest);
        if (m) { cur = cur.replace(/,\s*$/, "") + "$"; flush(); cur = "$"; i += m[0].length - 1; continue; }
      }
    } else {
      const m = /^([:.])\s+(?=\S)/.exec(rest) ?? null;
      if (m) { cur += c; flush(); i += m[0].length - 1; continue; }
      if (c === " " && src[i + 1] === "(") { flush(); continue; }
    }
    cur += c;
  }
  flush();
  return rows.filter((r) => r !== "$$" && r !== "$");
}

// Micșorează rândul până încape în lățime (fără să-l taie), cu o limită sub care preferă derularea.
function Fit({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.setProperty("--fit", "1");
      const over = el.scrollWidth - el.clientWidth;
      if (over > 1 && el.clientWidth > 0) el.style.setProperty("--fit", String(Math.max(0.6, el.clientWidth / el.scrollWidth - 0.01)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [text]);
  return (
    <span ref={ref} className="flash-row">
      <Rich text={text} format="tex" block={/^\$[^$]+\$$/.test(text)} />
    </span>
  );
}

const post = (url: string, body: unknown) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export function Flashcards({ subject }: { subject: string }) {
  const [cards, setCards] = useState<Card[] | null>(null);
  const [group, setGroup] = useState<string | null>(null);
  const [onlyUnsure, setOnlyUnsure] = useState(false);
  const [order, setOrder] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    fetch(`/api/cards?s=${subject}`, { cache: "no-store" })
      .then((r) => (r.status === 401 ? void (window.location.href = "/login") : r.json()))
      .then((r) => r && setCards(r.cards));
  }, [subject]);

  const groups = useMemo(() => [...new Set((cards ?? []).map((c) => c.group))], [cards]);
  const pool = useMemo(
    () => (cards ?? []).filter((c) => (!group || c.group === group) && (!onlyUnsure || c.known !== true)),
    [cards, group, onlyUnsure],
  );
  const known = pool.filter((c) => c.known === true).length;

  // Ordinea se refă doar când se schimbă selecția, nu la fiecare „Știu”
  const restart = useCallback(() => {
    setOrder(shuffle(pool.map((c) => c.id)));
    setIdx(0);
    setFlipped(false);
  }, [pool]);
  useEffect(() => {
    if (cards) restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group, onlyUnsure, cards === null]);

  const card = cards?.find((c) => c.id === order[idx]);
  const asks = useMemo(() => (card?.prompt ? promptItems(card.prompt) : []), [card]);
  const answers = useMemo(() => (card ? splitRows(card.back) : []), [card]);

  const mark = useCallback(
    (isKnown: boolean) => {
      if (!card) return;
      setCards((cs) => cs!.map((c) => (c.id === card.id ? { ...c, known: isKnown } : c)));
      setFlipped(false);
      setIdx((i) => i + 1);
      post("/api/cards", { s: subject, id: card.id, known: isKnown }).catch(() => undefined);
    },
    [card, subject],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || !card) return;
      if (e.key === " " || e.key === "Enter") {
        if ((e.target as HTMLElement).tagName === "BUTTON") return; // butonul în focus își face singur treaba
        e.preventDefault();
        setFlipped((f) => !f);
      }
      if (flipped && e.key === "ArrowLeft") mark(false);
      if (flipped && e.key === "ArrowRight") mark(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, flipped, mark]);

  if (!cards) return <div className="skeleton" aria-label="Se încarcă formulele" />;

  const done = order.length > 0 && idx >= order.length;

  return (
    <>
      <div className="fc-filters" role="group" aria-label="Capitole">
        <button className="fc-chip" aria-pressed={!group} onClick={() => setGroup(null)}>Toate <small>{cards.length}</small></button>
        {groups.map((g) => (
          <button key={g} className="fc-chip" aria-pressed={group === g} onClick={() => setGroup(group === g ? null : g)}>
            {g} <small>{cards.filter((c) => c.group === g).length}</small>
          </button>
        ))}
      </div>

      <div className="fc-toolbar">
        <button className="fc-chip" aria-pressed={onlyUnsure} onClick={() => setOnlyUnsure(!onlyUnsure)}>Doar cele nesigure</button>
        <span className="fc-count num">{pool.length ? `${known} știute din ${pool.length}` : ""}</span>
        <button className="fc-chip" onClick={restart}>Amestecă</button>
      </div>

      {!pool.length && (
        <div className="fc-empty">
          <h2>{onlyUnsure ? "Le știi pe toate" : "Niciun card aici"}</h2>
          <p>{onlyUnsure ? "Nu mai ai formule nesigure în selecția asta." : "Alege alt capitol."}</p>
          {onlyUnsure && <button className="btn primary" onClick={() => setOnlyUnsure(false)}>Arată toate</button>}
        </div>
      )}

      {done && (
        <div className="fc-empty">
          <h2>Ai parcurs {order.length} carduri</h2>
          <p>{known} dintre ele sunt marcate ca știute.</p>
          <button className="btn primary" onClick={restart}>Din nou</button>
        </div>
      )}

      {card && !done && (
        <>
          <div className="fc-progress" role="img" aria-label={`Cardul ${idx + 1} din ${order.length}`}>
            <i style={{ width: `${(idx / order.length) * 100}%` }} />
          </div>
          <button className={`flash ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)} aria-label={flipped ? "Întoarce cardul" : "Arată formula"}>
            <span className="face front" aria-hidden={flipped}>
              <span className="flash-group">{card.group}</span>
              <span className={card.prompt ? "flash-title" : "flash-ask"}><Rich text={card.front} format="tex" /></span>
              {card.prompt && (
                <span className="flash-rows">
                  {asks.map((q, i) => <Fit key={i} text={q} />)}
                </span>
              )}
              <span className="flash-hint">Gândește-te la formulă, apoi atinge cardul</span>
            </span>
            <span className="face back" aria-hidden={!flipped}>
              <span className="flash-group">{card.group}</span>
              <span className="flash-title"><Rich text={card.front} format="tex" /></span>
              <span className="flash-rows">
                {answers.map((a, i) => <Fit key={i} text={a} />)}
              </span>
            </span>
          </button>
          <div className="fc-dock">
            {flipped ? (
              <>
                <button className="btn" onClick={() => mark(false)}>Încă nu <kbd>←</kbd></button>
                <button className="btn primary" onClick={() => mark(true)}>Știu <kbd>→</kbd></button>
              </>
            ) : (
              <button className="btn primary" onClick={() => setFlipped(true)}>Arată formula <kbd>Spațiu</kbd></button>
            )}
          </div>
        </>
      )}

      <div className="fc-reset">
        {!confirm ? (
          <button className="linkbtn" onClick={() => setConfirm(true)}>Resetează progresul la formule</button>
        ) : (
          <div className="fc-dock">
            <button
              className="btn danger"
              onClick={async () => {
                await post("/api/cards/reset", { s: subject });
                setConfirm(false);
                setCards((cs) => cs!.map((c) => ({ ...c, known: null })));
              }}
            >
              Da, șterge
            </button>
            <button className="linkbtn" onClick={() => setConfirm(false)}>Renunț</button>
          </div>
        )}
      </div>
    </>
  );
}
