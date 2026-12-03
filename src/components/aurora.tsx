/** Slow drifting lime/green glow behind the page. Pure CSS, GPU-composited, static for reduced motion. */
export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-1/4 -top-1/3 h-[70vmax] w-[70vmax] animate-aurora-a rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)] opacity-60 blur-3xl dark:opacity-50" />
      <div className="absolute -right-1/4 top-1/4 h-[60vmax] w-[60vmax] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_14%,#4b6b2a),transparent)] opacity-40 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,var(--background)_92%)]" />
    </div>
  );
}
