// Parserul formatului de lecție (descris în docs/LECTII.md): markdown mic + containere `:::tip Titlu … :::` + directive `::nume argumente`.

export type BoxKind = "formule" | "retinut" | "atentie" | "exemplu" | "raspuns";

export type Block =
  | { t: "h"; level: 1 | 2 | 3; text: string; id: string }
  | { t: "p"; text: string }
  | { t: "list"; ordered: boolean; items: string[] }
  | { t: "table"; head?: string[]; rows: string[][] }
  | { t: "math"; tex: string }
  | { t: "box"; kind: BoxKind; title?: string; main: Block[]; sol?: Block[] }
  | { t: "quiz"; title?: string; statement: Block[]; options: { text: string; ok: boolean }[]; explain: Block[] }
  | { t: "pseudo"; lines: { indent: number; text: string }[] }
  | { t: "leaf"; name: string; args: string };

const BOXES = new Set<string>(["formule", "retinut", "atentie", "exemplu", "raspuns"]);

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const OPT = /^\((x| )\)\s+(.*)$/;
const isSep = (l: string) => /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(l.trim());
const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function parse(src: string): Block[] {
  return blocks(src.replace(/\r\n/g, "\n").split("\n"));
}

function blocks(lines: string[]): Block[] {
  const out: Block[] = [];
  const used = new Set<string>();
  let i = 0;
  const para: string[] = [];
  const flush = () => {
    if (para.length) out.push({ t: "p", text: para.join(" ") });
    para.length = 0;
  };
  while (i < lines.length) {
    const line = lines[i];
    const tr = line.trim();
    if (!tr) { flush(); i++; continue; }

    // containere
    let m = /^:::(\w+)\s*(.*)$/.exec(tr);
    if (m) {
      flush();
      const body: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") body.push(lines[i++]);
      i++;
      out.push(container(m[1], m[2].trim(), body));
      continue;
    }
    // directive pe un rând
    m = /^::(\w+)\s*(.*)$/.exec(tr);
    if (m) { flush(); out.push({ t: "leaf", name: m[1], args: m[2].trim() }); i++; continue; }
    // titluri
    m = /^(#{1,3})\s+(.*)$/.exec(tr);
    if (m) {
      flush();
      let id = slugify(m[2].replace(/\$[^$]*\$/g, "")) || "sectiune";
      for (let k = 2; used.has(id); k++) id = `${id.replace(/-\d+$/, "")}-${k}`;
      used.add(id);
      out.push({ t: "h", level: m[1].length as 1 | 2 | 3, text: m[2], id });
      i++;
      continue;
    }
    // formulă pe rând separat
    if (tr.startsWith("$$")) {
      flush();
      let tex = tr.slice(2);
      if (tex.endsWith("$$") && tex.length >= 2) tex = tex.slice(0, -2);
      else { i++; while (i < lines.length && !lines[i].trim().endsWith("$$")) tex += " " + lines[i++]; tex += " " + (lines[i] ?? "").trim().replace(/\$\$$/, ""); }
      out.push({ t: "math", tex: tex.trim() });
      i++;
      continue;
    }
    // listă
    if (/^([-*]|\d+\.)\s+/.test(tr)) {
      flush();
      const ordered = /^\d+\./.test(tr);
      const items: string[] = [];
      while (i < lines.length && /^([-*]|\d+\.)\s+/.test(lines[i].trim())) items.push(lines[i++].trim().replace(/^([-*]|\d+\.)\s+/, ""));
      // continuarea unui punct pe rândul următor, indentată
      out.push({ t: "list", ordered, items });
      continue;
    }
    // tabel
    if (tr.startsWith("|")) {
      flush();
      const rows: string[][] = [];
      let head: string[] | undefined;
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const l = lines[i++];
        if (isSep(l)) { head = rows.pop(); continue; }
        rows.push(cells(l));
      }
      // antet gol (`| | |`) = tabel de definiții, fără antet
      if (head && head.every((c) => !c)) head = undefined;
      out.push({ t: "table", head, rows });
      continue;
    }
    para.push(tr);
    i++;
  }
  flush();
  return out;
}

function container(kind: string, title: string, body: string[]): Block {
  if (kind === "pseudo") {
    return {
      t: "pseudo",
      lines: body.filter((l) => l.trim()).map((l) => ({ indent: Math.floor((l.length - l.trimStart().length) / 2), text: l.trim() })),
    };
  }
  const k = body.findIndex((l) => l.trim() === "---");
  const main = k < 0 ? body : body.slice(0, k);
  const rest = k < 0 ? null : body.slice(k + 1);
  if (kind === "grila") {
    const o = main.findIndex((l) => OPT.test(l.trim()));
    if (o < 0) throw new Error(`grila fără variante: ${title}`);
    const options = main.slice(o).filter((l) => l.trim()).map((l) => {
      const m = OPT.exec(l.trim());
      if (!m) throw new Error(`variantă nerecunoscută în „${title}”: ${l}`);
      return { text: m[2], ok: m[1] === "x" };
    });
    if (options.filter((x) => x.ok).length !== 1) throw new Error(`grila „${title}” trebuie să aibă exact o variantă corectă`);
    return { t: "quiz", title: title || undefined, statement: blocks(main.slice(0, o)), options, explain: blocks(rest ?? []) };
  }
  if (!BOXES.has(kind)) throw new Error(`container necunoscut: ${kind}`);
  return { t: "box", kind: kind as BoxKind, title: title || undefined, main: blocks(main), sol: rest ? blocks(rest) : undefined };
}
