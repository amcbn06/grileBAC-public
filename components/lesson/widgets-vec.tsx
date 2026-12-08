"use client";
// Demonstrațiile din lecția „Algoritmi pe vectori”: inserare și ștergere cu deplasare, interclasare cu doi indici, selecție și bubble sort.
import { useMemo, useState } from "react";
import { Controls, Demo, useSteps } from "./widgets";

const parse = (s: string, max = 9) => s.split(/[\s,;]+/).filter(Boolean).map(Number).filter((x) => Number.isFinite(x)).map(Math.trunc).slice(0, max);
const clamp = (s: string, lo: number, hi: number, d: number) => {
  const n = Math.floor(Number(s));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d;
};

type Cell = { v: string; cls?: string };

/** Un rând de căsuțe cu indici (de la `from`), în stilul demonstrațiilor de șiruri. */
function Row({ label, cells, from = 1, mark }: { label: string; cells: Cell[]; from?: number; mark?: Record<number, string> }) {
  return (
    <div className="str-line">
      <span className="str-lbl">{label}</span>
      <div className="str-row" role="img" aria-label={`${label}: ${cells.map((c) => c.v || "gol").join(" ")}`}>
        {cells.map((c, i) => (
          <span key={i} className="str-col">
            <span className="str-ix num">{i + from}</span>
            <span className={`str-c${c.cls ? " " + c.cls : ""}`}>{c.v}</span>
            <span className="str-mk">{mark?.[i] ?? ""}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function VField({ id, label, value, onChange, width = 220 }: { id: string; label: string; value: string; onChange: (v: string) => void; width?: number }) {
  return (
    <div className="lec-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" style={{ width, minWidth: width, fontFamily: "ui-monospace, Menlo, Consolas, monospace" }} value={value} autoComplete="off" spellCheck={false} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

const Pick = ({ items, value, onPick }: { items: string[]; value: string; onPick: (v: string) => void }) => (
  <div className="lec-chips">
    {items.map((t) => <button key={t} type="button" className="lec-chip" aria-pressed={value === t} onClick={() => onPick(t)}>{t}</button>)}
  </div>
);

type ShStep = { v: (number | null)[]; n: number; hl: number | null; src: number | null; note: string };

function shiftSteps(arr: number[], p: number, y: number, mode: "sterge" | "insereaza"): ShStep[] {
  const n0 = arr.length;
  const v: (number | null)[] = [...arr];
  const res: ShStep[] = [];
  const snap = (n: number, hl: number | null, src: number | null, note: string) => res.push({ v: [...v], n, hl, src, note });
  if (mode === "sterge") {
    snap(n0, p - 1, null, `Ștergem elementul de pe poziția ${p} (valoarea ${arr[p - 1]}). Apasă „Pasul următor”.`);
    for (let i = p; i < n0; i++) {
      v[i - 1] = v[i];
      snap(n0, i - 1, i, `v[${i}] ← v[${i + 1}] = ${v[i]}: elementul se mută cu o poziție la stânga (i crește).`);
    }
    v[n0 - 1] = null;
    snap(n0 - 1, null, null, `n scade la ${n0 - 1}; ultima căsuță nu mai face parte din vector.`);
  } else {
    v.push(null);
    snap(n0, p - 1, null, `Inserăm ${y} înaintea poziției ${p}. Mai întâi mutăm elementele spre dreapta, de la sfârșit spre ${p} (i scade).`);
    for (let i = n0; i >= p; i--) {
      v[i] = v[i - 1];
      snap(n0, i, i - 1, `v[${i + 1}] ← v[${i}] = ${v[i]}: mutăm spre dreapta. Dacă am merge de la ${p} spre sfârșit, am copia aceeași valoare peste tot.`);
    }
    v[p - 1] = y;
    snap(n0 + 1, p - 1, null, `v[${p}] ← ${y} și n crește la ${n0 + 1}.`);
  }
  return res;
}

/** Inserare și ștergere: deplasarea elementelor. */
export function ShiftDemo() {
  const [text, setText] = useState("4 7 1 9 3");
  const [mode, setMode] = useState<"sterge" | "insereaza">("sterge");
  const [p0, setP0] = useState("2");
  const [y0, setY0] = useState("8");
  const arr = parse(text, 8);
  const ok = arr.length > 0;
  const n = Math.max(arr.length, 1);
  const p = clamp(p0, 1, mode === "sterge" ? n : n + 1, 2);
  const y = clamp(y0, -99, 999, 8);
  const steps = useMemo(() => (ok ? shiftSteps(arr, mode === "insereaza" ? Math.min(p, arr.length + 1) : Math.min(p, arr.length), y, mode) : []), [text, mode, p, y]); // eslint-disable-line react-hooks/exhaustive-deps
  const st = useSteps(Math.max(steps.length, 1));
  if (!ok) return <Demo title="Inserare și ștergere"><p className="lec-note">Scrie cel puțin un număr.</p><VField id="sd-v" label="v =" value={text} onChange={setText} /></Demo>;
  const s = steps[Math.min(st.at, steps.length - 1)];
  const cells: Cell[] = s.v.map((x, i) => ({ v: x === null ? "" : String(x), cls: x === null ? "off" : i === s.hl ? "hl" : i === s.src ? "new" : i < s.n ? "on" : "off" }));
  return (
    <Demo title="Inserare și ștergere: deplasarea elementelor" hint="Vectorul are cel mult 8 numere. La ștergere se merge de la $p$ spre sfârșit; la inserare, de la sfârșit spre $p$. Galben = căsuța scrisă acum, verde = de unde se copiază.">
      <div className="lec-row">
        <VField id="sd-v" label="v =" value={text} onChange={(t) => { setText(t); st.reset(); }} />
        <Pick items={["șterge", "inserează"]} value={mode === "sterge" ? "șterge" : "inserează"} onPick={(m) => { setMode(m === "șterge" ? "sterge" : "insereaza"); st.reset(); }} />
        <div className="lec-field"><label htmlFor="sd-p">p =</label><input id="sd-p" className="input" style={{ width: 64 }} value={p0} inputMode="numeric" onChange={(e) => { setP0(e.target.value); st.reset(); }} /></div>
        {mode === "insereaza" && <div className="lec-field"><label htmlFor="sd-y">y =</label><input id="sd-y" className="input" style={{ width: 72 }} value={y0} inputMode="numeric" onChange={(e) => { setY0(e.target.value); st.reset(); }} /></div>}
      </div>
      <div className="lec-scroll"><Row label="v" cells={cells} /></div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note} <span className="muted">(n = {s.n})</span></p>
    </Demo>
  );
}

type MgStep = { i: number; j: number; c: number[]; cmp: number; note: string };

function mergeSteps(a: number[], b: number[]): MgStep[] {
  const c: number[] = [];
  let i = 0, j = 0, cmp = 0;
  const res: MgStep[] = [{ i, j, c: [], cmp, note: "i=1, j=1. Comparăm a[i] cu b[j] și copiem cel mai mic în c." }];
  const snap = (note: string) => res.push({ i, j, c: [...c], cmp, note });
  while (i < a.length && j < b.length) {
    cmp++;
    if (a[i] <= b[j]) { c.push(a[i]); i++; snap(`Comparare ${cmp}: ${a[i - 1]} ≤ ${b[j]}, copiem ${a[i - 1]} din a; i devine ${i + 1}.`); }
    else { c.push(b[j]); j++; snap(`Comparare ${cmp}: ${a[i]} > ${b[j - 1]}, copiem ${b[j - 1]} din b; j devine ${j + 1}.`); }
  }
  if (i < a.length) { while (i < a.length) c.push(a[i++]); snap(`b s-a terminat: copiem restul lui a fără comparări (${cmp} comparări în total).`); }
  else if (j < b.length) { while (j < b.length) c.push(b[j++]); snap(`a s-a terminat: copiem restul lui b fără comparări (${cmp} comparări în total).`); }
  else snap(`Ambii vectori s-au terminat (${cmp} comparări în total).`);
  return res;
}

/** Interclasarea a doi vectori sortați cu doi indici. */
export function MergeDemo() {
  const [ta, setTa] = useState("1 4 7");
  const [tb, setTb] = useState("2 3 9");
  const a = parse(ta, 7).sort((x, y) => x - y), b = parse(tb, 7).sort((x, y) => x - y);
  const steps = useMemo(() => mergeSteps(a, b), [ta, tb]); // eslint-disable-line react-hooks/exhaustive-deps
  const st = useSteps(steps.length);
  const s = steps[st.at];
  const mk = (arr: number[], ptr: number): { cells: Cell[]; mark: Record<number, string> } => ({
    cells: arr.map((x, k) => ({ v: String(x), cls: k < ptr ? "off" : k === ptr ? "hl" : "on" })),
    mark: ptr < arr.length ? { [ptr]: "▲" } : {},
  });
  const A = mk(a, s.i), B = mk(b, s.j);
  const C: Cell[] = Array.from({ length: a.length + b.length }, (_, k) => (k < s.c.length ? { v: String(s.c[k]), cls: "new" } : { v: "", cls: "off" }));
  return (
    <Demo title="Interclasare cu doi indici" hint="Scrie două vectori (cel mult 7 numere; se sortează singuri). Săgeata arată $i$, respectiv $j$; căsuțele cenușii au fost deja copiate.">
      <div className="lec-row">
        <VField id="mg-a" label="a =" value={ta} onChange={(t) => { setTa(t); st.reset(); }} width={170} />
        <VField id="mg-b" label="b =" value={tb} onChange={(t) => { setTb(t); st.reset(); }} width={170} />
      </div>
      <div className="lec-scroll">
        <Row label="a" cells={A.cells} mark={A.mark} />
        <Row label="b" cells={B.cells} mark={B.mark} />
        <Row label="c" cells={C.length ? C : [{ v: "", cls: "off" }]} />
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
    </Demo>
  );
}

type SoStep = { v: number[]; hl: number[]; swaps: number; cmps: number; note: string };

function sortSteps(arr: number[], mode: "selectie" | "bubble"): { steps: SoStep[]; inv: number } {
  const v = [...arr];
  let inv = 0;
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (v[i] > v[j]) inv++;
  let swaps = 0, cmps = 0;
  const res: SoStep[] = [{ v: [...v], hl: [], swaps, cmps, note: "Starea inițială. Apasă „Pasul următor”." }];
  const snap = (hl: number[], note: string) => res.push({ v: [...v], hl, swaps, cmps, note });
  const n = v.length;
  if (mode === "selectie") {
    for (let i = 0; i < n - 1; i++) {
      let m = i;
      for (let j = i + 1; j < n; j++) { cmps++; if (v[j] < v[m]) m = j; }
      if (m !== i) { [v[i], v[m]] = [v[m], v[i]]; swaps++; snap([i, m], `Pasul ${i + 1}: minimul din v[${i + 1}..${n}] este ${v[i]} (poziția ${m + 1}); îl schimbăm cu v[${i + 1}].`); }
      else snap([i], `Pasul ${i + 1}: minimul din v[${i + 1}..${n}] este deja pe poziția ${i + 1}; nu se schimbă nimic.`);
    }
  } else {
    let pass = 0, changed = true;
    while (changed) {
      changed = false; pass++;
      for (let i = 0; i < n - 1; i++) {
        cmps++;
        if (v[i] > v[i + 1]) { [v[i], v[i + 1]] = [v[i + 1], v[i]]; swaps++; changed = true; snap([i, i + 1], `Trecerea ${pass}: v[${i + 1}] > v[${i + 2}], le schimbăm (schimbarea ${swaps}).`); }
      }
    }
    snap([], `Trecerea ${pass} nu mai schimbă nimic: vectorul e sortat.`);
  }
  snap([], `Gata: ${swaps} ${swaps === 1 ? "schimbare" : "schimbări"}, ${cmps} comparări; vectorul are ${inv} inversiuni.`);
  return { steps: res, inv };
}

/** Selecție și bubble sort, cu schimbări, comparări și inversiuni. */
export function SortDemo() {
  const [text, setText] = useState("5 3 8 1 9 2");
  const [mode, setMode] = useState<"selectie" | "bubble">("selectie");
  const arr = parse(text, 9);
  const { steps, inv } = useMemo(() => sortSteps(arr, mode), [text, mode]); // eslint-disable-line react-hooks/exhaustive-deps
  const st = useSteps(steps.length);
  const s = steps[st.at];
  const cells: Cell[] = s.v.map((x, i) => ({ v: String(x), cls: s.hl.includes(i) ? "hl" : "on" }));
  return (
    <Demo title="Selecție și bubble sort" hint="Vector cu cel mult 9 numere. Compară numărul de schimbări cu numărul de inversiuni: la bubble sort sunt egale, la selecție schimbările sunt cel mult $n-1$.">
      <div className="lec-row">
        <VField id="so-v" label="v =" value={text} onChange={(t) => { setText(t); st.reset(); }} width={200} />
        <Pick items={["selecție", "bubble sort"]} value={mode === "selectie" ? "selecție" : "bubble sort"} onPick={(m) => { setMode(m === "selecție" ? "selectie" : "bubble"); st.reset(); }} />
      </div>
      <div className="lec-scroll"><Row label="v" cells={cells} /></div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
      <p className="lec-note">Schimbări: <b className="num">{s.swaps}</b> · comparări: <b className="num">{s.cmps}</b> · inversiuni în vectorul inițial: <b className="num">{inv}</b></p>
    </Demo>
  );
}
