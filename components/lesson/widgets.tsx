"use client";
// Demonstrațiile interactive din lecția de grafuri. Fiecare primește desenul grafului (din figuri.json) și calculează singură pașii.
import { useEffect, useMemo, useState } from "react";
import { Graph, frameOf, R, S, type Box, type EdgeSpec, type Fill, type GraphSpec, type GraphView } from "./Graph";
import { bfsTrace, build, classify, components, dfsTrace, reach, topTrace, type G } from "./graph-algos";
import { Inline } from "./Inline";

const list = (xs: string[]) => (xs.length ? xs.join(", ") : "—");

/** Pașii unei demonstrații: înapoi, înainte, de la capăt și rulare automată. */
export function useSteps(len: number) {
  const [pos, setPos] = useState(0);
  const [play, setPlay] = useState(false);
  const at = Math.min(pos, len - 1);
  useEffect(() => {
    if (!play) return;
    if (at >= len - 1) { setPlay(false); return; }
    const t = setTimeout(() => setPos(at + 1), 1100);
    return () => clearTimeout(t);
  }, [play, at, len]);
  return { at, len, back: () => { setPlay(false); setPos(Math.max(0, at - 1)); }, next: () => { setPlay(false); setPos(Math.min(len - 1, at + 1)); }, reset: () => { setPlay(false); setPos(0); }, play, toggle: () => { if (at >= len - 1) setPos(0); setPlay(!play); } };
}

export function Controls({ s }: { s: ReturnType<typeof useSteps> }) {
  return (
    <div className="lec-ctl">
      <button type="button" className="btn" onClick={s.back} disabled={s.at === 0}>← Înapoi</button>
      <button type="button" className="btn primary" onClick={s.next} disabled={s.at >= s.len - 1}>Pasul următor →</button>
      <button type="button" className="btn" onClick={s.toggle}>{s.play ? "Oprește" : "Rulează"}</button>
      <button type="button" className="linkbtn" onClick={s.reset}>De la început</button>
      <span className="lec-count muted num">pasul {s.at} din {s.len - 1}</span>
    </div>
  );
}

export function Chips({ label, items, value, onPick }: { label: string; items: { id: string; text: string }[]; value: string | null; onPick: (id: string) => void }) {
  return (
    <div className="lec-chips" role="group" aria-label={label}>
      {items.map((it) => (
        <button key={it.id} type="button" className="lec-chip" aria-pressed={value === it.id} onClick={() => onPick(it.id)}>{it.text}</button>
      ))}
    </div>
  );
}

export function Demo({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="lec-box lec-demo" aria-label={title}>
      <header className="lec-box-h"><span>{title}</span><span className="lec-tag">interactiv</span></header>
      <div className="lec-box-b">
        {hint && <p className="lec-hint"><Inline text={hint} /></p>}
        {children}
      </div>
    </section>
  );
}


/** Graf cu noduri care se trag (cu mouse-ul, degetul sau săgețile). Pozițiile se pot reseta. */
export function DragGraph({ graph, view, edges, quiet = false }: { graph: GraphSpec; view: Omit<GraphView, "frame" | "onDrag">; edges?: EdgeSpec[]; quiet?: boolean }) {
  const [pos, setPos] = useState<Record<string, [number, number]>>({});
  const frame = useMemo(() => frameOf(graph, 56), [graph]);
  const spec = useMemo(() => (Object.keys(pos).length ? { ...graph, nodes: { ...graph.nodes, ...pos } } : graph), [graph, pos]);
  const onDrag = (id: string, x: number, y: number) => {
    const lo = [frame[0] / S + R / S, -frame[3] / S + R / S], hi = [frame[2] / S - R / S, -frame[1] / S - R / S];
    setPos((p) => ({ ...p, [id]: [Math.min(hi[0], Math.max(lo[0], x)), Math.min(hi[1], Math.max(lo[1], y))] }));
  };
  const moved = Object.keys(pos).length > 0;
  return (
    <>
      <Graph spec={spec} edges={edges} view={{ ...view, frame, onDrag }} />
      {(moved || !quiet) && (
        <div className="lec-drag-hint">
          {moved
            ? <button type="button" className="linkbtn" onClick={() => setPos({})}>Resetează pozițiile</button>
            : <span className="muted">Poți trage nodurile.</span>}
        </div>
      )}
    </>
  );
}

