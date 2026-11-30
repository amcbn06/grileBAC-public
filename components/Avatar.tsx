export function Avatar({ name, hue, size = 30 }: { name: string; hue: number; size?: number }) {
  return (
    <span
      className="avatar"
      aria-hidden="true"
      style={{ width: size, height: size, background: `hsl(${hue} var(--avatar-s) var(--avatar-l))`, color: `hsl(${hue} 45% var(--avatar-ink-l))` }}
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
