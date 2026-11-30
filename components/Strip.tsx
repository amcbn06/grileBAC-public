import type { QState } from "@/lib/practice";

/** O celulă pe grilă: teal = corectă, roșu = de recuperat, gol = nevăzută. */
export function Strip({ cells, big = false }: { cells: QState[]; big?: boolean }) {
  const ok = cells.filter((c) => c === "ok").length;
  const wrong = cells.filter((c) => c === "wrong").length;
  return (
    <div
      className={big ? "strip big" : "strip"}
      role="img"
      aria-label={`${ok} corecte, ${wrong} de recuperat, ${cells.length - ok - wrong} nevăzute din ${cells.length}`}
    >
      {cells.map((c, i) => (
        <i key={i} className={c === "unseen" ? undefined : c} />
      ))}
    </div>
  );
}

export function StripLegend() {
  return (
    <div className="legend">
      <span><i className="ok" /> corectă</span>
      <span><i className="wrong" /> de recuperat</span>
      <span><i /> nevăzută</span>
    </div>
  );
}
