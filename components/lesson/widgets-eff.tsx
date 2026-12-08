"use client";
// Demonstrațiile din lecția „Eficiență și complexitate”: creșterea funcțiilor, numărarea execuțiilor unui ciclu, numărul de pași la algoritmi clasici.
import { useMemo, useState } from "react";
import { Demo } from "./widgets";

const clamp = (s: string, lo: number, hi: number, d: number) => {
  const n = Math.floor(Number(s));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d;
};

function NField({ id, label, value, onChange, width = 100 }: { id: string; label: string; value: string; onChange: (v: string) => void; width?: number }) {
  return (
    <div className="lec-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" style={{ width, minWidth: width }} value={value} inputMode="numeric" autoComplete="off" spellCheck={false} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

const LIMIT = 1e8;

function fmt(x: number): string {
  if (!Number.isFinite(x) || x >= 1e15) return "peste 10¹⁵";
  if (x >= 1e9) return x.toExponential(2).replace("e+", "·10^");
  return Math.round(x).toLocaleString("ro-RO");
}

const GROWTH: { name: string; f: (n: number) => number }[] = [
  { name: "log n", f: (n) => Math.log2(n) },
  { name: "√n", f: (n) => Math.sqrt(n) },
  { name: "n", f: (n) => n },
  { name: "n log n", f: (n) => n * Math.log2(n) },
  { name: "n²", f: (n) => n * n },
  { name: "n³", f: (n) => n ** 3 },
  { name: "2ⁿ", f: (n) => 2 ** n },
  { name: "n!", f: (n) => (n > 170 ? Infinity : Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a * b, 1)) },
];

/** Cât de repede cresc clasele de complexitate și care încap în o secundă (~10⁸ operații). */
export function Growth() {
  const [n0, setN0] = useState("20");
  const n = clamp(n0, 1, 1e9, 20);
  return (
    <Demo title="Creșterea funcțiilor" hint="Alege $n$ (până la $10^9$). Se estimează $10^8$ operații simple pe secundă; verde = încape într-o secundă, roșu = nu încape.">
      <div className="lec-row"><NField id="gr-n" label="n =" value={n0} onChange={setN0} /></div>
      <div className="lec-scroll">
        <table className="lec-table" style={{ minWidth: 380 }}>
          <thead><tr><th scope="col">funcție</th><th scope="col">valoare</th><th scope="col">timp estimat</th></tr></thead>
          <tbody>
            {GROWTH.map((g) => {
              const v = g.f(n), t = v / LIMIT;
              const ok = t <= 1;
              return (
                <tr key={g.name}>
                  <th scope="row" style={{ textAlign: "left" }}><code>{g.name}</code></th>
                  <td className="num">{fmt(v)}</td>
                  <td style={{ color: ok ? "var(--lec-grn)" : "var(--lec-red)", fontWeight: 600 }}>{ok ? (t < 0.001 ? "sub o milisecundă" : `≈ ${(t * 1000).toFixed(t < 0.01 ? 1 : 0)} ms`) : t > 3.15e7 ? "peste un an" : t > 86400 ? `≈ ${(t / 86400).toExponential(1)} zile` : `≈ ${t >= 10 ? Math.round(t) : t.toFixed(1)} s`}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Demo>
  );
}

type Loop = { id: string; code: string; count: (n: number) => number; formula: string; order: string };

const LOOPS: Loop[] = [
  { id: "A", code: "for (i=1; i<=n; i++)", count: (n) => n, formula: "n", order: "O(n)" },
  { id: "B", code: "for (i=1; i<=n; i*=2)", count: (n) => { let c = 0; for (let i = 1; i <= n; i *= 2) c++; return c; }, formula: "⌊log₂ n⌋ + 1", order: "O(log n)" },
  { id: "C", code: "for (i=1; i<=n; i++)\n  for (j=1; j<=n; j++)", count: (n) => n * n, formula: "n²", order: "O(n²)" },
  { id: "D", code: "for (i=1; i<=n; i++)\n  for (j=1; j<=i; j++)", count: (n) => (n * (n + 1)) / 2, formula: "n(n+1)/2", order: "O(n²)" },
  { id: "E", code: "for (i=1; i<=n; i++)\n  for (j=1; j<=n; j*=2)", count: (n) => { let k = 0; for (let j = 1; j <= n; j *= 2) k++; return n * k; }, formula: "n·(⌊log₂ n⌋ + 1)", order: "O(n log n)" },
  { id: "F", code: "for (i=1; i<=n; i++)\n  for (j=i; j<=n; j+=i)", count: (n) => { let c = 0; for (let i = 1; i <= n; i++) c += Math.floor(n / i); return c; }, formula: "Σ ⌊n/i⌋ ≈ n ln n", order: "O(n log n)" },
  { id: "G", code: "for (i=1; i*i<=n; i++)", count: (n) => Math.floor(Math.sqrt(n + 1e-9)), formula: "⌊√n⌋", order: "O(√n)" },
  { id: "H", code: "for (i=0; i<n; i+=3)", count: (n) => Math.ceil(n / 3), formula: "⌈n/3⌉", order: "O(n)" },
  { id: "I", code: "for (i=1; i<=n; i++)\n  for (j=1; j*j<=i; j++)", count: (n) => { let c = 0; for (let i = 1; i <= n; i++) c += Math.floor(Math.sqrt(i + 1e-9)); return c; }, formula: "Σ ⌊√i⌋", order: "O(n√n)" },
];

/** Câte execuții are corpul unui ciclu, pentru modelele din lecție. */
export function LoopCount() {
  const [n0, setN0] = useState("16");
  const [id, setId] = useState("D");
  const n = clamp(n0, 1, 20000, 16);
  const L = LOOPS.find((x) => x.id === id)!;
  const c = useMemo(() => L.count(n), [L, n]);
  return (
    <Demo title="Câte ori se execută corpul?" hint="Alege un model de ciclu și $n$ (până la 20000); numărul exact se calculează și se compară cu formula și cu ordinul de complexitate.">
      <div className="lec-row"><NField id="lc-n" label="n =" value={n0} onChange={setN0} /></div>
      <div className="lec-chips">
        {LOOPS.map((x) => <button key={x.id} type="button" className="lec-chip" aria-pressed={id === x.id} onClick={() => setId(x.id)}>{x.id}</button>)}
      </div>
      <pre className="lec-note" style={{ margin: "8px 0", fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}>{L.code}{"\n"}  c++;</pre>
      <p className="lec-note" aria-live="polite">Pentru n = {n}: <b className="num">{c.toLocaleString("ro-RO")}</b> execuții. Formula: <code>{L.formula}</code>. Ordinul: <code>{L.order}</code>.</p>
    </Demo>
  );
}

type Algo = "binara" | "prim" | "euclid" | "putere" | "fib";
const ALGOS: { id: Algo; text: string; label: string; two?: boolean }[] = [
  { id: "binara", text: "căutare binară", label: "n =" },
  { id: "prim", text: "primalitate", label: "N =" },
  { id: "euclid", text: "Euclid", label: "a =", two: true },
  { id: "putere", text: "putere rapidă", label: "e =" },
  { id: "fib", text: "Fibonacci recursiv", label: "n =" },
];

const fibCalls = (n: number) => { let a = 1, b = 1; for (let i = 2; i <= n; i++) [a, b] = [b, a + b]; return n < 2 ? 1 : 2 * b - 1; };
const fibVal = (n: number) => { let a = 0, b = 1; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; return a; };

/** Numărul exact de pași la algoritmi clasici, față de varianta naivă. */
export function StepCount() {
  const [algo, setAlgo] = useState<Algo>("euclid");
  const [x0, setX0] = useState("1000");
  const [y0, setY0] = useState("625");
  const A = ALGOS.find((a) => a.id === algo)!;
  let text: React.ReactNode;
  if (algo === "binara") {
    const n = clamp(x0, 1, 1e12, 1000);
    const k = Math.floor(Math.log2(n)) + 1;
    text = <>Căutarea binară: cel mult <b className="num">{k}</b> comparări (⌊log₂ {n}⌋ + 1); cea secvențială: <b className="num">{n.toLocaleString("ro-RO")}</b>.</>;
  } else if (algo === "prim") {
    const N = clamp(x0, 2, 1e12, 10007);
    let steps = 0, d = 2, div: number | null = null;
    for (; d * d <= N; d++) { steps++; if (N % d === 0) { div = d; break; } }
    text = <>N = {N}: {div ? <>primul divizor este {div}, găsit după <b className="num">{steps}</b> pași</> : <>este prim; ciclul <code>d*d&lt;=N</code> face <b className="num">{steps}</b> pași</>}, față de <b className="num">{(N - 2).toLocaleString("ro-RO")}</b> pentru <code>d&lt;N</code>.</>;
  } else if (algo === "euclid") {
    let a = clamp(x0, 0, 1e15, 1000), b = clamp(y0, 0, 1e15, 625), steps = 0;
    const path: string[] = [`(${a},${b})`];
    while (b && steps < 200) { [a, b] = [b, a % b]; steps++; path.push(`(${a},${b})`); }
    text = <>Pașii: <code>{path.join(" → ")}</code>. <b className="num">{steps}</b> pași, cmmdc = <b className="num">{a}</b>.</>;
  } else if (algo === "putere") {
    const e = clamp(x0, 0, 1e18, 13);
    const bin = e.toString(2);
    const ones = bin.split("").filter((c) => c === "1").length;
    text = <>e = {e} = {bin}₂: <b className="num">{bin.length}</b> pătrate și <b className="num">{ones}</b> înmulțiri cu b, adică <b className="num">{bin.length + ones}</b> înmulțiri, față de <b className="num">{e}</b> la varianta naivă.</>;
  } else {
    const n = clamp(x0, 0, 40, 10);
    text = <>F({n}) = {fibVal(n).toLocaleString("ro-RO")}. Recursiv: <b className="num">{fibCalls(n).toLocaleString("ro-RO")}</b> apeluri (2·F(n+1)−1); iterativ: <b className="num">{Math.max(n - 1, 0)}</b> pași; cu memorare: <b className="num">{n < 2 ? 1 : 2 * n - 1}</b> apeluri.</>;
  }
  return (
    <Demo title="Câți pași face algoritmul?" hint="Alege algoritmul și datele de intrare; se numără exact pașii, ca în programele din lecție.">
      <div className="lec-chips">
        {ALGOS.map((a) => <button key={a.id} type="button" className="lec-chip" aria-pressed={algo === a.id} onClick={() => setAlgo(a.id)}>{a.text}</button>)}
      </div>
      <div className="lec-row">
        <NField id="sc-x" label={A.label} value={x0} onChange={setX0} width={150} />
        {A.two && <NField id="sc-y" label="b =" value={y0} onChange={setY0} width={150} />}
      </div>
      <p className="lec-note" aria-live="polite">{text}</p>
    </Demo>
  );
}
