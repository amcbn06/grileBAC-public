"use client";
// Demonstrațiile din lecția „Arbori”: relații între noduri și schimbarea rădăcinii, vectorul de tați, parcurgeri pe arbore binar,
// testul „este arbore?” și numărarea frunzelor din vectorul de tați.
import { useMemo, useState } from "react";
import { Graph, type Fill, type GraphSpec } from "./Graph";
import { build, components, type G } from "./graph-algos";
import { Inline } from "./Inline";
import { Chips, Controls, Demo, useSteps } from "./widgets";

const list = (xs: string[]) => (xs.length ? xs.join(", ") : "—");
const byNum = (a: string, b: string) => Number(a) - Number(b);

/** Arbore cu rădăcină din graful neorientat `g`: tată, fii (crescător) și nivel. */
function rooted(g: G, root: string) {
  const parent: Record<string, string | null> = { [root]: null }, depth: Record<string, number> = { [root]: 0 };
  const kids: Record<string, string[]> = Object.fromEntries(g.ids.map((i) => [i, []]));
  const order = [root];
  for (let k = 0; k < order.length; k++) {
    const x = order[k];
    for (const y of g.out[x]) if (!(y in parent)) { parent[y] = x; depth[y] = depth[x] + 1; kids[x].push(y); order.push(y); }
  }
  return { parent, depth, kids, order };
}

/** Desen de arbore: frunzele pe coloane consecutive, părinții deasupra mijlocului fiilor, un nivel pe rând. */
function layout(kids: Record<string, string[]>, depth: Record<string, number>, root: string): Record<string, [number, number]> {
  const pos: Record<string, [number, number]> = {};
  let leaf = 0;
  const place = (x: string) => {
    if (!kids[x].length) pos[x] = [leaf++ * 1.3, -depth[x] * 1.35];
    else {
      kids[x].forEach(place);
      pos[x] = [(pos[kids[x][0]][0] + pos[kids[x][kids[x].length - 1]][0]) / 2, -depth[x] * 1.35];
    }
  };
  place(root);
  return pos;
}

function dists(g: G, s: string) {
  const d: Record<string, number> = { [s]: 0 }, p: Record<string, string | null> = { [s]: null }, q = [s];
  for (let k = 0; k < q.length; k++) for (const y of g.out[q[k]]) if (!(y in d)) { d[y] = d[q[k]] + 1; p[y] = q[k]; q.push(y); }
  return { d, p };
}

