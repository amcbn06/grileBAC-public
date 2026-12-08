"use client";
// Demonstrațiile din lecția „Recursivitate”: stiva apelurilor la factorial, ordinea efectelor, arborele de apeluri la Fibonacci, Hanoi.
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

type FStep = { note: string; stack: { n: number; ret?: number }[] };

/** Stiva apelurilor la fact(n): coborâre, caz de bază, urcare cu valorile întoarse. */
export function FactStack() {
  const [n0, setN0] = useState("3");
  const n = clamp(n0, 0, 8, 3);
  const steps = useMemo(() => {
    const res: FStep[] = [{ note: `Apelăm fact(${n}). Apasă „Pasul următor”.`, stack: [] }];
    const stack: { n: number; ret?: number }[] = [];
    const snap = (note: string) => res.push({ note, stack: stack.map((x) => ({ ...x })) });
    const f = (v: number): number => {
      stack.push({ n: v });
      snap(v === 0 ? "fact(0): cazul de bază, întoarce 1 fără alt apel." : `Intrăm în fact(${v}): nu e caz de bază, apelăm fact(${v - 1}).`);
      const r = v === 0 ? 1 : v * f(v - 1);
      if (v > 0) { stack[stack.length - 1].ret = r; snap(`Ne întoarcem în fact(${v}): ${v}·${r / v} = ${r}.`); }
      else stack[stack.length - 1].ret = 1;
      if (v === 0) snap("Valoarea 1 urcă în apelul care a chemat fact(0).");
      stack.pop();
      return r;
    };
    const total = f(n);
    res.push({ note: `Stiva e goală; rezultatul este fact(${n}) = ${total}.`, stack: [] });
    return res;
  }, [n]);
  const st = useSteps(steps.length);
  const s = steps[st.at];
  return (
    <Demo title="Stiva apelurilor la factorial" hint="Alege $n$ (0–8). La coborâre se adaugă apeluri, la urcare fiecare apel își întoarce valoarea și iese din stivă.">
      <div className="lec-row"><NField id="fs-n" label="n =" value={n0} onChange={(v) => { setN0(v); st.reset(); }} /></div>
      <p className="lec-cap">Stiva apelurilor (vârful jos)</p>
      <div className="lec-stack" style={{ justifyContent: "flex-start" }}>
        {s.stack.length === 0 && <span className="muted">goală</span>}
        {s.stack.map((c, i) => (
          <div key={i} className={i === s.stack.length - 1 ? "top" : ""} style={{ marginLeft: i * 14 }}>
            fact({c.n}){c.ret !== undefined ? ` → ${c.n === 0 ? 1 : c.ret}` : ""}
          </div>
        ))}
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
    </Demo>
  );
}

type Kind = "descresc" | "cresc" | "dublu" | "binar";
const KINDS: { id: Kind; label: string; code: string }[] = [
  { id: "descresc", label: "afișare înainte de apel", code: "cout<<n<<\" \"; descresc(n-1);" },
  { id: "cresc", label: "afișare după apel", code: "cresc(n-1); cout<<n<<\" \";" },
  { id: "dublu", label: "între două apeluri", code: "dublu(n-1); cout<<n<<\" \"; dublu(n-1);" },
  { id: "binar", label: "cifrele în baza 2", code: "binar(n/2); cout<<n%2;" },
];

function trace(kind: Kind, n: number) {
  const out: string[] = [], calls: string[] = [];
  const f = (v: number) => {
    calls.push(`${kind}(${v})`);
    if (v <= 0) return;
    if (kind === "descresc") { out.push(String(v)); f(v - 1); }
    else if (kind === "cresc") { f(v - 1); out.push(String(v)); }
    else if (kind === "dublu") { f(v - 1); out.push(String(v)); f(v - 1); }
    else { f(Math.floor(v / 2)); out.push(String(v % 2)); }
  };
  f(n);
  return { out, calls: calls.length };
}

