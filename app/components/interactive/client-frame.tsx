import { type ReactNode, Suspense, useEffect, useState } from "react";

export interface InteractiveFrameProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Consistent card frame for interactive MDX widgets (`mafs`, `@xyflow/react`, etc.).
 */
export function InteractiveFrame({
  title,
  subtitle,
  badge,
  children,
  footer,
}: InteractiveFrameProps) {
  return (
    <section className="not-prose my-6 overflow-hidden rounded-2xl border border-fd-border bg-fd-card/70 shadow-xs">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-fd-border/70 bg-fd-secondary/35 px-4 py-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold tracking-tight text-fd-foreground">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-fd-muted-foreground">{subtitle}</p>
          )}
        </div>
        {badge && (
          <span className="rounded-lg border border-fd-primary/25 bg-fd-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-fd-primary">
            {badge}
          </span>
        )}
      </header>
      <div className="p-4">{children}</div>
      {footer && (
        <footer className="border-t border-fd-border/70 bg-fd-background/50 px-4 py-2.5 text-xs text-fd-muted-foreground">
          {footer}
        </footer>
      )}
    </section>
  );
}

/**
 * Client-only Suspense boundary for browser-dependent visualization libraries
 * so SSR pre-rendering stays clean and non-interactive pages stay lean.
 */
export function ClientOnly({
  children,
  fallbackHeight = 320,
}: {
  children: ReactNode;
  fallbackHeight?: number;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const placeholder = (
    <div
      className="flex items-center justify-center rounded-2xl border border-fd-border bg-fd-card/60 text-xs text-fd-muted-foreground"
      style={{ minHeight: fallbackHeight }}
    >
      Loading interactive demo…
    </div>
  );

  if (!mounted) return placeholder;

  return <Suspense fallback={placeholder}>{children}</Suspense>;
}