/** Relațiile dintre noduri (tată, frați, fii, descendenți) și cum se schimbă înălțimea când alegi altă rădăcină. */
export function TreeExplorer({ graph }: { graph: GraphSpec }) {
  const g = useMemo(() => build(graph), [graph]);
  const [root, setRoot] = useState(g.ids[0]);
  const [mode, setMode] = useState<"rel" | "root">("rel");
  const [sel, setSel] = useState<string | null>("4");
  const t = useMemo(() => rooted(g, root), [g, root]);
  const pos = useMemo(() => layout(t.kids, t.depth, root), [t, root]);
  const ecc = useMemo(() => Object.fromEntries(g.ids.map((i) => [i, Math.max(...Object.values(dists(g, i).d))])) as Record<string, number>, [g]);
  const D = Math.max(...Object.values(ecc)), radius = Math.min(...Object.values(ecc));
  const centers = g.ids.filter((i) => ecc[i] === radius);
  const diam = useMemo(() => {
    const u = g.ids.find((i) => ecc[i] === D)!, du = dists(g, u);
    const v = Object.keys(du.d).sort(byNum).find((i) => du.d[i] === D)!;
    const path = [v];
    while (du.p[path[path.length - 1]]) path.push(du.p[path[path.length - 1]]!);
    return path;
  }, [g, ecc, D]);
  const maxDepth = Math.max(...Object.values(t.depth));
  const minX = Math.min(...Object.values(pos).map((p) => p[0]));
  const spec: GraphSpec = useMemo(() => ({
    nodes: pos,
    edges: g.edges,
    texts: Array.from({ length: maxDepth + 1 }, (_, d) => ({ at: [minX - 1.25, -d * 1.35] as [number, number], text: `nivel ${d}`, color: "muted" as const })),
  }), [pos, g, maxDepth, minX]);

  const fills: Record<string, Fill> = {};
  const badges: Record<string, string | number> = {};
  let hl: [string, string][] = [];
  let info: string;
  g.ids.forEach((i) => (badges[i] = t.depth[i]));
  if (mode === "rel" && sel) {
    const anc: string[] = [];
    for (let p = t.parent[sel]; p; p = t.parent[p]) anc.push(p);
    const desc: string[] = [];
    const walk = (x: string) => t.kids[x].forEach((y) => { desc.push(y); walk(y); });
    walk(sel);
    const sib = t.parent[sel] ? t.kids[t.parent[sel]!].filter((y) => y !== sel) : [];
    anc.forEach((x) => (fills[x] = "blue"));
    sib.forEach((x) => (fills[x] = "amb"));
    desc.forEach((x) => (fills[x] = "grn"));
    fills[sel] = "red";
    const deg = t.kids[sel].length + (t.parent[sel] ? 1 : 0);
    info = `Nodul ${sel}: nivel ${t.depth[sel]}, tată ${t.parent[sel] ?? "— (este rădăcina)"}, frați ${list(sib)}, fii ${list(t.kids[sel])}, ${t.kids[sel].length ? "nod intern" : "frunză"}. Ascendenți: ${list(anc)}. Descendenți: ${list(desc.sort(byNum))}. Gradul în graf: ${t.kids[sel].length}${t.parent[sel] ? " + 1" : ""} = ${deg}. Subarborele lui ${sel} are ${desc.length + 1} noduri.`;
  } else if (mode === "root") {
    hl = diam.slice(1).map((x, k) => [diam[k], x] as [string, string]);
    centers.forEach((c) => (fills[c] = "grn"));
    fills[root] = "red";
    info = `Cu rădăcina ${root}: înălțimea ${ecc[root]} (${ecc[root] + 1} niveluri). Diametrul este $D=${D}$ (lanțul ${diam.join("–")}, în roșu), deci înălțimea minimă este $\\lceil D/2\\rceil=${Math.ceil(D / 2)}$, atinsă dacă rădăcina e ${centers.length > 1 ? "unul dintre centrele" : "centrul"} ${centers.join(" sau ")} (verde), iar cea maximă este $D=${D}$.`;
  } else info = "Alege un nod.";
  const pick = (id: string) => (mode === "rel" ? setSel(id) : setRoot(id));
  return (
    <Demo
      title="Arbore cu rădăcină: relații și schimbarea rădăcinii"
      hint={mode === "rel" ? "Apasă pe un nod: se colorează ascendenții (albastru), frații (galben) și descendenții (verde). Cifra roșie e nivelul." : "Apasă pe un nod ca să-l faci rădăcină: arborele se redesenează, iar înălțimea se schimbă."}
    >
      <div className="lec-row">
        <Chips label="Ce faci" items={[{ id: "rel", text: "Relații între noduri" }, { id: "root", text: "Schimbă rădăcina" }]} value={mode} onPick={(m) => setMode(m as "rel" | "root")} />
      </div>
      <div className="lec-row"><span className="muted">Rădăcina:</span><Chips label="Rădăcina" items={g.ids.map((i) => ({ id: i, text: i }))} value={root} onPick={setRoot} /></div>
      <div className="lec-demo-fig center"><Graph spec={spec} view={{ fills, badges, hl, selected: mode === "rel" ? sel : root, onNode: pick, label: "Arbore cu rădăcină" }} /></div>
      <p className="lec-note" aria-live="polite"><Inline text={info} /></p>
    </Demo>
  );
}

const PV_PRESETS: [string, string][] = [
  ["0 1 1 2 2 3", "arborele din text"],
  ["2 0 1 2 2 3", "rădăcina 2"],
  ["2 0 2 2 2 3 3 6 6", "vectorul din G3"],
  ["5 5 2 0 2 5 4 4", "nu e arbore"],
];

