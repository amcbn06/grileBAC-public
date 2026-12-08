// Colorare minimă pentru C/C++, făcută pe server: întoarce HTML cu <span class="tok-…">. Tot textul e escapat.
const KEYWORDS = new Set([
  "if", "else", "for", "while", "do", "return", "break", "continue", "switch", "case", "default", "struct", "const", "using", "namespace", "typedef", "sizeof",
]);
const TYPES = new Set(["int", "long", "double", "float", "char", "void", "bool", "unsigned", "short", "vector", "string", "ifstream", "ofstream"]);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[^\n]*)|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/gm;

export function highlightCpp(code: string): string {
  let out = "", last = 0, m: RegExpExecArray | null;
  RE.lastIndex = 0;
  while ((m = RE.exec(code))) {
    out += esc(code.slice(last, m.index));
    const [tok, comment, str, pre, num, word] = m;
    if (comment) out += `<span class="tok-c">${esc(tok)}</span>`;
    else if (str) out += `<span class="tok-s">${esc(tok)}</span>`;
    else if (pre) out += `<span class="tok-p">${esc(tok)}</span>`;
    else if (num) out += `<span class="tok-n">${esc(tok)}</span>`;
    else if (word && KEYWORDS.has(word)) out += `<span class="tok-k">${esc(tok)}</span>`;
    else if (word && TYPES.has(word)) out += `<span class="tok-t">${esc(tok)}</span>`;
    else out += esc(tok);
    last = m.index + tok.length;
  }
  return out + esc(code.slice(last));
}
