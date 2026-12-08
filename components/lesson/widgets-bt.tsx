"use client";
// Demonstrațiile din lecția „Backtracking”: arborele de căutare la permutări, al k-lea element la combinări, problema reginelor.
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

type TNode = { id: number; v: number; x: number; y: number; parent: number; path: number[] };
type TStep = { cur: number; note: string; rejected: number; sols: string[] };

/** Arborele de căutare la permutări: nodurile acceptate, încercările respinse numărate, soluțiile în ordinea frunzelor. */
function permTree(n: number) {
  const nodes: TNode[] = [{ id: 0, v: 0, x: 0, y: 0, parent: -1, path: [] }];
  const steps: TStep[] = [{ cur: 0, note: "Pornim de la rădăcină: nu s-a ales nimic. Apasă „Pasul următor”.", rejected: 0, sols: [] }];
  const sols: string[] = [];
  let rejected = 0, leafX = 0;
  const used = new Array(n + 1).fill(false);
  const go = (k: number, parent: number, path: number[]) => {
    let first = true;
    for (let v = 1; v <= n; v++) {
      if (used[v]) {
        rejected++;
        steps.push({ cur: parent, note: `Nivelul ${k}: x${k}=${v}, dar ${v} e deja ales în ${path.join(" ")}. Nu e valid, încercăm următoarea valoare.`, rejected, sols: [...sols] });
        continue;
      }
      void first; first = false;
      const id = nodes.length, p = [...path, v];
      nodes.push({ id, v, x: 0, y: k, parent, path: p });
      used[v] = true;
      if (k === n) {
        nodes[id].x = leafX++;
        sols.push(p.join(""));
        steps.push({ cur: id, note: `x=(${p.join(", ")}) este o soluție (frunza nr. ${sols.length}).`, rejected, sols: [...sols] });
      } else {
        steps.push({ cur: id, note: `Nivelul ${k}: x${k}=${v} e valid, trecem la nivelul ${k + 1}.`, rejected, sols: [...sols] });
        go(k + 1, id, p);
        nodes[id].x = (nodes.find((q) => q.parent === id)!.x + [...nodes].reverse().find((q) => q.parent === id)!.x) / 2;
        steps.push({ cur: id, note: `Valorile nivelului ${k + 1} s-au terminat: revenim în nodul ${p.join(" ")} (nivelul ${k}).`, rejected, sols: [...sols] });
      }
      used[v] = false;
    }
  };
  go(1, 0, []);
  steps.push({ cur: 0, note: `Gata: ${sols.length} soluții (${n}! = ${sols.length}) și ${rejected} încercări respinse.`, rejected, sols: [...sols] });
  return { nodes, steps };
}