/** Vectorul de tați: îl scrii, iar arborele se desenează; dacă nu e un arbore valid, afli de ce. */
export function ParentVector() {
  const [txt, setTxt] = useState(PV_PRESETS[0][0]);
  const toks = txt.split(/[^0-9]+/).filter(Boolean).slice(0, 14);
  const n = toks.length;
  const t = toks.map(Number);
  const r = useMemo(() => {
    if (!n) return { err: "Scrie cel puțin un număr." as string | null };
    const bad = t.findIndex((v) => v > n);
    if (bad >= 0) return { err: `t[${bad + 1}]=${t[bad]} nu e un nod: valorile trebuie să fie între 0 și ${n}.` };
    const self = t.findIndex((v, i) => v === i + 1);
    if (self >= 0) return { err: `t[${self + 1}]=${self + 1}: un nod nu poate fi propriul tată.` };
    const roots = t.map((v, i) => (v === 0 ? i + 1 : 0)).filter(Boolean);
    if (roots.length === 0) return { err: "Nu există niciun 0, deci nu există rădăcină." };
    if (roots.length > 1) return { err: `Sunt ${roots.length} de 0 (nodurile ${roots.join(", ")}): graful e o pădure, nu un arbore.` };
    for (let i = 1; i <= n; i++) {
      const seen = new Set<number>([i]);
      for (let p = t[i - 1]; p; p = t[p - 1]) {
        if (seen.has(p)) {
          const cyc: number[] = [p];
          for (let q = t[p - 1]; q !== p; q = t[q - 1]) cyc.push(q);
          return { err: `Ciclu: ${[...cyc, p].join(" → ")} (urcând din ${i} nu se ajunge la rădăcină).` };
        }
        seen.add(p);
      }
    }
    return { err: null as string | null, root: roots[0] };
  }, [n, txt]); // eslint-disable-line react-hooks/exhaustive-deps

  const edges: [string, string][] = t.flatMap((p, i) => (p ? [[String(p), String(i + 1)] as [string, string]] : []));
  const ids = Array.from({ length: n }, (_, i) => String(i + 1));
  const spec: GraphSpec | null = useMemo(() => {
    if (!n) return null;
    if (!r.err) {
      const g = build({ nodes: Object.fromEntries(ids.map((i) => [i, [0, 0]])), edges });
      const tr = rooted(g, String(r.root));
      return { nodes: layout(tr.kids, tr.depth, String(r.root)), edges };
    }
    // vector invalid: nodurile pe cerc, ca să se vadă legăturile
    return { nodes: Object.fromEntries(ids.map((i, k) => [i, [1.6 * Math.cos((2 * Math.PI * k) / n - Math.PI / 2), 1.6 * Math.sin((2 * Math.PI * k) / n - Math.PI / 2)] as [number, number]])), edges, directed: true };
  }, [txt, r.err]); // eslint-disable-line react-hooks/exhaustive-deps

  let depth: Record<string, number> = {};
  const appear = new Set(t);
  const leaves = ids.filter((i) => !appear.has(Number(i)));
  let height = 0;
  if (!r.err && spec) {
    const g = build(spec);
    depth = rooted(g, String(r.root)).depth;
    height = Math.max(...Object.values(depth));
  }
  const fills: Record<string, Fill> = {};
  if (!r.err) { fills[String(r.root)] = "blue"; leaves.forEach((l) => (fills[l] = "grn")); }
  return (
    <Demo title="Vectorul de tați și arborele lui" hint="Scrie t[1], t[2], … despărțite prin spațiu. Rădăcina e singurul 0; frunzele sunt nodurile care nu apar în vector.">
      <div className="lec-row">
        <div className="lec-field">
          <label htmlFor="pv">t =</label>
          <input id="pv" className="input" style={{ width: 280 }} value={txt} onChange={(e) => setTxt(e.target.value)} inputMode="numeric" autoComplete="off" spellCheck={false} />
        </div>
      </div>
      <div className="lec-row"><span className="muted">Exemple:</span>
        <Chips label="Exemple" items={PV_PRESETS.map(([v, l]) => ({ id: v, text: l }))} value={PV_PRESETS.some(([v]) => v === txt.trim()) ? txt.trim() : null} onPick={setTxt} />
      </div>
      <div className="lec-scroll">
        <table className="lec-mini"><thead><tr><th>i</th>{ids.map((i) => <th key={i}>{i}</th>)}</tr></thead><tbody><tr><th scope="row">t[i]</th>{t.map((v, i) => <td key={i} className="num">{v}</td>)}</tr></tbody></table>
      </div>
      {r.err && <p className="lec-verdict bad" role="alert">{r.err}</p>}
      {spec && (
        <div className="lec-demo-fig center">
          <Graph spec={spec} view={{ fills, badges: r.err ? undefined : depth, label: r.err ? "Legăturile vectorului invalid" : "Arborele din vectorul de tați" }} />
        </div>
      )}
      {!r.err && (
        <p className="lec-note" aria-live="polite">
          <Inline text={`Rădăcina: ${r.root}. Frunze (nu apar în $t$): ${list(leaves)}. Înălțimea: ${height} (${height + 1} niveluri). Cifra roșie din fiecare nod e nivelul lui.`} />
        </p>
      )}
    </Demo>
  );
}

type BNode = { l: string | null; r: string | null };