/** Poziția afișării față de apelul recursiv. */
export function OrderDemo() {
  const [kind, setKind] = useState<Kind>("descresc");
  const [n0, setN0] = useState("4");
  const n = clamp(n0, 0, kind === "binar" ? 255 : kind === "dublu" ? 5 : 8, 4);
  const t = useMemo(() => trace(kind, n), [kind, n]);
  const k = KINDS.find((x) => x.id === kind)!;
  return (
    <Demo title="Înainte sau după apelul recursiv?" hint="Alege unde stă afișarea și valoarea lui $n$ (până la 8; la `dublu` până la 5; la baza 2 până la 255). Compară șirul obținut cu regula de mai sus.">
      <div className="lec-row">
        <div className="lec-chips">
          {KINDS.map((x) => <button key={x.id} type="button" className="lec-chip" aria-pressed={kind === x.id} onClick={() => setKind(x.id)}>{x.label}</button>)}
        </div>
        <NField id="od-n" label="n =" value={n0} onChange={setN0} />
      </div>
      <p className="lec-note"><code>{k.code}</code></p>
      <div className="lec-cells" aria-live="polite">{t.out.length ? t.out.map((v, i) => <span key={i} className="cell-on">{v}</span>) : <span className="muted">nimic</span>}</div>
      <p className="lec-note">
        {t.out.length} {t.out.length === 1 ? "valoare afișată" : "valori afișate"}, {t.calls} apeluri în total
        {kind === "dublu" && <> (2<sup>n</sup>−1 = {2 ** n - 1} afișări)</>}.
      </p>
    </Demo>
  );
}

type TNode = { id: number; n: number; x: number; y: number; parent: number; leaf: boolean };

function fibTree(n: number): TNode[] {
  const nodes: TNode[] = [];
  let leafX = 0;
  const build = (v: number, depth: number, parent: number): { id: number; x: number } => {
    const id = nodes.length;
    nodes.push({ id, n: v, x: 0, y: depth, parent, leaf: v < 2 });
    if (v < 2) { nodes[id].x = leafX++; return { id, x: nodes[id].x }; }
    const a = build(v - 1, depth + 1, id), b = build(v - 2, depth + 1, id);
    nodes[id].x = (a.x + b.x) / 2;
    return { id, x: nodes[id].x };
  };
  build(n, 0, -1);
  return nodes;
}

const fibVal = (n: number): number => (n < 2 ? n : fibVal(n - 1) + fibVal(n - 2));

/** Arborele de apeluri la fib(n); apăsarea pe un nod luminează subarborii identici. */
export function FibTree() {
  const [n0, setN0] = useState("4");
  const [pick, setPick] = useState<number | null>(null);
  const n = clamp(n0, 0, 7, 4);
  const nodes = useMemo(() => fibTree(n), [n]);
  const picked = pick !== null && pick < nodes.length ? nodes[pick].n : null;
  const same = picked === null ? 0 : nodes.filter((x) => x.n === picked).length;
  const W = 46, H = 52, maxX = Math.max(...nodes.map((x) => x.x)), maxY = Math.max(...nodes.map((x) => x.y));
  const width = (maxX + 1) * W + 20, height = (maxY + 1) * H + 14;
  const cx = (x: number) => 10 + W / 2 + x * W, cy = (y: number) => 22 + y * H;
  return (
    <Demo title="Arborele de apeluri la fib(n)" hint="Alege $n$ (0–7), apoi apasă pe un nod: toate nodurile cu același argument se colorează. Frunzele (cazurile de bază) sunt galbene.">
      <div className="lec-row"><NField id="ft-n" label="n =" value={n0} onChange={(v) => { setN0(v); setPick(null); }} /></div>
      <div className="lec-scroll">
        <svg className="g-svg" viewBox={`0 0 ${width} ${height}`} style={{ width, maxWidth: "none" }} role="img" aria-label={`Arborele de apeluri pentru fib(${n}), ${nodes.length} noduri`}>
          {nodes.filter((x) => x.parent >= 0).map((x) => <line key={x.id} x1={cx(nodes[x.parent].x)} y1={cy(nodes[x.parent].y)} x2={cx(x.x)} y2={cy(x.y)} stroke="var(--border)" strokeWidth="1.5" />)}
          {nodes.map((x) => (
            <g key={x.id} onClick={() => setPick(pick === x.id ? null : x.id)} style={{ cursor: "pointer" }}>
              <circle cx={cx(x.x)} cy={cy(x.y)} r="16" fill={picked === x.n ? "var(--lec-amber)" : x.leaf ? "color-mix(in srgb, var(--lec-amber) 25%, var(--raised))" : "var(--raised)"} stroke={picked === x.n ? "var(--lec-red)" : "var(--border)"} strokeWidth="1.5" />
              <text x={cx(x.x)} y={cy(x.y) + 4} textAnchor="middle" className="g-text" style={{ fontSize: 11 }}>F{x.n}</text>
            </g>
          ))}
        </svg>
      </div>
      <p className="lec-note" aria-live="polite">
        <b className="num">{nodes.length}</b> apeluri; formula 2·F(n+1)−1 = 2·{fibVal(n + 1)}−1 = {2 * fibVal(n + 1) - 1}. Valoarea F({n}) = {fibVal(n)}.
        {picked !== null && <> Argumentul <b className="num">{picked}</b> apare în <b className="num">{same}</b> apeluri.</>}
      </p>
    </Demo>
  );
}

