export function Pill({ children }: { children: string }) {
  return (
    <span className="pill">
      <span className="pill__dot" />
      <span className="t-small">{children}</span>
    </span>
  );
}
