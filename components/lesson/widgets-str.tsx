"use client";
// Demonstrațiile din lecția „Șiruri de caractere”: șirul în memorie, ștergere și inserare, cuvinte și strtok, cifrul lui Cezar, comprimare.
import { useMemo, useState } from "react";
import { Controls, Demo, useSteps } from "./widgets";

const VOWELS = "aeiou";
const shown = (c: string) => (c === " " ? "␣" : c === "\0" ? "\\0" : c);

type Cell = { ch: string; cls?: string };

/** Un rând de căsuțe cu indicii deasupra; `mark` pune o săgeată sub o poziție. */
function Cells({ cells, label, mark }: { cells: Cell[]; label?: string; mark?: number }) {
  return (
    <div className="str-line">
      {label && <span className="str-lbl">{label}</span>}
      <div className="str-row" role="img" aria-label={`${label ?? "șir"}: ${cells.map((c) => shown(c.ch)).join(" ")}`}>
        {cells.map((c, i) => (
          <span key={i} className="str-col">
            <span className="str-ix num">{i}</span>
            <span className={`str-c${c.cls ? " " + c.cls : ""}`}>{shown(c.ch)}</span>
            <span className="str-mk">{mark === i ? "▲" : ""}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function TextField({ id, label, value, onChange, width = 220, max = 24 }: { id: string; label: string; value: string; onChange: (v: string) => void; width?: number; max?: number }) {
  return (
    <div className="lec-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" style={{ width, minWidth: width, fontFamily: "ui-monospace, Menlo, Consolas, monospace" }} value={value} maxLength={max} autoComplete="off" spellCheck={false} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

const Pick = ({ items, value, onPick }: { items: string[]; value: string; onPick: (v: string) => void }) => (
  <div className="lec-chips">
    {items.map((t) => <button key={t} type="button" className="lec-chip" aria-pressed={value === t} onClick={() => onPick(t)}>{t}</button>)}
  </div>
);

/** Reprezentarea în memorie: char s[N], terminator, strlen. */
export function StrCells() {
  const [text, setText] = useState("info BAC");
  const [size, setSize] = useState(11);
  const n = text.length;
  const N = Math.max(size, 1);
  const fits = n + 1 <= N;
  const cells: Cell[] = Array.from({ length: Math.max(N, n + 1) }, (_, i) => {
    if (i < n) return { ch: text[i], cls: i < N ? "on" : "bad" };
    if (i === n) return { ch: "\0", cls: fits ? "term" : "bad" };
    return { ch: "?", cls: "off" };
  });
  return (
    <Demo title="Șirul în memorie" hint="Scrie un text și alege dimensiunea tabloului `char s[N]`. Terminatorul `'\0'` stă pe poziția `strlen(s)`; dacă nu încape, căsuța devine roșie.">
      <div className="lec-row">
        <TextField id="sc-t" label="s =" value={text} onChange={setText} />
        <div className="lec-field">
          <label htmlFor="sc-n">N =</label>
          <input id="sc-n" className="input" type="number" min={1} max={30} style={{ width: 76 }} value={size} onChange={(e) => setSize(Math.min(30, Math.max(1, Math.floor(Number(e.target.value)) || 1)))} />
        </div>
      </div>
      <div className="lec-scroll"><Cells cells={cells} label="s" mark={n} /></div>
      <p className="lec-note" aria-live="polite">
        <code>strlen(s)</code> = <b className="num">{n}</b>; șirul ocupă <b className="num">{n + 1}</b> octeți.{" "}
        {fits ? `Încape în char s[${N}]; rămân ${N - n - 1} octeți nefolosiți.` : `Nu încape în char s[${N}]: ar trebui N ≥ ${n + 1}.`}
      </p>
    </Demo>
  );
}

type EditStep = { s: string[]; i: number; hl: number | null; note: string };

function editSteps(text: string, mode: "sterge" | "insereaza"): EditStep[] {
  const s = text.split("");
  const res: EditStep[] = [{ s: [...s], i: 0, hl: null, note: `Șirul inițial are lungimea ${s.length}. Apasă „Pasul următor”.` }];
  let i = 0;
  while (i < s.length && res.length < 80) {
    const c = s[i];
    if (!VOWELS.includes(c)) {
      res.push({ s: [...s], i, hl: i, note: `s[${i}]='${c}' nu e vocală: trecem mai departe (i devine ${i + 1}).` });
      i++;
    } else if (mode === "sterge") {
      s.splice(i, 1);
      res.push({ s: [...s], i, hl: i, note: `s[${i}]='${c}' e vocală: o ștergem, restul se mută la stânga. i rămâne ${i}, fiindcă acum acolo e alt caracter${i < s.length ? ` ('${s[i]}')` : ""}.` });
    } else {
      s.splice(i + 1, 0, c.toUpperCase());
      res.push({ s: [...s], i, hl: i + 1, note: `s[${i}]='${c}' e vocală: inserăm '${c.toUpperCase()}' pe poziția ${i + 1}, iar i devine ${i + 2} (sărim peste caracterul inserat).` });
      i += 2;
    }
  }
  res.push({ s: [...s], i: s.length, hl: null, note: `Gata: șirul are lungimea ${s.length}.` });
  return res;
}

/** Ștergerea vocalelor și inserarea majusculei după vocale. */
export function StrEdit() {
  const [text, setText] = useState("abracadabra");
  const [mode, setMode] = useState<"sterge" | "insereaza">("sterge");
  const clean = text.toLowerCase().replace(/[^a-z]/g, "").slice(0, 16);
  const steps = useMemo(() => editSteps(clean, mode), [clean, mode]);
  const st = useSteps(steps.length);
  const s = steps[st.at];
  const cells: Cell[] = [...s.s.map((ch, k) => ({ ch, cls: k === s.hl ? "hl" : ch !== ch.toLowerCase() ? "new" : "on" })), { ch: "\0", cls: "term" }];
  return (
    <Demo title="Ștergere și inserare într-un ciclu" hint="Cuvânt din litere mici (până la 16). Urmărește indicele `i`: la ștergere nu avansează, la inserare sare două poziții.">
      <div className="lec-row">
        <TextField id="se-t" label="s =" value={text} onChange={(v) => { setText(v); st.reset(); }} width={190} max={16} />
        <Pick items={["șterge vocalele", "inserează majuscula"]} value={mode === "sterge" ? "șterge vocalele" : "inserează majuscula"} onPick={(v) => { setMode(v === "șterge vocalele" ? "sterge" : "insereaza"); st.reset(); }} />
      </div>
      <div className="lec-scroll"><Cells cells={cells} label="s" mark={s.i < cells.length ? s.i : undefined} /></div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
    </Demo>
  );
}

/** Cuvintele dintr-un text cu spații multiple: testul de început de cuvânt și strtok. */
export function Words() {
  const [text, setText] = useState("  mare   frig rosu ");
  const s = text;
  const starts = s.split("").map((c, i) => c !== " " && (i === 0 || s[i - 1] === " "));
  const cells: Cell[] = s.split("").map((ch, i) => ({ ch, cls: starts[i] ? "new" : ch === " " ? "off" : "on" }));
  const k = starts.filter(Boolean).length;
  const spaces = s.split("").filter((c) => c === " ").length;
  const toks = s.split(" ").filter(Boolean);
  return (
    <Demo title="Cuvintele unui text" hint="Spațiul se vede ca `␣`. Verde = caracter pentru care `s[i]!=' '` și (`i==0` sau `s[i-1]==' '`), adică început de cuvânt.">
      <div className="lec-row">
        <TextField id="wd-t" label="s =" value={text} onChange={setText} width={280} max={28} />
        <Pick items={["  mare   frig rosu ", "ana are mere", "  ", "unul"]} value={text} onPick={setText} />
      </div>
      <div className="lec-scroll"><Cells cells={cells.length ? cells : [{ ch: "\0", cls: "term" }]} label="s" /></div>
      <p className="lec-note" aria-live="polite">
        Începuturi de cuvânt: <b className="num">{k}</b>. Cu <code>strtok(s, &quot; &quot;)</code>: {toks.length ? toks.map((t, i) => <code key={i} className="str-tok">{t}</code>) : <span className="muted">niciun cuvânt (NULL)</span>}.
        Spații: <b className="num">{spaces}</b>, deci „spații + 1” ar da <b className="num">{spaces + 1}</b>{spaces + 1 === k ? " (aici coincide)." : ", fals."}
      </p>
    </Demo>
  );
}

/** Cifrul lui Cezar pe litere mici. */
export function Caesar() {
  const [text, setText] = useState("xyz");
  const [k, setK] = useState(3);
  const clean = text.toLowerCase().replace(/[^a-z]/g, "");
  const out = clean.split("").map((c) => String.fromCharCode(((c.charCodeAt(0) - 97 + k) % 26) + 97));
  const alpha = "abcdefghijklmnopqrstuvwxyz".split("");
  return (
    <Demo title="Cifrul lui Cezar" hint="Fiecare literă mică devine `(s[i]-'a'+k)%26+'a'`. La capătul alfabetului, restul la 26 duce înapoi la `a`.">
      <div className="lec-row">
        <TextField id="cz-t" label="s =" value={text} onChange={setText} width={220} />
        <div className="lec-field">
          <label htmlFor="cz-k">k = <b className="num">{k}</b></label>
          <input id="cz-k" type="range" min={0} max={25} value={k} onChange={(e) => setK(Number(e.target.value))} />
        </div>
      </div>
      <div className="lec-scroll">
        <div className="str-wheel" role="img" aria-label={`Alfabetul și alfabetul deplasat cu ${k}`}>
          {alpha.map((c, i) => {
            const to = alpha[(i + k) % 26];
            const used = clean.includes(c);
            return (
              <span key={c} className={`str-w${used ? " use" : ""}`}>
                <span>{c}</span>
                <span className="str-arrow" aria-hidden>↓</span>
                <span>{to}</span>
              </span>
            );
          })}
        </div>
      </div>
      <p className="lec-note" aria-live="polite">
        <code>{clean || "—"}</code> → <code>{out.join("") || "—"}</code>
        {clean.split("").some((c) => c.charCodeAt(0) - 97 + k > 25) && " (unele litere trec peste z: fără %26 ar ieși din alfabet)"}
      </p>
    </Demo>
  );
}

/** Comprimarea aaabbc → a3b2c1, cu grupuri și frecvențe. */
export function Rle() {
  const [text, setText] = useState("aaabbcaaaaaaaaaaaa");
  const clean = text.toLowerCase().replace(/[^a-z]/g, "").slice(0, 28);
  const groups = useMemo(() => {
    const g: { c: string; i: number; j: number }[] = [];
    for (let i = 0; i < clean.length; ) {
      let j = i;
      while (j < clean.length && clean[j] === clean[i]) j++;
      g.push({ c: clean[i], i, j });
      i = j;
    }
    return g;
  }, [clean]);
  const fr = useMemo(() => {
    const f: Record<string, number> = {};
    for (const c of clean) f[c] = (f[c] ?? 0) + 1;
    return f;
  }, [clean]);
  const best = Object.entries(fr).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))[0];
  const cells: Cell[] = clean.split("").map((ch, p) => ({ ch, cls: groups.findIndex((g) => p >= g.i && p < g.j) % 2 ? "new" : "on" }));
  const enc = groups.map((g) => g.c + (g.j - g.i)).join("");
  return (
    <Demo title="Comprimare și frecvențe" hint="Culorile alternează de la un grup la altul. Pentru fiecare grup, `i` e primul indice, `j` primul indice de după grup, iar lungimea e `j-i`.">
      <div className="lec-row">
        <TextField id="rl-t" label="s =" value={text} onChange={setText} width={280} max={28} />
        <Pick items={["aaabbc", "abc", "aaaaaaaaaaaa", "banana"]} value={text} onPick={setText} />
      </div>
      <div className="lec-scroll"><Cells cells={cells.length ? cells : [{ ch: "\0", cls: "term" }]} label="s" /></div>
      <div className="lec-scroll">
        <table className="lec-mini">
          <thead><tr><th>grup</th><th>i</th><th>j</th><th>j − i</th><th>se scrie</th></tr></thead>
          <tbody>
            {groups.map((g, n) => <tr key={n}><td><code>{g.c}</code></td><td className="num">{g.i}</td><td className="num">{g.j}</td><td className="num">{g.j - g.i}</td><td><code>{g.c}{g.j - g.i}</code></td></tr>)}
            {groups.length === 0 && <tr><td colSpan={5} className="muted">Șir gol.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="lec-note" aria-live="polite">
        Rezultat: <code>{enc || "—"}</code> ({enc.length} caractere față de {clean.length}).{best && <> Litera cu frecvență maximă: <code>{best[0]}</code> ({best[1]} apariții).</>}
      </p>
    </Demo>
  );
}
