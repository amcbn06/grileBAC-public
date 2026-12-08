"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark } from "./Mark";

/** Ce trebuie să știe navigarea despre o materie. */
export type NavSubject = { id: string; name: string; scope: string; cards: boolean; lessons: boolean };

const ICONS: Record<string, React.ReactNode> = {
  home: <path d="M3 8.5 8 4l5 4.5V13H3z" />,
  exam: <><rect x="3.5" y="2.5" width="9" height="11" rx="1.5" /><path d="M6 6h4M6 8.5h4M6 11h2" /></>,
  board: <path d="M3 13V8h3v5M6.5 13V4h3v9M10 13V6.5h3V13" />,
  cards: <><rect x="2.5" y="4.5" width="9" height="8" rx="1.5" /><path d="M5 2.5h7.5a1 1 0 0 1 1 1V10" /></>,
  book: <><path d="M3 3.5h4a1 1 0 0 1 1 1V13a1 1 0 0 0-1-1H3z" /><path d="M13 3.5H9a1 1 0 0 0-1 1V13a1 1 0 0 1 1-1h4z" /></>,
  subjects: <><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" /><rect x="9" y="2.5" width="4.5" height="4.5" rx="1" /><rect x="2.5" y="9" width="4.5" height="4.5" rx="1" /><rect x="9" y="9" width="4.5" height="4.5" rx="1" /></>,
  account: <><circle cx="8" cy="5.5" r="2.5" /><path d="M3 13.5c.6-2.4 2.6-3.6 5-3.6s4.4 1.2 5 3.6" /></>,
};

type Item = { href: string; label: string; icon: string; on: boolean; count?: number };

/** Materia din primul segment al adresei, dacă e una din registru. */
function useSubject(subjects: NavSubject[]) {
  const path = usePathname();
  const first = path.split("/")[1];
  return { path, subject: subjects.find((s) => s.id === first) };
}

function items(path: string, subject: NavSubject | undefined, wrong: Record<string, number>): { main: Item[]; recover?: Item; switcher?: Item; account: Item } {
  const account = { href: "/cont", label: "Cont", icon: "account", on: path.startsWith("/cont") };
  if (!subject) return { main: [{ href: "/materii", label: "Materii", icon: "subjects", on: path === "/materii" }], account };
  const b = `/${subject.id}`;
  const under = (seg: string) => path.startsWith(`${b}/${seg}`);
  const main: Item[] = [
    { href: b, label: "Acasă", icon: "home", on: path === b || under("capitol") || under("exersare") },
    { href: `${b}/examen`, label: "Examen", icon: "exam", on: under("examen") },
    { href: `${b}/clasament`, label: "Clasament", icon: "board", on: under("clasament") },
  ];
  if (subject.cards) main.push({ href: `${b}/formule`, label: "Formule", icon: "cards", on: under("formule") });
  if (subject.lessons) main.push({ href: `${b}/resurse`, label: "Resurse", icon: "book", on: under("resurse") });
  return {
    main,
    recover: { href: `${b}/exersare?mode=wrong`, label: "Grile de recuperat", icon: "wrong", on: false, count: wrong[subject.id] ?? 0 },
    switcher: { href: "/materii", label: "Schimbă materia", icon: "subjects", on: false },
    account,
  };
}

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      {name === "wrong" ? <path d="M3.5 8a4.5 4.5 0 1 0 1.3-3.2M3.5 3v2.4h2.4" /> : ICONS[name]}
    </svg>
  );
}

/** Sigla și numele sitului; sub el, materia curentă (sau „Bacalaureat” pe paginile fără materie). */
export function Brand({ subjects, compact = false }: { subjects: NavSubject[]; compact?: boolean }) {
  const { subject } = useSubject(subjects);
  return (
    <Link href="/" className="brand" aria-label={compact ? "grileBAC, acasă" : undefined}>
      <Mark size={compact ? 22 : 26} />
      <span className="brand-name">
        grileBAC
        {!compact && <span className="brand-scope">{subject ? `${subject.name} · ${subject.scope}` : "Bacalaureat"}</span>}
      </span>
    </Link>
  );
}

export function SideNav({ subjects, wrong }: { subjects: NavSubject[]; wrong: Record<string, number> }) {
  const { path, subject } = useSubject(subjects);
  const { main, recover, switcher, account } = items(path, subject, wrong);
  const all = [...main, ...(recover ? [recover] : []), ...(switcher ? [switcher] : []), account];
  return (
    <nav className="nav" aria-label="Principal">
      {all.map((it) => (
        <Link key={it.href + it.label} href={it.href} title={it.label} aria-current={it.on ? "page" : undefined}>
          <Icon name={it.icon} />
          {it.label}
          {!!it.count && <span className="nav-count num">{it.count}</span>}
        </Link>
      ))}
    </nav>
  );
}

/** Navigarea de pe telefon: fără grilele de recuperat (sunt pe pagina de acasă), iar materia curentă e un link către alegerea materiei. */
export function TopNav({ subjects, wrong }: { subjects: NavSubject[]; wrong: Record<string, number> }) {
  const { path, subject } = useSubject(subjects);
  const { main, account } = items(path, subject, wrong);
  return (
    <>
      {subject && <Link href="/materii" className="subj-pill" aria-label={`${subject.name}, schimbă materia`}>{subject.name}</Link>}
      <nav aria-label="Principal">
        {[...main, account].map((it) => (
          <Link key={it.href} href={it.href} aria-current={it.on ? "page" : undefined}>
            {it.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
