// Algoritmii de pe grafuri din lecție, rulați în browser pentru demonstrații pas cu pas. Vecinii se iau în ordine crescătoare, ca în programele din lecție.
import type { GraphSpec } from "./Graph";

export type G = {
  ids: string[];
  directed: boolean;
  /** succesori (sau vecini, la graf neorientat), crescător */
  out: Record<string, string[]>;
  /** predecesori (la graf neorientat, la fel ca `out`) */
  inn: Record<string, string[]>;
  edges: [string, string][];
};

const byNum = (a: string, b: string) => (Number(a) - Number(b)) || a.localeCompare(b);

export function build(spec: GraphSpec): G {
  const ids = Object.keys(spec.nodes).sort(byNum);
  const out: Record<string, string[]> = Object.fromEntries(ids.map((i) => [i, []]));
  const inn: Record<string, string[]> = Object.fromEntries(ids.map((i) => [i, []]));
  const edges: [string, string][] = [];
  for (const e of spec.edges) {
    const a = String(e[0]), b = String(e[1]);
    edges.push([a, b]);
    out[a].push(b);
    inn[b].push(a);
    if (!spec.directed) { out[b].push(a); inn[a].push(b); }
  }
  for (const i of ids) { out[i].sort(byNum); inn[i].sort(byNum); }
  return { ids, directed: !!spec.directed, out, inn, edges };
}

export type DfsStep = { node: string; kind: "enter" | "leave"; note: string; order: string[]; stack: string[]; tree: [string, string][]; current: string | null };

export function dfsTrace(g: G, start: string): DfsStep[] {
  const seen = new Set<string>(), order: string[] = [], stack: string[] = [], tree: [string, string][] = [], steps: DfsStep[] = [];
  const snap = (node: string, kind: DfsStep["kind"], note: string, current: string | null) =>
    steps.push({ node, kind, note, order: [...order], stack: [...stack], tree: [...tree], current });
  const rec = (x: string, parent: string | null) => {
    seen.add(x); order.push(x); stack.push(x);
    if (parent !== null) tree.push([parent, x]);
    const fresh = g.out[x].filter((y) => !seen.has(y));
    snap(x, "enter", parent === null
      ? `Pornim din ${x}. Vecini nevizitați: ${fresh.length ? fresh.join(", ") : "niciunul"}.`
      : `Din ${parent} trecem la ${x}, cel mai mic vecin nevizitat. Vecini nevizitați ai lui ${x}: ${fresh.length ? fresh.join(", ") : "niciunul"}.`, x);
    for (const y of g.out[x]) if (!seen.has(y)) rec(y, x);
    stack.pop();
    snap(x, "leave", parent === null
      ? `${x} nu mai are vecini nevizitați și suntem la început: parcurgerea s-a terminat.`
      : `${x} nu mai are vecini nevizitați, ne întoarcem la ${parent}.`, parent);
  };
  rec(start, null);
  return steps;
}

export type BfsStep = { out: string | null; added: string[]; queue: string[]; order: string[]; dist: Record<string, number>; tree: [string, string][]; note: string };

export function bfsTrace(g: G, start: string): BfsStep[] {
  const dist: Record<string, number> = { [start]: 0 };
  const queue = [start], order: string[] = [], tree: [string, string][] = [];
  const steps: BfsStep[] = [{ out: null, added: [], queue: [...queue], order: [], dist: { ...dist }, tree: [], note: `Punem în coadă nodul de start, ${start}, și îl marcăm vizitat, cu $d=0$.` }];
  while (queue.length) {
    const x = queue.shift()!;
    order.push(x);
    const added: string[] = [];
    for (const y of g.out[x]) if (!(y in dist)) { dist[y] = dist[x] + 1; queue.push(y); added.push(y); tree.push([x, y]); }
    steps.push({
      out: x, added, queue: [...queue], order: [...order], dist: { ...dist }, tree: [...tree],
      note: `Scoatem ${x} din coadă. ${added.length ? `Adăugăm vecinii nevizitați: ${added.join(", ")}, cu $d=${dist[x] + 1}$.` : "Nu are vecini nevizitați."}`,
    });
  }
  return steps;
}

export type TopStep = { out: string | null; queue: string[]; order: string[]; indeg: Record<string, number>; note: string };