const startChips = (g: G) => g.ids.map((i) => ({ id: i, text: i }));

/** DFS sau BFS pe un graf, pas cu pas, din nodul de start ales. */
export function Explorer({ graph, mode }: { graph: GraphSpec; mode: "dfs" | "bfs" }) {
  const g = useMemo(() => build(graph), [graph]);
  const [start, setStart] = useState(g.ids[0]);
  const dfs = useMemo(() => (mode === "dfs" ? dfsTrace(g, start) : []), [g, start, mode]);
  const bfs = useMemo(() => (mode === "bfs" ? bfsTrace(g, start) : []), [g, start, mode]);
  const steps = useSteps(mode === "dfs" ? dfs.length + 1 : bfs.length);
  const pick = (id: string) => { setStart(id); steps.reset(); };

  let fills: Record<string, Fill> = {}, badges: Record<string, string | number> = {}, hl: [string, string][] = [], note: string, side: React.ReactNode;
  if (mode === "dfs") {
    const s = steps.at === 0 ? null : dfs[steps.at - 1];
    if (s) {
      s.order.forEach((x) => (fills[x] = "blue"));
      if (s.current) fills[s.current] = "strong";
      s.order.forEach((x, i) => (badges[x] = i + 1));
      hl = s.tree;
    }
    note = s ? s.note : `Parcurgem în adâncime din ${start}, cu vecinii în ordine crescătoare. Apasă „Pasul următor”.`;
    side = (
      <dl className="lec-state">
        <dt>Ordinea vizitării</dt><dd className="num">{s ? list(s.order) : "—"}</dd>
        <dt>Stiva apelurilor</dt><dd className="num">{s && s.stack.length ? s.stack.join(" → ") : "—"}</dd>
      </dl>
    );
  } else {
    const s = bfs[steps.at];
    Object.keys(s.dist).forEach((x) => (fills[x] = "amb"));
    s.order.forEach((x) => (fills[x] = "blue"));
    if (s.out) fills[s.out] = "strong";
    Object.entries(s.dist).forEach(([x, d]) => (badges[x] = d));
    hl = s.tree;
    note = s.note;
    side = (
      <>
        <dl className="lec-state">
          <dt>Coada</dt><dd className="num">[{s.queue.join(", ")}]</dd>
          <dt>Ordinea vizitării</dt><dd className="num">{list(s.order)}</dd>
        </dl>
        <table className="lec-mini">
          <thead><tr><th>pasul</th><th>scos din coadă</th><th>coada după pas</th></tr></thead>
          <tbody>
            {bfs.slice(1, steps.at + 1).map((t, i) => (
              <tr key={i}><td>{i + 1}</td><td>{t.out}</td><td className="num">[{t.queue.join(", ")}]</td></tr>
            ))}
            {steps.at === 0 && <tr><td colSpan={3} className="muted">Încă nu s-a scos niciun nod.</td></tr>}
          </tbody>
        </table>
        <p className="lec-legend"><i className="amb" /> în coadă <i className="blue" /> vizitat <i className="strong" /> scos acum; cifra roșie e distanța d de la start</p>
      </>
    );
  }
  return (
    <Demo
      title={mode === "dfs" ? "Parcurgerea în adâncime, pas cu pas" : "Parcurgerea în lățime, pas cu pas"}
      hint="Alege nodul de start (din butoane sau din desen) și apasă „Pasul următor”."
    >
      <div className="lec-row"><span className="muted">Start:</span><Chips label="Nodul de start" items={startChips(g)} value={start} onPick={pick} /></div>
      <div className="lec-demo-body">
        <div className="lec-demo-fig">
          <DragGraph graph={graph} view={{ fills, badges, hl, selected: start, onNode: pick, label: `Graful, parcurgere ${mode.toUpperCase()}` }} />
          {mode === "dfs" && <p className="lec-legend"><i className="blue" /> vizitat <i className="strong" /> nodul curent; cifra roșie e ordinea vizitării, muchiile groase formează arborele DFS</p>}
        </div>
        <div className="lec-demo-side">{side}</div>
      </div>
      <Controls s={steps} />
      <p className="lec-note" aria-live="polite"><Inline text={note} /></p>
    </Demo>
  );
}

