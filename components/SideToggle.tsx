"use client";
import { useState } from "react";

/** Închide bara laterală la o coloană de pictograme sau o deschide la loc. Alegerea e într-un cookie, ca serverul să deseneze direct starea bună. */
export function SideToggle({ collapsed: initial }: { collapsed: boolean }) {
  const [collapsed, setCollapsed] = useState(initial);
  const go = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !collapsed;
    setCollapsed(next);
    e.currentTarget.closest<HTMLElement>(".shell")?.setAttribute("data-side", next ? "collapsed" : "open");
    document.cookie = `side=${next ? "collapsed" : "open"}; path=/; max-age=31536000; samesite=lax`;
  };
  return (
    <button type="button" className="side-toggle" onClick={go} aria-label={collapsed ? "Deschide bara laterală" : "Închide bara laterală"} title={collapsed ? "Deschide bara laterală" : "Închide bara laterală"}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: collapsed ? "rotate(180deg)" : undefined }}>
        <rect x="2.5" y="3" width="11" height="10" rx="1.5" /><path d="M6.5 3v10M10.5 6.5 9 8l1.5 1.5" />
      </svg>
      <span>Închide bara</span>
    </button>
  );
}
