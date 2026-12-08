// Un graf desenat în SVG, din coordonate în „cm” (ca în TikZ, cu y în sus). Fără stare: merge și în componente server, și în cele client.
import { useId } from "react";

type Id = string | number;
export type EdgeOpt = { bend?: number; dashed?: boolean; color?: "red" };
export type EdgeSpec = [Id, Id] | [Id, Id, EdgeOpt];

export type GraphSpec = {
  nodes: Record<string, [number, number]>;
  edges: EdgeSpec[];
  directed?: boolean;
  /** textul din nod, dacă nu e id-ul */
  labels?: Record<string, string>;
  fills?: Record<string, Fill>;
  /** text liber în figură, la coordonatele din `at` */
  texts?: { at: [number, number]; text: string; color?: "red" | "grn" | "blue" | "muted" }[];
  /** doar pentru complementar: muchiile celuilalt graf, cu curburile lor */
  alt?: EdgeSpec[];
};

export type Fill = "blue" | "grn" | "amb" | "red" | "strong";
export type Box = { nodes: string[]; color: "blue" | "grn" | "amb" | "red"; label?: string };

export type GraphView = {
  fills?: Record<string, Fill>;
  badges?: Record<string, string | number>;
  /** muchiile/arcele colorate gros (lanț, arbore DFS) */
  hl?: [Id, Id][];
  /** legături care nu sunt muchii: roșu, punctat */
  miss?: [Id, Id][];
  boxes?: Box[];
  ring?: string[];
  dim?: string[];
  onNode?: (id: string) => void;
  selected?: string | null;
  /** nodurile se pot trage; primește noua poziție în „cm” */
  onDrag?: (id: string, x: number, y: number) => void;
  /** chenarul figurii (px: x0, y0, x1, y1), fix cât se trag nodurile */
  frame?: [number, number, number, number];
  label: string;
};

export const S = 46; // px pe unitate
export const R = 16; // raza nodului
const PAD = 14;

type P = [number, number];
const pt = (spec: GraphSpec, id: Id): P => {
  const c = spec.nodes[String(id)];
  return [c[0] * S, -c[1] * S];
};
const key = (a: Id, b: Id, directed: boolean) => (directed || String(a) < String(b) ? `${a}>${b}` : `${b}>${a}`);

