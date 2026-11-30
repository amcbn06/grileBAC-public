"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ICONS: Record<string, React.ReactNode> = {
  "/": <path d="M3 8.5 8 4l5 4.5V13H3z" />,
  "/examen": <><rect x="3.5" y="2.5" width="9" height="11" rx="1.5" /><path d="M6 6h4M6 8.5h4M6 11h2" /></>,
  "/clasament": <path d="M3 13V8h3v5M6.5 13V4h3v9M10 13V6.5h3V13" />,
  "/cont": <><circle cx="8" cy="5.5" r="2.5" /><path d="M3 13.5c.6-2.4 2.6-3.6 5-3.6s4.4 1.2 5 3.6" /></>,
};
const ITEMS = [
  { href: "/", label: "Acasă" },
  { href: "/examen", label: "Examen" },
  { href: "/clasament", label: "Clasament" },
  { href: "/cont", label: "Cont" },
];

function active(path: string, href: string) {
  if (href === "/") return path === "/" || path.startsWith("/capitol") || path.startsWith("/exersare");
  return path.startsWith(href);
}

export function SideNav({ wrongCount }: { wrongCount: number }) {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Principal">
      {ITEMS.map((it) => (
        <Link key={it.href} href={it.href} aria-current={active(path, it.href) ? "page" : undefined}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            {ICONS[it.href]}
          </svg>
          {it.label}
        </Link>
      ))}
      <Link href="/exersare?mode=wrong">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M3.5 8a4.5 4.5 0 1 0 1.3-3.2M3.5 3v2.4h2.4" />
        </svg>
        Grile de recuperat
        {wrongCount > 0 && <span className="nav-count num">{wrongCount}</span>}
      </Link>
    </nav>
  );
}

export function TopNav() {
  const path = usePathname();
  return (
    <nav aria-label="Principal">
      {ITEMS.map((it) => (
        <Link key={it.href} href={it.href} aria-current={active(path, it.href) ? "page" : undefined}>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