export function topTrace(g: G): TopStep[] {
  const indeg = Object.fromEntries(g.ids.map((i) => [i, g.inn[i].length])) as Record<string, number>;
  const queue = g.ids.filter((i) => indeg[i] === 0), order: string[] = [];
  const steps: TopStep[] = [{ out: null, queue: [...queue], order: [], indeg: { ...indeg }, note: `Punem în coadă nodurile cu $d^-=0$: ${queue.join(", ") || "niciunul"}.` }];
  while (queue.length) {
    const x = queue.shift()!;
    order.push(x);
    const freed: string[] = [];
    for (const y of g.out[x]) { indeg[y]--; if (indeg[y] === 0) { queue.push(y); freed.push(y); } }
    steps.push({
      out: x, queue: [...queue], order: [...order], indeg: { ...indeg },
      note: `Scoatem ${x} și „ștergem” arcele lui: gradele interioare ale succesorilor scad cu 1. ${freed.length ? `Ajung la 0 și intră în coadă: ${freed.join(", ")}.` : "Niciun succesor nu ajunge la 0."}`,
    });
  }
  return steps;
}

/** Nodurile la care se ajunge din x (înainte) sau din care se ajunge în x (înapoi). */
export function reach(g: G, x: string, back = false): Set<string> {
  const adj = back ? g.inn : g.out, seen = new Set([x]), todo = [x];
  while (todo.length) for (const y of adj[todo.pop()!]) if (!seen.has(y)) { seen.add(y); todo.push(y); }
  return seen;
}

/** Componentele (conexe sau tare conexe), în ordinea celui mai mic nod. */
export function components(g: G): string[][] {
  const done = new Set<string>(), out: string[][] = [];
  for (const x of g.ids) {
    if (done.has(x)) continue;
    const plus = reach(g, x), comp = g.directed ? g.ids.filter((y) => plus.has(y) && reach(g, x, true).has(y)) : g.ids.filter((y) => plus.has(y));
    comp.forEach((y) => done.add(y));
    out.push(comp);
  }
  return out;
}

export type Chain = { kind: "empty" | "not-chain" | "elementary-chain" | "elementary-cycle" | "simple-chain" | "compound-chain"; title: string; why: string[]; length: number; hl: [string, string][]; miss: [string, string][] };

/** Ce este o succesiune de noduri într-un graf neorientat: lanț elementar, simplu, compus, ciclu sau nimic. */
export function classify(g: G, seq: string[]): Chain {
  if (!seq.length) return { kind: "empty", title: "", why: [], length: 0, hl: [], miss: [] };
  const adj = (a: string, b: string) => g.out[a]?.includes(b);
  const hl: [string, string][] = [], miss: [string, string][] = [], why: string[] = [];
  const edgeKeys: string[] = [];
  for (let i = 0; i + 1 < seq.length; i++) {
    const a = seq[i], b = seq[i + 1];
    if (adj(a, b)) { hl.push([a, b]); edgeKeys.push(Number(a) < Number(b) ? `${a}-${b}` : `${b}-${a}`); } else miss.push([a, b]);
  }
  const length = seq.length - 1;
  if (miss.length) {
    return { kind: "not-chain", title: "Nu este lanț", why: miss.map(([a, b]) => `$[${a},${b}]$ nu este muchie.`), length, hl, miss };
  }
  const dupVertex = new Set(seq).size < seq.length;
  const dupEdge = new Set(edgeKeys).size < edgeKeys.length;
  if (!dupVertex) {
    return { kind: "elementary-chain", title: `Lanț elementar, lungime ${length}`, why: ["Vârfurile sunt distincte și fiecare pereche consecutivă este muchie."], length, hl, miss };
  }
  if (dupEdge) {
    const seen = new Set<string>(), twice = edgeKeys.find((k) => (seen.has(k) ? true : (seen.add(k), false)))!;
    return { kind: "compound-chain", title: `Lanț compus, lungime ${length}`, why: [`Muchia $[${twice.replace("-", ",")}]$ apare de mai multe ori.`], length, hl, miss };
  }
  if (seq[0] === seq[seq.length - 1]) {
    const inner = new Set(seq.slice(0, -1)).size === seq.length - 1;
    return inner
      ? { kind: "elementary-cycle", title: `Ciclu elementar, lungime ${length}`, why: [`Începe și se termină în ${seq[0]}, muchiile sunt distincte, iar vârfurile sunt distincte în afară de capete.`], length, hl, miss }
      : { kind: "simple-chain", title: `Ciclu, nu elementar, lungime ${length}`, why: ["Muchiile sunt distincte și capetele coincid, dar un vârf apare și în interior."], length, hl, miss };
  }
  const rep = seq.find((v, i) => seq.indexOf(v) !== i)!;
  return { kind: "simple-chain", title: `Lanț simplu, nu elementar, lungime ${length}`, why: [`Muchiile sunt distincte, dar vârful ${rep} apare de mai multe ori.`], length, hl, miss };
}
