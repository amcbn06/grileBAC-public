import katex from "katex";

/** Textul unei variante care e cod: pe mai multe rânduri sau cu backticks. Butonul variantei se lărgește pe toată lățimea. */
export const isCodeOption = (text: string) => text.includes("\n") || text.includes("`");

/** Text cu cod inline între backticks, restul simplu (React escapează singur). */
function inline(text: string, key: string) {
  return text.split(/(`[^`\n]+`)/g).map((p, i) =>
    p.length > 2 && p.startsWith("`") && p.endsWith("`") ? <code key={`${key}${i}`}>{p.slice(1, -1)}</code> : p,
  );
}

/** Formatul „code”: blocuri ```cpp … ```, cod inline între backticks, restul text simplu. */
function Code({ text }: { text: string }) {
  const parts = text.split(/```[a-z+]*\n([\s\S]*?)\n?```/g);
  // pozițiile impare sunt blocurile de cod; <code> cu display:block, ca să încapă în <p> și <h2>
  return (
    <span className="rich-code">
      {parts.map((p, i) => {
        if (i % 2) return <code key={i} className="code" tabIndex={0}>{p}</code>;
        const t = p.replace(/^\n+|\n+$/g, "");
        return t ? <span key={i} className="rich-text">{inline(t, `t${i}`)}</span> : null;
      })}
    </span>
  );
}

/** Text românesc: cu formule între $...$ când `format` e „tex”, cu cod când e „code”; altfel text simplu. Merge și în componentele client. */
export function Rich({ text, format, block = false }: { text: string; format?: string; block?: boolean }) {
  if (format === "code") return <Code text={text} />;
  if (format !== "tex") return <>{text}</>;
  const html = text
    .split(/(\$[^$]+\$)/g)
    .map((p) => {
      if (p.length > 2 && p.startsWith("$") && p.endsWith("$"))
        return katex.renderToString(p.slice(1, -1), { throwOnError: false, displayMode: block, strict: false });
      return p.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    })
    .join("");
  return <span className="math" dangerouslySetInnerHTML={{ __html: html }} />;
}
