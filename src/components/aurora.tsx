/** A soft, static glow behind the page: one layer, painted once, so it costs nothing while scrolling. */
export function Aurora() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(60vmax 60vmax at 0% 0%, color-mix(in oklab, var(--brand) 11%, transparent), transparent 70%), radial-gradient(55vmax 55vmax at 100% 40%, color-mix(in oklab, var(--brand) 8%, transparent), transparent 70%)",
      }}
    />
  );
}