/** Preordine, inordine, postordine pe un arbore binar; fiul stâng e cel din stânga părintelui. */
export function BinaryTraversal({ graph }: { graph: GraphSpec }) {
  const [kind, setKind] = useState<"pre" | "in" | "post">("pre");
  const tree = useMemo(() => {
    const kids: Record<string, BNode> = Object.fromEntries(Object.keys(graph.nodes).map((i) => [i, { l: null, r: null }]));
    const isChild = new Set<string>();
    for (const e of graph.edges) {
      const p = String(e[0]), c = String(e[1]);
      isChild.add(c);
      if (graph.nodes[c][0] < graph.nodes[p][0]) kids[p].l = c; else kids[p].r = c;
    }
    return { kids, root: Object.keys(graph.nodes).find((i) => !isChild.has(i))! };
  }, [graph]);
  const orders = useMemo(() => {
    const out = { pre: [] as string[], in: [] as string[], post: [] as string[] };
    const go = (x: string | null) => {
      if (!x) return;
      out.pre.push(x); go(tree.kids[x].l); out.in.push(x); go(tree.kids[x].r); out.post.push(x);
    };
    go(tree.root);
    return out;
  }, [tree]);
  const seq = orders[kind];
  const st = useSteps(seq.length + 1);
  const done = seq.slice(0, st.at);
  const fills: Record<string, Fill> = {}, badges: Record<string, string | number> = {};
  done.forEach((x, i) => { fills[x] = "blue"; badges[x] = i + 1; });
  if (done.length) fills[done[done.length - 1]] = "strong";
  const rule = { pre: "rădăcină, stâng, drept", in: "stâng, rădăcină, drept", post: "stâng, drept, rădăcină" }[kind];
  const name = { pre: "preordine", in: "inordine", post: "postordine" }[kind];
  return (
    <Demo title="Parcurgeri pe arbore binar" hint="Alege parcurgerea și apasă „Pasul următor”: nodurile se afișează în ordinea ei.">
      <div className="lec-row">
        <Chips label="Parcurgerea" items={[{ id: "pre", text: "Preordine" }, { id: "in", text: "Inordine" }, { id: "post", text: "Postordine" }]} value={kind} onPick={(k) => { setKind(k as typeof kind); st.reset(); }} />
      </div>
      <div className="lec-demo-body">
        <div className="lec-demo-fig"><Graph spec={graph} view={{ fills, badges, label: "Arbore binar" }} /></div>
        <div className="lec-demo-side">
          <p className="lec-cap">{name[0].toUpperCase() + name.slice(1)}: {rule}</p>
          <div className="lec-cells">{done.length ? done.map((v, i) => <span key={i} className="cell-on">{v}</span>) : <span className="muted">nimic încă</span>}</div>
        </div>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">{done.length ? `Am afișat ${done[done.length - 1]}.${done.length === seq.length ? ` Ordinea completă în ${name}: ${seq.join(" ")}.` : ""}` : `În ${name} ordinea este: ${rule}.`}</p>
    </Demo>
  );
}

const TC_NODES: Record<string, [number, number]> = { "1": [0, 1.3], "2": [1.5, 1.3], "3": [3, 1.3], "4": [0, 0], "5": [1.5, 0], "6": [3, 0], "7": [4.5, 0] };
const TC_PRESETS: { id: string; text: string; edges: string }[] = [
  { id: "arbore", text: "Arbore", edges: "1-2 2-3 2-5 4-5 5-6 6-7" },
  { id: "ciclu", text: "Cu ciclu", edges: "1-2 2-3 3-6 6-5 5-4 4-1 6-7" },
  { id: "padure", text: "Pădure", edges: "1-2 2-3 4-5 6-7" },
  { id: "capcana", text: "n−1 muchii, dar nu e arbore", edges: "1-2 2-3 1-3 4-5 5-6 6-7" },
];

