// Text de lecție pe un rând: **aldin**, *cursiv*, `cod`, $formule$ și [legături](/cale). Fără stare, deci merge și în componente client.
import Link from "next/link";
import { Rich } from "../Rich";

const TOKEN = /(\$[^$\n]+\$|`[^`\n]+`|\*\*(?:[^*]|\*(?!\*))+\*\*|\*[^*\s](?:[^*\n]*[^*\s])?\*|\[[^\]\n]+\]\([^)\s]+\))/g;

export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((p, i) => {
        if (!p) return null;
        if (p.length > 2 && p.startsWith("$") && p.endsWith("$")) return <Rich key={i} text={p} format="tex" />;
        if (p.length > 2 && p.startsWith("`") && p.endsWith("`")) return <code key={i} className="lec-code">{p.slice(1, -1)}</code>;
        if (p.startsWith("**") && p.endsWith("**") && p.length > 4) return <strong key={i}><Inline text={p.slice(2, -2)} /></strong>;
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={i}><Inline text={p.slice(1, -1)} /></em>;
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p);
        if (link) {
          return link[2].startsWith("/")
            ? <Link key={i} href={link[2]}>{link[1]}</Link>
            : <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
        }
        return p;
      })}
    </>
  );
}

/** O formulă afișată pe rând separat. */
export function DisplayMath({ tex }: { tex: string }) {
  return <div className="lec-display"><Rich text={`$${tex}$`} format="tex" block /></div>;
}
