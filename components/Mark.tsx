/** Semnul grileBAC: trei bare rotunjite stivuite. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <rect x="5" y="2" width="16" height="6" rx="3" style={{ fill: "var(--mark)" }} />
      <rect x="3" y="10" width="20" height="6" rx="3" style={{ fill: "var(--mark)" }} />
      <rect x="6" y="18" width="14" height="6" rx="3" style={{ fill: "var(--mark)" }} opacity="0.55" />
    </svg>
  );
}
