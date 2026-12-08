// Transformă blocurile unei lecții în elemente React. Se rulează pe server; părțile interactive sunt componente client.
import { Fragment } from "react";
import type { GraphSpec } from "./Graph";
import { CodeBlock } from "./CodeBlock";
import { highlightCpp } from "./highlight";
import { DisplayMath, Inline } from "./Inline";
import { Quiz } from "./Quiz";
import type { Block, BoxKind } from "./parse";
import { ChainChecker, DragGraph, Complement, Components, Explorer, PlusMinus, Representations, TopSort } from "./widgets";
import { AlmostPrime, Anagrams, CallTrace, EuclidTrace, MatrixFill, NumberLine, Window } from "./widgets-sim";
import { Growth, LoopCount, StepCount } from "./widgets-eff";
import { SpiralDemo, TransformDemo, ZonesDemo } from "./widgets-mat";
import { MergeDemo, ShiftDemo, SortDemo } from "./widgets-vec";
import { KthComb, PermTree, Queens } from "./widgets-bt";
import { FactStack, FibTree, Hanoi, OrderDemo } from "./widgets-rec";
import { Caesar, Rle, StrCells, StrEdit, Words } from "./widgets-str";
import { BinaryTraversal, LeafCount, ParentVector, TreeCheck, TreeExplorer } from "./widgets-tree";
import { lessonCode } from "@/lib/lessons";

export type Ctx = { subject: string; slug: string; figures: Record<string, GraphSpec> };

const TITLES: Record<BoxKind, string> = { formule: "Formule și definiții", retinut: "De reținut", atentie: "Atenție!", exemplu: "Exemplu", raspuns: "Răspuns" };

function fig(ctx: Ctx, name: string): GraphSpec {
  const f = ctx.figures[name];
  if (!f) throw new Error(`figură necunoscută în lecția ${ctx.slug}: ${name}`);
  return f;
}

function Leaf({ name, args, ctx }: { name: string; args: string; ctx: Ctx }) {
  const [head, caption] = args.split("|").map((s) => s.trim());
  const words = head.split(/\s+/);
  if (name === "fig") {
    return (
      <figure className="lec-fig">
        <DragGraph quiet graph={fig(ctx, words[0])} view={{ label: caption?.replace(/[$\\]/g, "") ?? `Graful ${words[0]}` }} />
        {caption && <figcaption><Inline text={caption} /></figcaption>}
      </figure>
    );
  }
  if (name === "figs") {
    const caps = args.split("|").slice(1).map((c) => c.trim());
    return (
      <div className="lec-figs">
        {words.map((w, i) => (
          <figure key={w} className="lec-fig">
            <DragGraph quiet graph={fig(ctx, w)} view={{ label: caps[i]?.replace(/[$\\]/g, "") ?? `Graful ${w}` }} />
            {caps[i] && <figcaption><Inline text={caps[i]} /></figcaption>}
          </figure>
        ))}
      </div>
    );
  }
  if (name === "cod") {
    const text = lessonCode(ctx.subject, ctx.slug, words[0]);
    if (text === null) throw new Error(`program lipsă în lecția ${ctx.slug}: ${words[0]}`);
    return <CodeBlock name={words[0]} title={caption} html={highlightCpp(text)} text={text} />;
  }
  if (name === "widget") {
    const [kind, figName, extra] = words;
    switch (kind) {
      case "calltrace": return <CallTrace />;
      case "euclid": return <EuclidTrace />;
      case "matrixfill": return <MatrixFill />;
      case "almostprime": return <AlmostPrime />;
      case "anagrams": return <Anagrams />;
      case "window": return <Window />;
      case "numberline": return <NumberLine />;
      case "parents": return <ParentVector />;
      case "treecheck": return <TreeCheck />;
      case "leafcount": return <LeafCount />;
      case "strcells": return <StrCells />;
      case "stredit": return <StrEdit />;
      case "words": return <Words />;
      case "growth": return <Growth />;
      case "loops": return <LoopCount />;
      case "steps": return <StepCount />;
      case "zone": return <ZonesDemo />;
      case "spiral": return <SpiralDemo />;
      case "transf": return <TransformDemo />;
      case "shift": return <ShiftDemo />;
      case "merge": return <MergeDemo />;
      case "sortdemo": return <SortDemo />;
      case "bttree": return <PermTree />;
      case "kthcomb": return <KthComb />;
      case "queens": return <Queens />;
      case "stiva": return <FactStack />;
      case "ordine": return <OrderDemo />;
      case "fibtree": return <FibTree />;
      case "hanoi": return <Hanoi />;
      case "caesar": return <Caesar />;
      case "rle": return <Rle />;
    }
    const g = fig(ctx, figName);
    switch (kind) {
      case "explore": return <Explorer graph={g} mode={extra === "bfs" ? "bfs" : "dfs"} />;
      case "topsort": return <TopSort graph={g} />;
      case "plusminus": return <PlusMinus graph={g} />;
      case "repr": return <Representations graph={g} />;
      case "complement": return <Complement graph={g} />;
      case "components": return <Components graph={g} />;
      case "chains": return <ChainChecker graph={g} />;
      case "treeexplorer": return <TreeExplorer graph={g} />;
      case "bintraversal": return <BinaryTraversal graph={g} />;
    }
    throw new Error(`widget necunoscut: ${kind}`);
  }
  throw new Error(`directivă necunoscută: ::${name}`);
}

