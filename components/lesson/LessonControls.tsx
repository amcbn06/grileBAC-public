"use client";
// Deschide sau închide dintr-o dată toate rezolvările (<details class="lec-sol">) din lecție.
import { useState } from "react";

export function SolutionsToggle() {
  const [open, setOpen] = useState(false);
  const go = () => {
    const next = !open;
    document.querySelectorAll<HTMLDetailsElement>("details.lec-sol").forEach((d) => { d.open = next; });
    setOpen(next);
  };
  return (
    <button type="button" className="btn" onClick={go} aria-pressed={open}>
      {open ? "Închide toate rezolvările" : "Deschide toate rezolvările"}
    </button>
  );
}