export function PermTree() {
  const [n0, setN0] = useState("3");
  const n = clamp(n0, 2, 4, 3);
  const { nodes, steps } = useMemo(() => permTree(n), [n]);
  const st = useSteps(steps.length);
  const s = steps[st.at];
  const seen = useMemo(() => {
    const set = new Set<number>([0]);
    for (let i = 0; i <= st.at; i++) set.add(steps[i].cur);
    return set;
  }, [steps, st.at]);
  const W = 40, H = 54;
  const maxX = Math.max(...nodes.map((q) => q.x));
  const width = (maxX + 1) * W + 40, height = n * H + 40;
  const cx = (x: number) => 20 + W / 2 + x * W, cy = (y: number) => 22 + y * H;
  return (
    <Demo title="Arborele de căutare la permutări" hint="Alege $n$ (2–4). Nodurile apar pe măsură ce sunt acceptate; frunzele, citite de la stânga la dreapta, sunt soluțiile în ordine lexicografică.">
      <div className="lec-row"><NField id="pt-n" label="n =" value={n0} onChange={(v) => { setN0(v); st.reset(); }} /></div>
      <div className="lec-scroll">
        <svg className="g-svg" viewBox={`0 0 ${width} ${height}`} style={{ width, maxWidth: "none" }} role="img" aria-label={`Arborele de căutare pentru permutările lui ${n}`}>
          {nodes.filter((q) => q.parent >= 0 && seen.has(q.id)).map((q) => <line key={q.id} x1={cx(nodes[q.parent].x)} y1={cy(nodes[q.parent].y)} x2={cx(q.x)} y2={cy(q.y)} stroke="var(--border)" strokeWidth="1.5" />)}
          {nodes.filter((q) => seen.has(q.id)).map((q) => (
            <g key={q.id}>
              <circle cx={cx(q.x)} cy={cy(q.y)} r="14" fill={q.id === s.cur ? "var(--lec-amber)" : q.y === n ? "color-mix(in srgb, var(--lec-grn) 28%, var(--raised))" : "var(--raised)"} stroke={q.id === s.cur ? "var(--lec-red)" : "var(--border)"} strokeWidth="1.5" />
              <text x={cx(q.x)} y={cy(q.y) + 4} textAnchor="middle" className="g-text" style={{ fontSize: 11 }}>{q.id === 0 ? "∅" : q.v}</text>
            </g>
          ))}
        </svg>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
      <p className="lec-note">Soluții până acum ({s.sols.length}): {s.sols.length ? s.sols.map((x, i) => <code key={i} className="str-tok">{x}</code>) : <span className="muted">niciuna</span>} Încercări respinse: <b className="num">{s.rejected}</b>.</p>
    </Demo>
  );
}

const binom = (n: number, k: number) => {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};

function combAt(n: number, p: number, k: number) {
  const rows: { j: number; skipped: { a: number; cnt: number }[]; a: number; cnt: number }[] = [];
  const res: number[] = [];
  let prev = 0, rest = k;
  for (let j = 1; j <= p; j++) {
    const skipped: { a: number; cnt: number }[] = [];
    let a = prev + 1;
    for (; a <= n; a++) {
      const cnt = binom(n - a, p - j);
      if (rest > cnt) { rest -= cnt; skipped.push({ a, cnt }); } else { rows.push({ j, skipped, a, cnt }); break; }
    }
    res.push(a); prev = a;
  }
  return { rows, res };
}

function combList(n: number, p: number): number[][] {
  const out: number[][] = [], x: number[] = [];
  const go = (k: number) => {
    for (let v = (x[k - 2] ?? 0) + 1; v <= n; v++) { x[k - 1] = v; if (k === p) out.push([...x]); else go(k + 1); }
  };
  go(1);
  return out;
}

/** Al k-lea element la combinări: se sar ramuri întregi. */
export function KthComb() {
  const [n0, setN0] = useState("6");
  const [p0, setP0] = useState("3");
  const [k0, setK0] = useState("8");
  const n = clamp(n0, 1, 10, 6), p = clamp(p0, 1, n, 3), total = binom(n, p), k = clamp(k0, 1, total, 1);
  const { rows, res } = useMemo(() => combAt(n, p, k), [n, p, k]);
  const check = useMemo(() => (total <= 300 ? combList(n, p)[k - 1]?.join("") : null), [n, p, k, total]);
  return (
    <Demo title="Al k-lea element, fără a le genera pe toate" hint={`Combinări de $n$ luate câte $p$, în ordine lexicografică. Pe fiecare poziție se sar ramurile întregi: cele care încep cu $a$ au $C_{n-a}^{p-j}$ elemente.`}>
      <div className="lec-row">
        <NField id="kc-n" label="n =" value={n0} onChange={setN0} />
        <NField id="kc-p" label="p =" value={p0} onChange={setP0} />
        <NField id="kc-k" label="k =" value={k0} onChange={setK0} />
      </div>
      <p className="lec-note">Sunt <b className="num">{total}</b> combinări; k poate fi între 1 și {total}.</p>
      <ol className="lec-note" aria-live="polite">
        {rows.map((r) => (
          <li key={r.j}>
            Poziția {r.j}:{" "}
            {r.skipped.length ? <>sărim {r.skipped.map((q) => `a=${q.a} (${q.cnt})`).join(", ")}; </> : null}
            alegem <b className="num">{r.a}</b> ({r.cnt} {r.cnt === 1 ? "element" : "elemente"} în ramură).
          </li>
        ))}
      </ol>
      <p className="lec-note">Al {k}-lea element: <code>{res.join("")}</code>{check !== null && (check === res.join("") ? " (verificat prin generare)." : " — nu coincide cu generarea!")}</p>
    </Demo>
  );
}