/** Sortare topologică cu grade interioare: coada, gradele care scad, ordinea obținută. */
export function TopSort({ graph }: { graph: GraphSpec }) {
  const g = useMemo(() => build(graph), [graph]);
  const trace = useMemo(() => topTrace(g), [g]);
  const steps = useSteps(trace.length);
  const s = trace[steps.at];
  const fills: Record<string, Fill> = {}, badges: Record<string, string | number> = {};
  s.queue.forEach((x) => (fills[x] = "amb"));
  s.order.forEach((x, i) => { badges[x] = i + 1; });
  if (s.out) fills[s.out] = "strong";
  const dim = s.order.filter((x) => x !== s.out);
  return (
    <Demo title="Sortarea topologică, pas cu pas" hint="La fiecare pas se scoate primul nod din coadă și scad gradele interioare ale succesorilor lui.">
      <div className="lec-demo-body">
        <div className="lec-demo-fig">
          <DragGraph graph={graph} view={{ fills, badges, dim, label: "Graf orientat aciclic, sortare topologică" }} />
          <p className="lec-legend"><i className="amb" /> în coadă <i className="strong" /> scos acum; nodurile estompate au fost deja scoase, cifra roșie e poziția în ordine</p>
        </div>
        <div className="lec-demo-side">
          <table className="lec-mini">
            <thead><tr><th>nod</th>{g.ids.map((i) => <th key={i}>{i}</th>)}</tr></thead>
            <tbody>
              <tr><th scope="row"><Inline text="$d^-$" /></th>{g.ids.map((i) => <td key={i} className={`num${s.queue.includes(i) ? " hot" : ""}`}>{s.order.includes(i) ? "·" : s.indeg[i]}</td>)}</tr>
            </tbody>
          </table>
          <dl className="lec-state">
            <dt>Coada</dt><dd className="num">[{s.queue.join(", ")}]</dd>
            <dt>Ordinea obținută</dt><dd className="num">{list(s.order)}</dd>
          </dl>
        </div>
      </div>
      <Controls s={steps} />
      <p className="lec-note" aria-live="polite">
        <Inline text={s.note} />{steps.at === steps.len - 1 && s.order.length === g.ids.length ? " S-au scos toate nodurile, deci graful e aciclic." : ""}
      </p>
    </Demo>
  );
}

const BOX_COLORS: Box["color"][] = ["blue", "grn", "amb", "red"];

/** Algoritmul plus–minus: noduri accesibile din x, noduri din care se ajunge în x, intersecția. */
export function PlusMinus({ graph }: { graph: GraphSpec }) {
  const g = useMemo(() => build(graph), [graph]);
  const [x, setX] = useState(g.ids[Math.min(2, g.ids.length - 1)]);
  const [all, setAll] = useState(false);
  const plus = useMemo(() => reach(g, x), [g, x]);
  const minus = useMemo(() => reach(g, x, true), [g, x]);
  const comp = g.ids.filter((i) => plus.has(i) && minus.has(i));
  const fills: Record<string, Fill> = {};
  g.ids.forEach((i) => { if (plus.has(i) && minus.has(i)) fills[i] = "grn"; else if (plus.has(i)) fills[i] = "blue"; else if (minus.has(i)) fills[i] = "amb"; });
  const boxes: Box[] | undefined = all ? components(g).map((c, i) => ({ nodes: c, color: BOX_COLORS[i % 4], label: `C${i + 1}` })) : undefined;
  return (
    <Demo title="Plus–minus: componenta tare conexă a unui nod" hint="Alege un nod $x$. Plus: nodurile în care se ajunge din $x$. Minus: nodurile din care se ajunge în $x$.">
      <div className="lec-row"><span className="muted">Nodul x:</span><Chips label="Nodul x" items={startChips(g)} value={x} onPick={setX} /></div>
      <div className="lec-demo-body">
        <div className="lec-demo-fig">
          <DragGraph graph={graph} view={{ fills, boxes, ring: [x], selected: x, onNode: setX, label: "Graf orientat, plus și minus" }} />
          <p className="lec-legend"><i className="blue" /> doar plus <i className="amb" /> doar minus <i className="grn" /> plus și minus (componenta lui x)</p>
        </div>
        <div className="lec-demo-side">
          <dl className="lec-state">
            <dt>Plus (accesibile din {x})</dt><dd className="num">{`{${list([...plus].sort((a, b) => +a - +b))}}`}</dd>
            <dt>Minus (din care se ajunge în {x})</dt><dd className="num">{`{${list([...minus].sort((a, b) => +a - +b))}}`}</dd>
            <dt>Intersecția = componenta lui {x}</dt><dd className="num">{`{${list(comp)}}`}</dd>
          </dl>
          <button type="button" className="btn" aria-pressed={all} onClick={() => setAll(!all)}>{all ? "Ascunde componentele" : "Arată toate componentele tare conexe"}</button>
          {all && <p className="lec-note">Graful are <b>{components(g).length}</b> componente tare conexe.</p>}
        </div>
      </div>
    </Demo>
  );
}