/** Adaugi și ștergi muchii (apasă două noduri) și vezi n, m, componentele și dacă graful e arbore. */
export function TreeCheck() {
  const [edgeStr, setEdgeStr] = useState(TC_PRESETS[0].edges);
  const [first, setFirst] = useState<string | null>(null);
  const edges = edgeStr.split(" ").filter(Boolean);
  const spec: GraphSpec = useMemo(() => ({ nodes: TC_NODES, edges: edges.map((e) => e.split("-") as [string, string]) }), [edgeStr]); // eslint-disable-line react-hooks/exhaustive-deps
  const g = useMemo(() => build(spec), [spec]);
  const n = g.ids.length, m = edges.length, c = components(g).length;
  const acyclic = m === n - c;
  const verdict = c === 1 && acyclic ? "arbore" : acyclic ? "pădure (aciclic, dar neconex)" : c === 1 ? "conex, dar cu cicluri" : "nici conex, nici aciclic";
  const click = (id: string) => {
    if (!first) return setFirst(id);
    if (first === id) return setFirst(null);
    const key = Number(first) < Number(id) ? `${first}-${id}` : `${id}-${first}`;
    setEdgeStr(edges.includes(key) ? edges.filter((e) => e !== key).join(" ") : [...edges, key].join(" "));
    setFirst(null);
  };
  return (
    <Demo title="Este arbore sau nu?" hint="Apasă două noduri, pe rând, ca să adaugi sau să ștergi muchia dintre ele. Urmărește $n$, $m$ și numărul de componente $c$.">
      <div className="lec-row"><span className="muted">Exemple:</span>
        <Chips label="Exemple" items={TC_PRESETS.map((p) => ({ id: p.id, text: p.text }))} value={TC_PRESETS.find((p) => p.edges === edgeStr)?.id ?? null} onPick={(id) => { setEdgeStr(TC_PRESETS.find((p) => p.id === id)!.edges); setFirst(null); }} />
      </div>
      <div className="lec-demo-body">
        <div className="lec-demo-fig"><Graph spec={spec} view={{ selected: first, onNode: click, label: "Graf cu muchii care se pot schimba" }} /></div>
        <div className="lec-demo-side">
          <dl className="lec-state">
            <dt>n (noduri)</dt><dd className="num">{n}</dd>
            <dt>m (muchii)</dt><dd className="num">{m} {m === n - 1 ? "= n − 1" : ""}</dd>
            <dt>c (componente conexe)</dt><dd className="num">{c}</dd>
            <dt>Verdict</dt><dd><span className={c === 1 && acyclic ? "lec-verdict ok" : "lec-verdict bad"} style={{ fontSize: 17 }}>{verdict}</span></dd>
          </dl>
        </div>
      </div>
      <p className="lec-note" aria-live="polite">
        <Inline text={m === n - 1 && !(c === 1 && acyclic)
          ? "Are $m=n-1$ muchii, dar nu e arbore: $m=n-1$ nu ajunge, trebuie și conexitate (sau aciclicitate)."
          : acyclic ? `Aciclic: $m=n-c=${n}-${c}=${n - c}$.` : `Are cicluri: $m=${m}>n-c=${n - c}$.`} />
      </p>
    </Demo>
  );
}

/** P2: numărul de frunze din vectorul de tați, algoritmul cu două bucle. */
export function LeafCount() {
  const [txt, setTxt] = useState("2 0 2 2 2 3 3 6 6");
  const t = txt.split(/[^0-9]+/).filter(Boolean).slice(0, 16).map(Number);
  const n = t.length;
  const rows = useMemo(() => {
    let k = 0;
    return t.map((_, idx) => {
      const i = idx + 1, p = t.filter((v) => v === i).length;
      if (p === 0) k++;
      return { i, p, k };
    });
  }, [txt]); // eslint-disable-line react-hooks/exhaustive-deps
  const st = useSteps(n + 1);
  const cur = st.at === 0 ? null : rows[st.at - 1];
  return (
    <Demo title="P2: ce numără algoritmul" hint="Pentru fiecare nod $i$, bucla interioară numără în $p$ câte poziții $j$ au $t[j]=i$. Dacă $p=0$, $k$ crește.">
      <div className="lec-row">
        <div className="lec-field"><label htmlFor="lc">t =</label><input id="lc" className="input" style={{ width: 260 }} value={txt} onChange={(e) => { setTxt(e.target.value); st.reset(); }} inputMode="numeric" autoComplete="off" spellCheck={false} /></div>
      </div>
      <div className="lec-scroll">
        <div className="lec-arr" style={{ paddingTop: 4 }}>
          {t.map((v, j) => <div key={j} className={cur && v === cur.i ? "hit" : ""}><small>{j + 1}</small><b>{v}</b></div>)}
        </div>
      </div>
      <Controls s={st} />
      <p className="lec-note" aria-live="polite">
        {cur
          ? <Inline text={`$i=${cur.i}$: apare de $p=${cur.p}$ ori în $t$ (pozițiile colorate). ${cur.p === 0 ? `$p=0$, deci nodul ${cur.i} e frunză și $k=${cur.k}$.` : `$p>0$, deci nodul ${cur.i} are ${cur.p} fii și $k$ rămâne ${cur.k}.`}${st.at === n ? ` La final se afișează $k=${cur.k}$: numărul de frunze.` : ""}`} />
          : "Apasă „Pasul următor”."}
      </p>
    </Demo>
  );
}