/** Drumul unei muchii: segment sau arc de parabolă, oprit la marginea nodurilor. */
function edgePath(a: P, b: P, bend = 0): { d: string; peak: P } {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  if (!bend) {
    return { d: `M${a[0] + ux * R},${a[1] + uy * R} L${b[0] - ux * R},${b[1] - uy * R}`, peak: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
  }
  // partea „stângă” a sensului a→b, pe ecran (y în jos)
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const cx = mx + uy * bend * 2, cy = my - ux * bend * 2;
  const n0 = Math.hypot(cx - a[0], cy - a[1]) || 1, n1 = Math.hypot(cx - b[0], cy - b[1]) || 1;
  const s: P = [a[0] + ((cx - a[0]) / n0) * R, a[1] + ((cy - a[1]) / n0) * R];
  const e: P = [b[0] + ((cx - b[0]) / n1) * R, b[1] + ((cy - b[1]) / n1) * R];
  return { d: `M${s[0]},${s[1]} Q${cx},${cy} ${e[0]},${e[1]}`, peak: [mx + uy * bend, my - ux * bend] };
}

/** Chenarul unui graf din pozițiile lui inițiale, cu o margine în jur; folosit ca figura să nu se redimensioneze când se trag nodurile. */
export function frameOf(spec: GraphSpec, margin: number): [number, number, number, number] {
  const ps = Object.keys(spec.nodes).map((i) => pt(spec, i));
  return [
    Math.min(...ps.map((p) => p[0])) - R - margin, Math.min(...ps.map((p) => p[1])) - R - margin,
    Math.max(...ps.map((p) => p[0])) + R + margin, Math.max(...ps.map((p) => p[1])) + R + margin,
  ];
}

export function Graph({ spec, view, edges: edgeOverride }: { spec: GraphSpec; view: GraphView; edges?: EdgeSpec[] }) {
  const uid = useId().replace(/:/g, "");
  const directed = !!spec.directed;
  const edges = edgeOverride ?? spec.edges;
  const ids = Object.keys(spec.nodes);
  const pos = Object.fromEntries(ids.map((i) => [i, pt(spec, i)])) as Record<string, P>;
  const hl = new Set((view.hl ?? []).map(([a, b]) => key(a, b, directed)));
  const dim = new Set(view.dim ?? []);
  const fills = { ...spec.fills, ...view.fills };

  // limitele figurii: noduri, curbe, casete și texte
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const grow = (x: number, y: number, r = 0) => {
    x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r);
  };
  for (const i of ids) grow(pos[i][0], pos[i][1], R + 4);
  const drawn = edges.map((e) => {
    const [a, b] = [e[0], e[1]], o = (e[2] ?? {}) as EdgeOpt;
    const p = edgePath(pos[String(a)], pos[String(b)], o.bend);
    if (o.bend) grow(p.peak[0], p.peak[1], 4);
    return { a, b, o, d: p.d };
  });
  const boxes = (view.boxes ?? []).map((bx) => {
    const ps = bx.nodes.map((n) => pos[n]);
    const bb = {
      x: Math.min(...ps.map((p) => p[0])) - R - 8, y: Math.min(...ps.map((p) => p[1])) - R - 8,
      w: 0, h: 0,
    };
    bb.w = Math.max(...ps.map((p) => p[0])) + R + 8 - bb.x;
    bb.h = Math.max(...ps.map((p) => p[1])) + R + 8 - bb.y;
    grow(bb.x, bb.y - (bx.label ? 14 : 0)); grow(bb.x + bb.w, bb.y + bb.h);
    return { ...bx, ...bb };
  });
  for (const t of spec.texts ?? []) grow(t.at[0] * S, -t.at[1] * S, 4 + t.text.length * 3.2);
  if (view.badges) for (const i of ids) grow(pos[i][0] + R + 6, pos[i][1] - R - 6, 6);
  if (view.frame) [x0, y0, x1, y1] = view.frame;
  const W = x1 - x0 + 2 * PAD, H = y1 - y0 + 2 * PAD;
  const interactive = !!view.onNode || !!view.onDrag;

  const marker = (name: string, cls: string) => (
    <marker key={name} id={`${uid}-${name}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,1 L10,5 L0,9 z" className={cls} />
    </marker>
  );

  return (
    <svg
      className="g-svg"
      viewBox={`${x0 - PAD} ${y0 - PAD} ${W} ${H}`}
      style={{ maxWidth: W }}
      role="img"
      aria-label={view.label}
    >
      {directed && (
        <defs>
          {marker("a", "g-arrow")}
          {marker("r", "g-arrow g-arrow-red")}
        </defs>
      )}
      {boxes.map((b, i) => (
        <g key={i} className={`g-box b-${b.color}`}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={14} />
          {b.label && <text x={b.x + 8} y={b.y - 5}>{b.label}</text>}
        </g>
      ))}
      {/* întâi evidențierile groase, sub muchii */}
      {drawn.map((e, i) => hl.has(key(e.a, e.b, directed)) && <path key={`h${i}`} d={e.d} className="g-hl" />)}
      {drawn.map((e, i) => {
        const faded = dim.has(String(e.a)) || dim.has(String(e.b));
        const cls = `g-edge${e.o.dashed ? " dashed" : ""}${e.o.color === "red" ? " red" : ""}${faded ? " faded" : ""}`;
        return <path key={i} d={e.d} className={cls} markerEnd={directed ? `url(#${uid}-${e.o.color === "red" ? "r" : "a"})` : undefined} />;
      })}
      {(view.miss ?? []).map(([a, b], i) => {
        const pa = pos[String(a)], pb = pos[String(b)];
        if (!pa || !pb) return null;
        return <path key={`m${i}`} d={edgePath(pa, pb).d} className="g-edge red dashed" />;
      })}
      {(spec.texts ?? []).map((t, i) => (
        <text key={`t${i}`} x={t.at[0] * S} y={-t.at[1] * S} className={`g-text${t.color ? ` t-${t.color}` : ""}`} textAnchor="middle">{t.text}</text>
      ))}
      {ids.map((i) => {
        const [x, y] = pos[i];
        const f = fills[i];
        const cls = `g-node${f ? ` f-${f}` : ""}${dim.has(i) ? " faded" : ""}${view.selected === i ? " sel" : ""}${view.ring?.includes(i) ? " ring" : ""}`;
        const act: React.SVGProps<SVGGElement> = {};
        if (view.onNode || view.onDrag) {
          act.role = "button";
          act.tabIndex = 0;
          act["aria-label"] = `Nodul ${spec.labels?.[i] ?? i}`;
          act.onClick = (ev) => {
            // după un drag nu se mai socotește clic
            if (ev.currentTarget.dataset.moved === "1") { ev.currentTarget.dataset.moved = ""; return; }
            view.onNode?.(i);
          };
          act.onKeyDown = (ev) => {
            if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); view.onNode?.(i); return; }
            const d = ({ ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, 0.2], ArrowDown: [0, -0.2] } as Record<string, number[]>)[ev.key];
            if (d && view.onDrag) { ev.preventDefault(); view.onDrag(i, spec.nodes[i][0] + d[0], spec.nodes[i][1] + d[1]); }
          };
        }
        if (view.onDrag) {
          const drag = view.onDrag;
          act.onPointerDown = (ev) => {
            const g = ev.currentTarget;
            g.setPointerCapture(ev.pointerId);
            g.dataset.drag = `${ev.clientX},${ev.clientY}`;
            g.dataset.moved = "";
          };
          act.onPointerMove = (ev) => {
            const g = ev.currentTarget, svg = g.ownerSVGElement;
            if (!g.dataset.drag || !svg) return;
            const [sx, sy] = g.dataset.drag.split(",").map(Number);
            if (g.dataset.moved !== "1" && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return;
            g.dataset.moved = "1";
            const m = svg.getScreenCTM();
            if (!m) return;
            const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
            drag(i, p.x / S, -p.y / S);
          };
          act.onPointerUp = (ev) => {
            ev.currentTarget.dataset.drag = "";
            ev.currentTarget.releasePointerCapture(ev.pointerId);
          };
        }
        return (
          <g key={i} className={cls} transform={`translate(${x} ${y})`} data-interactive={interactive || undefined} data-draggable={view.onDrag ? "" : undefined} {...act}>
            <circle r={R} />
            <text textAnchor="middle" dominantBaseline="central">{spec.labels?.[i] ?? i}</text>
            {view.badges?.[i] !== undefined && <text className="g-badge" x={R - 1} y={-R + 2}>{view.badges[i]}</text>}
          </g>
        );
      })}
    </svg>
  );
}