type Tab = "matrice" | "liste" | "muchii";

/** Aceeași reprezentare în trei forme. Un clic pe un 0 sau 1 din matrice adaugă sau șterge muchia (arcul) din graf; clic pe un nod îi arată linia. */
export function Representations({ graph }: { graph: GraphSpec }) {
  const base = useMemo(() => build(graph), [graph]);
  const dir = base.directed;
  const ids = base.ids;
  const n = ids.length;
  const initial = useMemo(() => ids.map((i) => ids.map((j) => (base.out[i].includes(j) ? 1 : 0))), [base, ids]);
  const [a, setA] = useState<number[][]>(initial);
  const [tab, setTab] = useState<Tab>("matrice");
  const [sel, setSel] = useState<string | null>(null);
  const edited = a.some((r, i) => r.some((v, j) => v !== initial[i][j]));

  // graful descris de matrice; arcele care merg în ambele sensuri se curbează ca să se vadă amândouă
  const edges: EdgeSpec[] = [];
  ids.forEach((u, i) => ids.forEach((v, j) => {
    if (!a[i][j] || (!dir && j < i)) return;
    edges.push(dir && a[j][i] ? [u, v, { bend: 14 }] : [u, v]);
  }));
  const spec: GraphSpec = useMemo(() => ({ ...graph, edges }), [graph, a]); // eslint-disable-line react-hooks/exhaustive-deps
  const g = useMemo(() => build(spec), [spec]);
  const dOut = a.map((r) => r.reduce((s, v) => s + v, 0));
  const dIn = ids.map((_, j) => a.reduce((s, r) => s + r[j], 0));
  const m = edges.length;
  const si = sel ? ids.indexOf(sel) : -1;
  const toggle = (id: string) => setSel(sel === id ? null : id);
  const flip = (r: number, c: number) => {
    if (r === c) return;
    setA((old) => old.map((row, i) => row.map((v, j) => ((i === r && j === c) || (!dir && i === c && j === r) ? 1 - v : v))));
  };
  const tabs: { id: string; text: string }[] = [{ id: "matrice", text: "Matricea de adiacență" }, { id: "liste", text: dir ? "Liste de succesori" : "Liste de adiacență" }, { id: "muchii", text: dir ? "Lista de arce" : "Lista de muchii" }];
  return (
    <Demo title="Reprezentări în memorie" hint={`Apasă pe un 0 sau pe un 1 din matrice ca să ${dir ? "adaugi sau să ștergi un arc" : "adaugi sau să ștergi o muchie"} în graf. Apasă pe un nod ca să-i vezi linia în fiecare reprezentare.`}>
      <div className="lec-demo-body">
        <div className="lec-demo-fig">
          <DragGraph graph={spec} view={{ selected: sel, onNode: toggle, label: "Graful reprezentat" }} />
        </div>
        <div className="lec-demo-side">
          <Chips label="Reprezentarea" items={tabs} value={tab} onPick={(t) => setTab(t as Tab)} />
          {tab === "matrice" && (
            <div className="lec-scroll">
              <table className="lec-matrix">
                <thead>
                  <tr><th />{ids.map((j, c) => <th key={j} className={c === si ? "sel" : ""}>{j}</th>)}<th className="sum"><Inline text={dir ? "$d^+$" : "$d$"} /></th></tr>
                </thead>
                <tbody>
                  {ids.map((i, r) => (
                    <tr key={i} className={r === si ? "sel" : ""}>
                      <th scope="row" className={r === si ? "sel" : ""}><button type="button" onClick={() => toggle(i)}>{i}</button></th>
                      {a[r].map((v, c) => (
                        <td key={c} className={`${v ? "one" : ""}${r === c ? " diag" : ""}${c === si ? " col" : ""}`}>
                          <button
                            type="button" className="cell" disabled={r === c} onClick={() => flip(r, c)}
                            aria-label={r === c ? `Nu există buclă în ${i}` : `${dir ? "Arcul" : "Muchia"} ${i}${dir ? " → " : "–"}${ids[c]}: ${v ? "există" : "nu există"}`}
                          >{v}</button>
                        </td>
                      ))}
                      <td className="sum num">{dOut[r]}</td>
                    </tr>
                  ))}
                  {dir && (
                    <tr><th scope="row" className="sum"><Inline text="$d^-$" /></th>{dIn.map((v, c) => <td key={c} className={`sum num${c === si ? " col" : ""}`}>{v}</td>)}<td className="sum num">{m}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
          {tab === "liste" && (
            <ul className="lec-lists">
              {ids.map((i) => (
                <li key={i} className={i === sel ? "sel" : ""}><button type="button" onClick={() => toggle(i)}>{i}:</button> <span className="num">{g.out[i].join(" ") || "—"}</span></li>
              ))}
            </ul>
          )}
          {tab === "muchii" && (
            <ul className="lec-lists">
              {g.edges.length === 0 && <li className="muted">Nicio {dir ? "arc" : "muchie"}.</li>}
              {g.edges.map(([u, v], i) => (
                <li key={i} className={sel && (u === sel || v === sel) ? "sel" : ""}><span className="num">{dir ? `(${u}, ${v})` : `[${u}, ${v}]`}</span></li>
              ))}
            </ul>
          )}
          <p className="lec-note" aria-live="polite">
            {sel
              ? dir
                ? <Inline text={`Nodul ${sel}: $d^+(${sel})=${dOut[si]}$ (suma liniei), $d^-(${sel})=${dIn[si]}$ (suma coloanei).`} />
                : <Inline text={`Nodul ${sel}: $d(${sel})=${dOut[si]}$ (suma liniei ${sel}, egală cu a coloanei ${sel}, pentru că matricea e simetrică).`} />
              : dir
                ? <Inline text={`$n=${n}$, $m=${m}$. Suma tuturor elementelor este $m$.`} />
                : <Inline text={`$n=${n}$, $m=${m}$. Suma tuturor elementelor este $2m=${2 * m}$.`} />}
          </p>
          {edited && <div><button type="button" className="btn" onClick={() => setA(initial)}>Înapoi la graful din lecție</button></div>}
        </div>
      </div>
    </Demo>
  );
}

/** Un graf și complementarul lui, cu comutator. */
export function Complement({ graph }: { graph: GraphSpec }) {
  const [mode, setMode] = useState<"g" | "c" | "both">("g");
  const alt = graph.alt ?? [];
  const n = Object.keys(graph.nodes).length, total = (n * (n - 1)) / 2;
  const red = alt.map((e): EdgeSpec => [e[0], e[1], { ...(e[2] ?? {}), color: "red" }]);
  const edges = mode === "g" ? graph.edges : mode === "c" ? alt : [...graph.edges, ...red];
  const m = graph.edges.length;
  const txt = mode === "g"
    ? `Graful $G$: $n=${n}$, $m=${m}$.`
    : mode === "c"
      ? `Graful complementar $\\overline G$ are exact muchiile care lipsesc din $G$: $m=\\frac{${n}\\cdot${n - 1}}{2}-${m}=${total - m}$.`
      : `În roșu, muchiile lui $\\overline G$. Împreună formează graful complet $K_${n}$, cu ${total} de muchii.`;
  return (
    <Demo title="Graful complementar" hint="Comută între $G$ și $\\overline G$: aceleași vârfuri, iar muchiile sunt exact cele care lipseau.">
      <div className="lec-row">
        <Chips label="Ce se desenează" items={[{ id: "g", text: "Graful G" }, { id: "c", text: "Complementarul" }, { id: "both", text: "Împreună" }]} value={mode} onPick={(v) => setMode(v as typeof mode)} />
      </div>
      <div className="lec-demo-fig center"><DragGraph graph={graph} edges={edges} view={{ label: "Graf și complementarul lui" }} /></div>
      <p className="lec-note" aria-live="polite"><Inline text={txt} /></p>
    </Demo>
  );
}

/** Componentele conexe, colorate la cerere. */
export function Components({ graph }: { graph: GraphSpec }) {
  const g = useMemo(() => build(graph), [graph]);
  const comps = useMemo(() => components(g), [g]);
  const [show, setShow] = useState(false);
  const boxes: Box[] | undefined = show ? comps.map((c, i) => ({ nodes: c, color: BOX_COLORS[i % 4] })) : undefined;
  return (
    <Demo title="Componentele conexe" hint="Număr de componente: de câte ori trebuie pornită o parcurgere, din noduri încă nevizitate.">
      <div className="lec-demo-fig center"><DragGraph graph={graph} view={{ boxes, label: "Graf cu mai multe componente conexe" }} /></div>
      <div className="lec-ctl">
        <button type="button" className="btn primary" aria-pressed={show} onClick={() => setShow(!show)}>{show ? "Ascunde componentele" : "Arată componentele"}</button>
      </div>
      {show && (
        <p className="lec-note" aria-live="polite">
          <Inline text={`Graful are $${comps.length}$ componente conexe: ${comps.map((c) => `$\\{${c.join(",")}\\}$`).join(", ")}.`} />
        </p>
      )}
    </Demo>
  );
}

const PRESETS = ["4 2 1 3 6", "1 2 5 3 1", "2 1 3 5 2 4", "1 2 5 2 4", "4 2 7"];

/** Scrii (sau clic pe noduri) o succesiune și vezi ce este: lanț elementar, simplu, compus, ciclu sau nimic. */
export function ChainChecker({ graph }: { graph: GraphSpec }) {
  const g = useMemo(() => build(graph), [graph]);
  const [text, setText] = useState(PRESETS[0]);
  const seq = text.split(/[^0-9A-Za-z]+/).filter(Boolean);
  const unknown = seq.filter((x) => !g.ids.includes(x));
  const res = useMemo(() => classify(g, unknown.length ? [] : seq), [g, text]); // eslint-disable-line react-hooks/exhaustive-deps
  const good = res.kind !== "not-chain" && res.kind !== "empty";
  return (
    <Demo title="Ce fel de succesiune este?" hint="Scrie nodurile despărțite prin spațiu sau apasă pe noduri, în ordine. Pornește de la un exemplu sau încearcă-le pe ale tale.">
      <div className="lec-row">
        <label className="sr" htmlFor="chain-in">Succesiunea de noduri</label>
        <input id="chain-in" className="input lec-input" value={text} onChange={(e) => setText(e.target.value)} inputMode="numeric" autoComplete="off" spellCheck={false} placeholder="ex. 4 2 1 3 6" />
        <button type="button" className="btn" onClick={() => setText("")}>Șterge</button>
      </div>
      <div className="lec-row"><span className="muted">Exemple:</span>
        <Chips label="Exemple" items={PRESETS.map((p) => ({ id: p, text: `[${p.split(" ").join(",")}]` }))} value={PRESETS.includes(text.trim()) ? text.trim() : null} onPick={setText} />
      </div>
      <div className="lec-demo-body">
        <div className="lec-demo-fig">
          <DragGraph
            graph={graph}
            view={{
              hl: res.hl, miss: res.miss, ring: unknown.length || !seq.length ? [] : [seq[0], seq[seq.length - 1]],
              onNode: (id) => setText((t) => (t.trim() ? `${t.trim()} ${id}` : id)), label: "Graf cu succesiunea evidențiată",
            }}
          />
        </div>
        <div className="lec-demo-side" aria-live="polite">
          {unknown.length > 0 && <p className="lec-verdict bad">Nodul {unknown[0]} nu există în graf.</p>}
          {!unknown.length && res.kind !== "empty" && (
            <>
              <p className={`lec-verdict ${good ? "ok" : "bad"}`}>{res.title}</p>
              {res.why.map((w, i) => <p key={i} className="lec-why"><Inline text={w} /></p>)}
            </>
          )}
          {!seq.length && <p className="muted">Nicio succesiune încă.</p>}
        </div>
      </div>
    </Demo>
  );
}
