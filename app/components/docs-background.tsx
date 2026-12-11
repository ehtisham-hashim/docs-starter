/**
 * Subtle architectural grid + soft ambient radial glow.
 * Uses `color-mix()` so it adapts cleanly to light and dark Fumadocs themes.
 */
export function DocsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-40 dark:opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--color-fd-border) 60%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--color-fd-border) 60%, transparent) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 70% 55% at 50% 20%, black 15%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 55% at 50% 20%, black 15%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 -top-24 h-[26rem]"
        style={{
          backgroundImage:
            "radial-gradient(50% 55% at 50% 0%, color-mix(in oklab, var(--color-fd-primary) 5%, transparent) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