export function Blocks({ blocks, ctx }: { blocks: Block[]; ctx: Ctx }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>{one(b, ctx)}</Fragment>
      ))}
    </>
  );
}

function one(b: Block, ctx: Ctx): React.ReactNode {
  switch (b.t) {
    case "h":
      if (b.level === 1) return <h2 id={b.id} className="lec-part"><Inline text={b.text} /></h2>;
      if (b.level === 2) return <h3 id={b.id} className="lec-sec"><Inline text={b.text} /></h3>;
      return <h4 id={b.id} className="lec-sub"><Inline text={b.text} /></h4>;
    case "p":
      return <p><Inline text={b.text} /></p>;
    case "math":
      return <DisplayMath tex={b.tex} />;
    case "list": {
      const L = b.ordered ? "ol" : "ul";
      return <L className="lec-list">{b.items.map((t, i) => <li key={i}><Inline text={t} /></li>)}</L>;
    }
    case "table":
      return (
        <div className="lec-scroll">
          <table className={`lec-table${b.head ? "" : " defs"}`}>
            {b.head && <thead><tr>{b.head.map((c, i) => <th key={i}><Inline text={c} /></th>)}</tr></thead>}
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => (j === 0 && !b.head ? <th key={j} scope="row"><Inline text={c} /></th> : <td key={j}><Inline text={c} /></td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "pseudo":
      return (
        <div className="lec-pseudo" role="group" aria-label="Pseudocod">
          {b.lines.map((l, i) => <div key={i} style={{ paddingLeft: `${l.indent * 1.6}ch` }}><Inline text={l.text} /></div>)}
        </div>
      );
    case "box":
      // răspunsul: tot conținutul e ascuns până la clic
      if (b.kind === "raspuns") {
        return (
          <details className="lec-sol lec-ans">
            <summary><span className="when-closed">Arată {(b.title ?? "răspunsul").toLowerCase()}</span><span className="when-open">Ascunde {(b.title ?? "răspunsul").toLowerCase()}</span></summary>
            <div className="lec-sol-b"><Blocks blocks={b.main} ctx={ctx} /></div>
          </details>
        );
      }
      return (
        <section className={`lec-box k-${b.kind}`}>
          <header className="lec-box-h"><span><Inline text={b.title ?? TITLES[b.kind]} /></span></header>
          <div className="lec-box-b">
            <Blocks blocks={b.main} ctx={ctx} />
            {b.sol && (
              <details className="lec-sol">
                <summary><span className="when-closed">Arată rezolvarea</span><span className="when-open">Ascunde rezolvarea</span></summary>
                <div className="lec-sol-b"><Blocks blocks={b.sol} ctx={ctx} /></div>
              </details>
            )}
          </div>
        </section>
      );
    case "quiz":
      return (
        <Quiz
          title={b.title}
          statement={<Blocks blocks={b.statement} ctx={ctx} />}
          options={b.options.map((o) => ({ ok: o.ok, node: <Inline text={o.text} /> }))}
          explain={<Blocks blocks={b.explain} ctx={ctx} />}
        />
      );
    case "leaf":
      return <Leaf name={b.name} args={b.args} ctx={ctx} />;
  }
}
