"use client";
// Demonstrațiile din lecția „Matrici”: zone și diagonale, parcurgerea în spirală, transpusă / rotire / oglindire.
import { useMemo, useState } from "react";
import { Controls, Demo, useSteps } from "./widgets";

const clamp = (s: string, lo: number, hi: number, d: number) => {
  const n = Math.floor(Number(s));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d;
};

function NField({ id, label, value, onChange, width = 64 }: { id: string; label: string; value: string; onChange: (v: string) => void; width?: number }) {
  return (
    <div className="lec-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" style={{ width, minWidth: width }} value={value} inputMode="numeric" autoComplete="off" spellCheck={false} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

type Cell = { t: string; cls?: string; onClick?: () => void; label?: string };

/** Grilă de căsuțe (liniile de sus în jos); `cols` coloane. */
function Grid({ cells, cols, caption }: { cells: Cell[]; cols: number; caption: string }) {
  return (
    <div role="group" aria-label={caption} style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 40px)`, gap: 3 }}>
      {cells.map((c, k) => (c.onClick
        ? <button key={k} type="button" className={`str-c${c.cls ? " " + c.cls : ""}`} style={{ minWidth: 40, cursor: "pointer", font: "inherit", fontWeight: 600 }} aria-label={c.label} onClick={c.onClick}>{c.t}</button>
        : <span key={k} className={`str-c${c.cls ? " " + c.cls : ""}`} style={{ minWidth: 40 }} aria-label={c.label}>{c.t}</span>))}
    </div>
  );
}

type Zone = { id: string; text: string; cond: string; test: (i: number, j: number, n: number, d: number, s: number) => boolean; count: (n: number, d: number, s: number) => string };

const ZONES: Zone[] = [
  { id: "p", text: "diagonala principală", cond: "i = j", test: (i, j) => i === j, count: (n) => `${n}` },
  { id: "s", text: "diagonala secundară", cond: "i + j = n + 1", test: (i, j, n) => i + j === n + 1, count: (n) => `${n}` },
  { id: "dp", text: "deasupra principalei", cond: "i < j", test: (i, j) => i < j, count: (n) => `n(n−1)/2 = ${(n * (n - 1)) / 2}` },
  { id: "sp", text: "sub principală", cond: "i > j", test: (i, j) => i > j, count: (n) => `n(n−1)/2 = ${(n * (n - 1)) / 2}` },
  { id: "ds", text: "deasupra secundarei", cond: "i + j < n + 1", test: (i, j, n) => i + j < n + 1, count: (n) => `n(n−1)/2 = ${(n * (n - 1)) / 2}` },
  { id: "ss", text: "sub secundară", cond: "i + j > n + 1", test: (i, j, n) => i + j > n + 1, count: (n) => `n(n−1)/2 = ${(n * (n - 1)) / 2}` },
  { id: "m", text: "marginea", cond: "i ∈ {1,n} sau j ∈ {1,n}", test: (i, j, n) => i === 1 || i === n || j === 1 || j === n, count: (n) => (n >= 2 ? `4n−4 = ${4 * n - 4}` : "1") },
  { id: "N", text: "zona nord", cond: "i < j și i + j < n + 1", test: (i, j, n) => i < j && i + j < n + 1, count: () => "" },
  { id: "S", text: "zona sud", cond: "i > j și i + j > n + 1", test: (i, j, n) => i > j && i + j > n + 1, count: () => "" },
  { id: "V", text: "zona vest", cond: "i > j și i + j < n + 1", test: (i, j, n) => i > j && i + j < n + 1, count: () => "" },
  { id: "E", text: "zona est", cond: "i < j și i + j > n + 1", test: (i, j, n) => i < j && i + j > n + 1, count: () => "" },
  { id: "pd", text: "paralela j − i = d", cond: "j − i = d", test: (i, j, _n, d) => j - i === d, count: (n, d) => `n−|d| = ${Math.max(0, n - Math.abs(d))}` },
  { id: "ps", text: "paralela i + j = s", cond: "i + j = s", test: (i, j, _n, _d, s) => i + j === s, count: () => "" },
];

/** Zonele și diagonalele unei matrici pătratice. */
export function ZonesDemo() {
  const [n0, setN0] = useState("5");
  const [zid, setZid] = useState("dp");
  const [d0, setD0] = useState("1");
  const [s0, setS0] = useState("6");
  const n = clamp(n0, 2, 9, 5), d = clamp(d0, -(n - 1), n - 1, 1), s = clamp(s0, 2, 2 * n, n + 1);
  const z = ZONES.find((x) => x.id === zid)!;
  const cells: Cell[] = [];
  let cnt = 0;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
    const on = z.test(i, j, n, d, s);
    if (on) cnt++;
    cells.push({ t: String((i - 1) * n + j), cls: on ? "hl" : "off", label: `linia ${i}, coloana ${j}` });
  }
  const cond = z.id === "pd" ? `j − i = ${d}` : z.id === "ps" ? `i + j = ${s}` : z.cond;
  return (
    <Demo title="Zonele unei matrici pătratice" hint="Alege $n$ și o zonă: se colorează elementele care respectă condiția, iar numărul lor se compară cu formula. Valorile sunt $1,2,\dots,n^2$ pe linii.">
      <div className="lec-row">
        <NField id="zn-n" label="n =" value={n0} onChange={setN0} />
        {zid === "pd" && <NField id="zn-d" label="d =" value={d0} onChange={setD0} />}
        {zid === "ps" && <NField id="zn-s" label="s =" value={s0} onChange={setS0} />}
      </div>
      <div className="lec-chips">
        {ZONES.map((x) => <button key={x.id} type="button" className="lec-chip" aria-pressed={zid === x.id} onClick={() => setZid(x.id)}>{x.text}</button>)}
      </div>
      <div className="lec-scroll"><Grid cells={cells} cols={n} caption={`Matrice ${n} pe ${n}, zona ${z.text}`} /></div>
      <p className="lec-note" aria-live="polite">Condiția: <code>{cond}</code>. Elemente: <b className="num">{cnt}</b>{z.count(n, d, s) ? <> (formula: {z.count(n, d, s)})</> : null}. Suma lor: <b className="num">{cells.reduce((a, c, k) => a + (c.cls === "hl" ? k + 1 : 0), 0)}</b>.</p>
    </Demo>
  );
}

type SpStep = { order: number[]; cur: number; b: [number, number, number, number]; note: string };

function spiralSteps(n: number, m: number): SpStep[] {
  const order = new Array(n * m).fill(0);
  let cnt = 0;
  const res: SpStep[] = [{ order: [...order], cur: -1, b: [1, n, 1, m], note: "li=1, ls=n, ci=1, cs=m. Apasă „Pasul următor”." }];
  let li = 1, ls = n, ci = 1, cs = m;
  const visit = (i: number, j: number, side: string) => {
    order[(i - 1) * m + (j - 1)] = ++cnt;
    res.push({ order: [...order], cur: (i - 1) * m + (j - 1), b: [li, ls, ci, cs], note: `Elementul ${cnt}: a[${i}][${j}] (${side}). li=${li}, ls=${ls}, ci=${ci}, cs=${cs}.` });
  };
  while (li <= ls && ci <= cs) {
    for (let j = ci; j <= cs; j++) visit(li, j, "latura de sus");
    for (let i = li + 1; i <= ls; i++) visit(i, cs, "latura din dreapta");
    if (li < ls) for (let j = cs - 1; j >= ci; j--) visit(ls, j, "latura de jos");
    if (ci < cs) for (let i = ls - 1; i > li; i--) visit(i, ci, "latura din stânga");
    li++; ls--; ci++; cs--;
    if (cnt < n * m) res.push({ order: [...order], cur: -1, b: [li, ls, ci, cs], note: `Tura s-a încheiat: marginile se restrâng, li=${li}, ls=${ls}, ci=${ci}, cs=${cs}.` });
  }
  return res;
}

/** Parcurgerea în spirală, cu marginile li, ls, ci, cs. */
export function SpiralDemo() {
  const [n0, setN0] = useState("4");
  const [m0, setM0] = useState("4");
  const n = clamp(n0, 1, 6, 4), m = clamp(m0, 1, 6, 4);
  const steps = useMemo(() => spiralSteps(n, m), [n, m]);
  const st = useSteps(steps.length);
  const s = steps[st.at];
  const [li, ls, ci, cs] = s.b;
  const cells: Cell[] = s.order.map((o, k) => {
    const i = Math.floor(k / m) + 1, j = (k % m) + 1;
    const inside = i >= li && i <= ls && j >= ci && j <= cs;
    return { t: o ? String(o) : "", cls: k === s.cur ? "hl" : o ? "new" : inside ? "on" : "off", label: `linia ${i}, coloana ${j}${o ? `, vizitat al ${o}-lea` : ""}` };
  });
  return (
    <Demo title="Parcurgerea în spirală" hint="Alege dimensiunile (1–6). Numărul din căsuță arată ordinea vizitării; zona albastră este cea rămasă între marginile $li$, $ls$, $ci$, $cs$.">
      <div className="lec-row"><NField id="sp-n" label="n =" value={n0} onChange={(v) => { setN0(v); st.reset(); }} /><NField id="sp-m" label="m =" value={m0} onChange={(v) => { setM0(v); st.reset(); }} /></div>
      <div className="lec-scroll"><Grid cells={cells} cols={m} caption={`Matrice ${n} pe ${m} parcursă în spirală`} /></div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
    </Demo>
  );
}

type Mode = "transpusa" | "rotire" | "oglindire";
const MODES: { id: Mode; text: string }[] = [
  { id: "transpusa", text: "transpusa" },
  { id: "rotire", text: "rotire 90° (acele de ceasornic)" },
  { id: "oglindire", text: "oglindire pe orizontală" },
];

function dest(mode: Mode, i: number, j: number, n: number, m: number): [number, number] {
  if (mode === "transpusa") return [j, i];
  if (mode === "rotire") return [j, n + 1 - i];
  return [i, m + 1 - j];
}

/** Unde ajunge a[i][j] la transpunere, rotire și oglindire. */
export function TransformDemo() {
  const [n0, setN0] = useState("2");
  const [m0, setM0] = useState("3");
  const [mode, setMode] = useState<Mode>("rotire");
  const [sel, setSel] = useState<[number, number]>([2, 2]);
  const n = clamp(n0, 1, 4, 2), m = clamp(m0, 1, 4, 3);
  const i0 = Math.min(sel[0], n), j0 = Math.min(sel[1], m);
  const [bi, bj] = dest(mode, i0, j0, n, m);
  const [bn, bm] = mode === "oglindire" ? [n, m] : [m, n];
  const A: Cell[] = [];
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) A.push({ t: String((i - 1) * m + j), cls: i === i0 && j === j0 ? "hl" : "on", onClick: () => setSel([i, j]), label: `a[${i}][${j}]` });
  const B: Cell[] = new Array(bn * bm).fill(null);
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const [r, c] = dest(mode, i, j, n, m);
    B[(r - 1) * bm + (c - 1)] = { t: String((i - 1) * m + j), cls: r === bi && c === bj ? "hl" : "new", label: `b[${r}][${c}]` };
  }
  const formula = mode === "transpusa" ? "b[j][i] = a[i][j]" : mode === "rotire" ? "b[j][n+1−i] = a[i][j]" : "b[i][m+1−j] = a[i][j]";
  return (
    <Demo title="Transpusă, rotire, oglindire" hint="Alege dimensiunile $n\times m$ (1–4) și transformarea, apoi apasă un element din $A$: se luminează locul unde ajunge în $B$.">
      <div className="lec-row"><NField id="tf-n" label="n =" value={n0} onChange={setN0} /><NField id="tf-m" label="m =" value={m0} onChange={setM0} /></div>
      <div className="lec-chips">
        {MODES.map((x) => <button key={x.id} type="button" className="lec-chip" aria-pressed={mode === x.id} onClick={() => setMode(x.id)}>{x.text}</button>)}
      </div>
      <div className="lec-scroll" style={{ display: "flex", gap: 36, alignItems: "flex-start", flexWrap: "wrap", paddingTop: 8 }}>
        <div><p className="lec-cap">A ({n}×{m})</p><Grid cells={A} cols={m} caption="Matricea A" /></div>
        <div><p className="lec-cap">B ({bn}×{bm})</p><Grid cells={B} cols={bm} caption="Matricea B" /></div>
      </div>
      <p className="lec-note" aria-live="polite">Formula: <code>{formula}</code>. Elementul <code>a[{i0}][{j0}]</code> = {(i0 - 1) * m + j0} ajunge în <code>b[{bi}][{bj}]</code>.</p>
    </Demo>
  );
}