type HStep = { pegs: number[][]; note: string; moved?: number };

function hanoiSteps(n: number): HStep[] {
  const pegs: number[][] = [Array.from({ length: n }, (_, i) => n - i), [], []];
  const res: HStep[] = [{ pegs: pegs.map((p) => [...p]), note: `${n} ${n === 1 ? "disc" : "discuri"} pe tija A. Trebuie mutate pe C.` }];
  const name = "ABC";
  const h = (k: number, a: number, b: number, c: number) => {
    if (k === 0) return;
    h(k - 1, a, c, b);
    const d = pegs[a].pop()!;
    pegs[c].push(d);
    res.push({ pegs: pegs.map((p) => [...p]), moved: d, note: `Mutarea ${res.length}: discul ${d}, ${name[a]}→${name[c]}.` });
    h(k - 1, b, a, c);
  };
  h(n, 0, 1, 2);
  return res;
}

/** Turnurile din Hanoi pas cu pas. */
export function Hanoi() {
  const [n0, setN0] = useState("3");
  const n = clamp(n0, 1, 4, 3);
  const steps = useMemo(() => hanoiSteps(n), [n]);
  const st = useSteps(steps.length);
  const s = steps[st.at];
  const w = (d: number) => 24 + d * 18;
  return (
    <Demo title="Turnurile din Hanoi" hint="Alege numărul de discuri (1–4) și rulează mutările. Numărul de mutări este $2^n-1$.">
      <div className="lec-row"><NField id="hn-n" label="n =" value={n0} onChange={(v) => { setN0(v); st.reset(); }} /></div>
      <div className="lec-scroll">
        <svg className="g-svg" viewBox="0 0 420 150" style={{ maxWidth: 420 }} role="img" aria-label={`Tijele A, B, C după ${st.at} mutări: ${s.pegs.map((p, i) => `${"ABC"[i]}: ${p.join(" ") || "gol"}`).join("; ")}`}>
          {s.pegs.map((p, i) => {
            const x = 70 + i * 140;
            return (
              <g key={i}>
                <line x1={x} x2={x} y1="20" y2="125" stroke="var(--border)" strokeWidth="4" strokeLinecap="round" />
                <line x1={x - 62} x2={x + 62} y1="126" y2="126" stroke="var(--border)" strokeWidth="3" />
                <text x={x} y="145" textAnchor="middle" className="g-text">{"ABC"[i]}</text>
                {p.map((d, j) => <rect key={d} x={x - w(d) / 2} y={126 - 18 * (j + 1)} width={w(d)} height="16" rx="5" fill={d === s.moved ? "var(--lec-amber)" : "color-mix(in srgb, var(--lec-blue) 45%, var(--raised))"} stroke="var(--border)" />)}
              </g>
            );
          })}
        </svg>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note} ({steps.length - 1} mutări în total.)</p>
    </Demo>
  );
}
