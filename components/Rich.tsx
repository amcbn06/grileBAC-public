import katex from "katex";

/** Text românesc cu formule între $...$ când `format` e „tex”; altfel text simplu. Merge și în componentele client. */
export function Rich({ text, format, block = false }: { text: string; format?: string; block?: boolean }) {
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
