"use client";
// Cuprinsul lecției, care se poate ascunde (alegerea se ține minte în browser), lângă textul lecției.
import { useEffect, useState } from "react";

export function LessonLayout({ toc, children }: { toc: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    try {
      if (localStorage.getItem("lec-toc") === "0") setOpen(false);
    } catch {
      /* fără localStorage rămâne deschis */
    }
  }, []);
  const set = (v: boolean) => {
    setOpen(v);
    try {
      localStorage.setItem("lec-toc", v ? "1" : "0");
    } catch {
      /* alegerea nu se ține minte */
    }
  };
  return (
    <div className="lec" data-toc={open ? "open" : "closed"}>
      <aside className="lec-side">
        <button type="button" className="lec-toc-btn" aria-expanded={open} onClick={() => set(!open)}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M2.5 4h11M2.5 8h11M2.5 12h7" /></svg>
          {open ? "Ascunde cuprinsul" : "Cuprins"}
        </button>
        {open && toc}
      </aside>
      <article className="lec-body">{children}</article>
    </div>
  );
}
