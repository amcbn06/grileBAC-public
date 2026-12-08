"use client";
// Programul unei lecții: colorat pe server (`html`), cu copiere și închidere/deschidere.
import { useState } from "react";

export function CodeBlock({ name, title, html, text }: { name: string; title?: string; html: string; text: string }) {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard indisponibil (conexiune nesigură): textul se poate selecta oricum */
    }
  };
  return (
    <figure className="lec-prog">
      <figcaption>
        <button type="button" className="lec-prog-t" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={open ? "open" : ""}><path d="M6 3.5 10.5 8 6 12.5" /></svg>
          <span>{title ?? "Program C++"}</span>
          <code>{name}</code>
        </button>
        <button type="button" className="linkbtn" onClick={copy}>{copied ? "Copiat" : "Copiază"}</button>
      </figcaption>
      {open && <pre className="code lec-pre" tabIndex={0}><code dangerouslySetInnerHTML={{ __html: html }} /></pre>}
    </figure>
  );
}