type QStep = { cols: number[]; note: string; k: number };

function queensSteps(n: number): QStep[] {
  const x: number[] = [];
  const res: QStep[] = [{ cols: [], note: "Tabla e goală. Punem câte o regină pe fiecare linie, de sus în jos.", k: 1 }];
  let done = false, conflicts = 0;
  const ok = (k: number) => { for (let i = 0; i < k; i++) if (x[i] === x[k] || Math.abs(x[i] - x[k]) === k - i) return false; return true; };
  const go = (k: number) => {
    for (let c = 1; c <= n && !done; c++) {
      x[k] = c;
      if (!ok(k)) { conflicts++; continue; }
      const c0 = conflicts; conflicts = 0;
      res.push({ cols: x.slice(0, k + 1), k: k + 1, note: `Linia ${k + 1}, coloana ${c}: nu e atacată${c0 ? ` (am respins ${c0} coloane înainte)` : ""}.${k + 1 === n ? " Toate cele n regine sunt puse: soluție!" : ""}` });
      if (k + 1 === n) { done = true; return; }
      go(k + 1);
      if (done) return;
      res.push({ cols: x.slice(0, k), k, note: `Linia ${k + 2} nu mai are nicio coloană liberă: ridicăm regina de pe linia ${k + 1} (coloana ${c}) și încercăm altă coloană.` });
    }
  };
  go(0);
  return res;
}

/** Problema reginelor: prima soluție, cu revenirile. */
export function Queens() {
  const [n0, setN0] = useState("5");
  const n = clamp(n0, 4, 6, 5);
  const steps = useMemo(() => queensSteps(n), [n]);
  const st = useSteps(steps.length);
  const s = steps[st.at];
  const C = 40;
  return (
    <Demo title="Problema reginelor, pas cu pas" hint="Alege $n$ (4–6). Se arată plasările acceptate și revenirile până la prima soluție (coloanele reginelor pe liniile $1,\dots,n$).">
      <div className="lec-row"><NField id="q-n" label="n =" value={n0} onChange={(v) => { setN0(v); st.reset(); }} /></div>
      <div className="lec-scroll">
        <svg className="g-svg" viewBox={`0 0 ${n * C + 2} ${n * C + 2}`} style={{ maxWidth: n * C + 2 }} role="img" aria-label={`Tabla ${n} pe ${n}: reginele pe coloanele ${s.cols.join(" ") || "(niciuna)"}`}>
          {Array.from({ length: n * n }, (_, i) => {
            const r = Math.floor(i / n), c = i % n;
            return <rect key={i} x={1 + c * C} y={1 + r * C} width={C} height={C} fill={(r + c) % 2 ? "var(--surface-2)" : "var(--raised)"} stroke="var(--border)" />;
          })}
          {s.cols.map((c, r) => <text key={r} x={1 + (c - 0.5) * C} y={1 + (r + 0.5) * C + 8} textAnchor="middle" style={{ fontSize: 24 }} fill="var(--lec-red)">♛</text>)}
        </svg>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{s.note}</p>
      <p className="lec-note">x = ({s.cols.join(", ")}){s.cols.length < n ? ", …" : ""}</p>
    </Demo>
  );
}
