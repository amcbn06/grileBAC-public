"use client";
// Demonstrațiile din rezolvarea simulării BAC (decembrie 2025, MI): urmărirea unui apel recursiv, algoritmul lui Euclid scalat,
// completarea unui tablou, numere aproape prime, anagrame și fereastra cu exact două apariții.
import { useMemo, useState } from "react";
import { Controls, Demo, useSteps } from "./widgets";
import { Inline } from "./Inline";

const num = (s: string, fallback: number) => {
  const n = Math.floor(Number(s));
  return Number.isFinite(n) ? n : fallback;
};

function Field({ id, label, value, onChange, width = 90, inputMode = "numeric" }: { id: string; label: string; value: string; onChange: (v: string) => void; width?: number; inputMode?: "numeric" | "text" }) {
  return (
    <div className="lec-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" style={{ width, minWidth: width }} value={value} inputMode={inputMode} autoComplete="off" spellCheck={false} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/** Dreapta numerelor cu intervalul [-5,2] și punctele 3, 5, 8 (itemul I.1). */
export function NumberLine() {
  const X = (v: number) => 30 + (v + 6) * 38;
  return (
    <figure className="lec-fig">
      <svg className="g-svg" viewBox="0 0 640 110" style={{ maxWidth: 640 }} role="img" aria-label="Dreapta numerelor: intervalul de la −5 la 2 și punctele 3, 5 și 8">
        <line x1={X(-6.6)} x2={X(9.6)} y1="60" y2="60" stroke="var(--text)" strokeWidth="1.6" />
        {Array.from({ length: 15 }, (_, k) => k - 5).map((v) => (
          <g key={v}>
            <line x1={X(v)} x2={X(v)} y1="55" y2="65" stroke="var(--text)" />
            <text x={X(v)} y="82" textAnchor="middle" className="g-text">{v}</text>
          </g>
        ))}
        <line x1={X(-5)} x2={X(2)} y1="60" y2="60" stroke="var(--lec-blue)" strokeWidth="6" strokeLinecap="round" />
        <circle cx={X(-5)} cy="60" r="5" fill="var(--lec-blue)" /><circle cx={X(2)} cy="60" r="5" fill="var(--lec-blue)" />
        {[3, 5, 8].map((v) => <circle key={v} cx={X(v)} cy="60" r="5" fill="var(--lec-amber)" />)}
        <text x={X(-1.5)} y="38" textAnchor="middle" className="g-text t-blue">a ≥ −5 și a ≤ 2</text>
        <text x={X(5.5)} y="38" textAnchor="middle" className="g-text" style={{ fill: "var(--lec-amber)" }}>a = 3 sau 5 sau 8</text>
      </svg>
    </figure>
  );
}

type CallStep = { note: string; stack: number[]; out: string[] };

/** f(x) din itemul I.2: apelul recursiv urmărit pas cu pas. */
export function CallTrace() {
  const [x0, setX0] = useState("2");
  const x = Math.min(5, Math.max(0, num(x0, 2)));
  const steps = useMemo(() => {
    const out: string[] = [], stack: number[] = [], res: CallStep[] = [{ note: `Apelăm f(${x}). Apasă „Pasul următor”.`, stack: [], out: [] }];
    const snap = (note: string) => res.push({ note, stack: [...stack], out: [...out] });
    const f = (v: number) => {
      stack.push(v);
      snap(`Intrăm în f(${v}). ${v > 0 ? `Condiția x>0 e adevărată, deci apelăm f(${v - 1}).` : "Condiția x>0 e falsă, deci sărim direct la ultimul afișat."}`);
      if (v > 0) {
        f(v - 1);
        out.push(String(v + 1));
        snap(`Ne-am întors în f(${v}): afișăm x+1=${v + 1}.`);
      }
      out.push(String(v));
      snap(`În f(${v}) afișăm x=${v}.`);
      stack.pop();
    };
    f(x);
    return res;
  }, [x]);
  const st = useSteps(steps.length);
  const s = steps[st.at];
  return (
    <Demo title="Apelul f(x), pas cu pas" hint="Alege valoarea lui x (0–5). Stiva arată apelurile deschise, iar afișările apar în ordinea în care se fac.">
      <div className="lec-row">
        <Field id="ct-x" label="x =" value={x0} onChange={(v) => { setX0(v); st.reset(); }} width={64} />
      </div>
      <div className="lec-demo-body">
        <div className="lec-demo-fig">
          <p className="lec-cap">Stiva apelurilor</p>
          <div className="lec-stack">
            {s.stack.length === 0 && <span className="muted">goală</span>}
            {s.stack.map((v, i) => <div key={i} className={i === s.stack.length - 1 ? "top" : ""} style={{ marginLeft: i * 14 }}>f({v})</div>)}
          </div>
        </div>
        <div className="lec-demo-side">
          <p className="lec-cap">Afișat până acum</p>
          <div className="lec-cells">{s.out.length ? s.out.map((v, i) => <span key={i} className="cell-on">{v}</span>) : <span className="muted">nimic</span>}</div>
        </div>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
    </Demo>
  );
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** Algoritmul din II.1: (x,y) → (2y, 2·(x mod y)), cât timp y>0. */
export function EuclidTrace() {
  const [xs, setXs] = useState("15");
  const [ys, setYs] = useState("25");
  const x0 = Math.min(1e6, Math.max(0, num(xs, 15))), y0 = Math.min(1e6, Math.max(0, num(ys, 25)));
  const { rows, out } = useMemo(() => {
    let x = x0, y = y0;
    const rows: { it: number; x: number; y: number; z: number; nx: number; ny: number }[] = [];
    while (y > 0 && rows.length < 60) {
      const z = x % y; // bucla interioară (scăderi repetate) lasă în x restul împărțirii
      const nx = 2 * y, ny = 2 * z;
      rows.push({ it: rows.length + 1, x, y, z, nx, ny });
      x = nx; y = ny;
    }
    return { rows, out: x };
  }, [x0, y0]);
  const k = rows.length, d = gcd(x0, y0);
  return (
    <Demo title="II.1: ce afișează algoritmul" hint="Schimbă x și y. Fiecare rând e o iterație a buclei exterioare; la final se afișează x, iar formula $2^k\cdot\operatorname{cmmdc}(x,y)$ trebuie să dea același număr.">
      <div className="lec-row">
        <Field id="eu-x" label="x =" value={xs} onChange={setXs} width={90} />
        <Field id="eu-y" label="y =" value={ys} onChange={setYs} width={90} />
        <div className="lec-chips">
          {[["15", "25"], ["12", "3"], ["7", "0"], ["40", "24"]].map(([a, b]) => (
            <button key={a + b} type="button" className="lec-chip" aria-pressed={xs === a && ys === b} onClick={() => { setXs(a); setYs(b); }}>({a}, {b})</button>
          ))}
        </div>
      </div>
      <div className="lec-scroll">
        <table className="lec-mini">
          <thead><tr><th>iterația</th><th>(x, y) la intrare</th><th>z = x mod y</th><th>x ← 2y</th><th>y ← 2z</th></tr></thead>
          <tbody>
            {rows.map((r) => <tr key={r.it}><td>{r.it}</td><td className="num">({r.x}, {r.y})</td><td className="num">{r.z}</td><td className="num">{r.nx}</td><td className="num">{r.ny}</td></tr>)}
            {rows.length === 0 && <tr><td colSpan={5} className="muted">y = 0 de la început: bucla nu se execută.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="lec-note" aria-live="polite">
        <Inline text={`Se afișează $x=${out}$. ${y0 === 0 ? "" : `Au fost $k=${k}$ iterații, $\\operatorname{cmmdc}(${x0},${y0})=${d}$ și $2^{${k}}\\cdot${d}=${2 ** k * d}$.`}${y0 > 0 && 2 ** k * d === out ? " Coincide." : ""}`} />
      </p>
    </Demo>
  );
}

/** II.3: tabloul 4×5 completat linie cu linie, cu formule diferite după paritatea liniei. */
export function MatrixFill() {
  const cells = Array.from({ length: 20 }, (_, k) => ({ i: Math.floor(k / 5), j: k % 5 }));
  const val = (i: number, j: number) => (i % 2 === 0 ? 5 * (i + 1) - j : 5 * i + j + 1);
  const st = useSteps(21);
  const cur = st.at === 0 ? null : cells[st.at - 1];
  return (
    <Demo title="Completarea tabloului, element cu element" hint="Parcurgerea e pe linii. Culoarea arată paritatea liniei, adică formula folosită.">
      <div className="lec-scroll">
        <table className="lec-grid">
          <thead><tr><th />{[0, 1, 2, 3, 4].map((j) => <th key={j}>j={j}</th>)}</tr></thead>
          <tbody>
            {[0, 1, 2, 3].map((i) => (
              <tr key={i}>
                <th scope="row">i={i}</th>
                {[0, 1, 2, 3, 4].map((j) => {
                  const k = i * 5 + j, filled = k < st.at, now = cur && cur.i === i && cur.j === j;
                  return <td key={j} className={`${filled ? (i % 2 ? "odd" : "even") : "empty"}${now ? " now" : ""}`}>{filled ? val(i, j) : ""}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">
        {cur
          ? <Inline text={cur.i % 2 === 0
            ? `$i=${cur.i}$ e par: $a[${cur.i}][${cur.j}]=5(i+1)-j=${5 * (cur.i + 1)}-${cur.j}=${val(cur.i, cur.j)}$ (valorile scad pe linie).`
            : `$i=${cur.i}$ e impar: $a[${cur.i}][${cur.j}]=5i+j+1=${5 * cur.i}+${cur.j}+1=${val(cur.i, cur.j)}$ (valorile cresc pe linie).`} />
          : "Tabloul e gol. Apasă „Pasul următor”."}
      </p>
    </Demo>
  );
}

function smallestFactor(n: number): number {
  for (let p = 2; p * p <= n; p++) if (n % p === 0) return p;
  return n;
}
const isPrime = (n: number) => n >= 2 && smallestFactor(n) === n;
/** n = p·q cu p, q prime distincte. */
function almostPrime(n: number): { ok: boolean; text: string } {
  if (n < 2) return { ok: false, text: "—" };
  const p = smallestFactor(n);
  if (p === n) return { ok: false, text: "prim" };
  const q = n / p;
  if (isPrime(q) && q !== p) return { ok: true, text: `${p}·${q}` };
  const f: string[] = [];
  for (let m = n, d = 2; m > 1; ) {
    if (d * d > m) { f.push(String(m)); break; }
    if (m % d === 0) { f.push(String(d)); m /= d; } else d++;
  }
  return { ok: false, text: f.join("·") };
}

/** III.1: numere aproape prime într-un interval, cu c (primul de la a) și d (ultimul de la b). */
export function AlmostPrime() {
  const [as, setAs] = useState("5");
  const [bs, setBs] = useState("16");
  const a = Math.min(1e9, Math.max(1, num(as, 5))), b = Math.min(1e9, Math.max(1, num(bs, 16)));
  const r = useMemo(() => {
    if (a > b) return null;
    let c = a, ck = 1;
    while (c <= b && !almostPrime(c).ok) { c++; ck++; }
    let d = b, dk = 1;
    while (d >= a && !almostPrime(d).ok) { d--; dk++; }
    const none = c > b;
    return { c, d, ck, dk, none, zero: none || c === d };
  }, [a, b]);
  const show = a <= b && b - a < 40;
  return (
    <Demo title="III.1: numerele aproape prime dintr-un interval" hint="Verzi sunt numerele de forma $p\cdot q$ cu $p,q$ prime distincte. Parcurgerea de la $a$ în sus dă $c$, cea de la $b$ în jos dă $d$.">
      <div className="lec-row">
        <Field id="ap-a" label="a =" value={as} onChange={setAs} width={110} />
        <Field id="ap-b" label="b =" value={bs} onChange={setBs} width={110} />
        <div className="lec-chips">
          {[["5", "16"], ["1", "1000000000"], ["7", "7"], ["24", "28"]].map(([x, y]) => (
            <button key={x + y} type="button" className="lec-chip" aria-pressed={as === x && bs === y} onClick={() => { setAs(x); setBs(y); }}>[{x}, {y}]</button>
          ))}
        </div>
      </div>
      {show && (
        <div className="lec-tiles">
          {Array.from({ length: b - a + 1 }, (_, k) => a + k).map((n) => {
            const t = almostPrime(n);
            return <div key={n} className={`tile${t.ok ? " ok" : ""}${r && !r.none && (n === r.c || n === r.d) ? " pick" : ""}`}><b>{n}</b><span>{t.text}</span></div>;
          })}
        </div>
      )}
      {!show && a <= b && <p className="muted">Intervalul e prea mare ca să fie desenat; rezultatul se calculează totuși.</p>}
      <p className="lec-note" aria-live="polite">
        {a > b
          ? "Alege a ≤ b."
          : r!.none
            ? "Niciun număr aproape prim în interval: se afișează 0 0."
            : <Inline text={`De la $a$ în sus: primul aproape prim e $c=${r!.c}$, după ${r!.ck} verificări. De la $b$ în jos: $d=${r!.d}$, după ${r!.dk} verificări. ${r!.zero ? "Cele două coincid, deci există un singur număr: se afișează $0\\ 0$." : `Se afișează $${r!.c}\\ ${r!.d}$.`}`} />}
      </p>
    </Demo>
  );
}

/** III.2: cuvintele care nu sunt anagrame ale lui c. */
export function Anagrams() {
  const [s, setS] = useState("anagrama numelui adina este diana scris cu litere mici");
  const [c, setC] = useState("diana");
  const sort = (w: string) => [...w].sort().join("");
  const words = s.split(/ +/).filter(Boolean);
  const cs = sort(c.trim());
  const rows = words.map((w) => ({ w, sorted: sort(w), ana: w.length === c.trim().length && sort(w) === cs }));
  const rez = rows.filter((r) => !r.ana).map((r) => r.w).join(" ");
  return (
    <Demo title="III.2: cine e anagramă a lui c" hint="Scrie un șir și un cuvânt c. Un cuvânt e anagramă a lui c dacă, după sortarea literelor, ies șiruri identice.">
      <div className="lec-row">
        <Field id="an-s" label="Șirul s" value={s} onChange={setS} width={360} inputMode="text" />
        <Field id="an-c" label="Cuvântul c" value={c} onChange={setC} width={120} inputMode="text" />
        <button type="button" className="linkbtn" onClick={() => { setS("adina este numele ei"); setC("dana"); }}>Exemplul 2 din enunț</button>
      </div>
      <div className="lec-scroll">
        <table className="lec-mini">
          <thead><tr><th>cuvânt</th><th>sortat</th><th>c sortat</th><th>anagramă?</th><th>în rezultat?</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}><td><code>{r.w}</code></td><td><code>{r.sorted}</code></td><td><code>{cs}</code></td><td>{r.ana ? "da" : "nu"}</td><td>{r.ana ? "nu" : "da"}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="lec-note" aria-live="polite">Rezultat: <code>{rez || "nu exista"}</code></p>
    </Demo>
  );
}

/** III.3: cea mai lungă secvență cu exact două apariții ale lui c, algoritmul cu p0, p1, p2 (memorie O(1)). */
export function Window() {
  const [ds, setDs] = useState("1 2 3 1 5 0 1 4 8 5 9 9 3 2 5 8 9 2 6 7 3 5 6 7 8");
  const [cs, setCs] = useState("5");
  const a = ds.split(/[^0-9]+/).filter(Boolean).slice(0, 60).map(Number);
  const c = Math.min(9, Math.max(0, num(cs, 5)));
  const n = a.length;
  const trace = useMemo(() => {
    let p0 = 0, p1 = 0, p2 = 0, cnt = 0, best = 0, bl = 0, br = 0;
    const steps = [{ i: 0, p0, p1, p2, best, bl, br, note: "Citim șirul o singură dată, element cu element." }];
    for (let i = 1; i <= n; i++) {
      let note = `a[${i}]=${a[i - 1]}: nu e ${c}.`;
      if (a[i - 1] === c) {
        cnt++;
        if (cnt === 1) { p1 = i; note = `Prima apariție a lui ${c}, pe poziția ${i}: p₁=${i}.`; }
        else if (cnt === 2) { p2 = i; note = `A doua apariție, pe poziția ${i}: p₂=${i}.`; }
        else {
          const len = i - p0 - 1;
          note = `Apariția a treia pe poziția ${i}: secvența cu exact p₁ și p₂ merge de la ${p0 + 1} la ${i - 1}, lungime ${len}. Mutăm: p₀=${p1}, p₁=${p2}, p₂=${i}.`;
          if (len > best) { best = len; bl = p0 + 1; br = i - 1; }
          p0 = p1; p1 = p2; p2 = i;
        }
      }
      steps.push({ i, p0, p1, p2, best, bl, br, note });
    }
    if (cnt >= 2) {
      const len = n - p0;
      let note = `Final: ultima secvență merge de la ${p0 + 1} la ${n}, lungime ${len}.`;
      if (len > best) { best = len; bl = p0 + 1; br = n; }
      steps.push({ i: n, p0, p1, p2, best, bl, br, note: `${note} Răspuns: ${best}.` });
    } else steps.push({ i: n, p0, p1, p2, best: 0, bl: 0, br: 0, note: `${c} apare de mai puțin de două ori, deci răspunsul e 0.` });
    return steps;
  }, [a.join(","), c, n]); // eslint-disable-line react-hooks/exhaustive-deps
  const st = useSteps(trace.length);
  const s = trace[st.at];
  const finished = st.at === st.len - 1;
  const win = finished && s.best > 0 ? [s.bl, s.br] : null;
  return (
    <Demo title="III.3: secvența cu exact două apariții" hint="Rulează algoritmul cu $p_0,p_1,p_2$ pe șirul tău. La final, secvența maximă se colorează.">
      <div className="lec-row">
        <Field id="wi-c" label="Cifra c" value={cs} onChange={(v) => { setCs(v); st.reset(); }} width={64} />
        <Field id="wi-a" label="Cifrele șirului" value={ds} onChange={(v) => { setDs(v); st.reset(); }} width={420} inputMode="text" />
      </div>
      <div className="lec-scroll">
        <div className="lec-arr">
          {a.map((v, k) => {
            const pos = k + 1, read = pos <= s.i;
            const cls = `${v === c && read ? "hit" : ""}${win && pos >= win[0] && pos <= win[1] ? " in" : ""}${!read ? " unread" : ""}`;
            const tag = pos === s.p0 && s.p0 > 0 ? "p₀" : pos === s.p1 && s.p1 > 0 ? "p₁" : pos === s.p2 && s.p2 > 0 ? "p₂" : "";
            return <div key={k} className={cls}><small>{pos}</small><b>{v}</b><em>{tag}</em></div>;
          })}
        </div>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note} <span className="muted">Cea mai bună lungime până acum: {s.best}.</span></p>
    </Demo>
  );
}
