import { renderMermaidSVG } from "beautiful-mermaid";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { useMemo } from "react";

export interface MermaidProps {
  chart: string;
  caption?: string;
}

/**
 * SSR-safe, theme-aware Mermaid diagram renderer powered by `beautiful-mermaid`.
 * Inherits light/dark and per-subject CSS variables directly from Fumadocs.
 */
export function Mermaid({ chart, caption }: MermaidProps) {
  const { svg, failed } = useMemo(() => {
    try {
      const rendered = renderMermaidSVG(chart.trim(), {
        bg: "var(--color-fd-card)",
        fg: "var(--color-fd-foreground)",
        line: "var(--color-fd-muted-foreground)",
        accent: "var(--color-fd-primary)",
        muted: "var(--color-fd-muted-foreground)",
        surface: "var(--color-fd-secondary)",
        border: "var(--color-fd-border)",
        font: "var(--font-sans)",
        transparent: true,
        padding: 28,
      });
      return { svg: rendered, failed: false };
    } catch {
      return { svg: "", failed: true };
    }
  }, [chart]);

  if (failed) {
    return (
      <CodeBlock title="Mermaid">
        <Pre>{chart}</Pre>
      </CodeBlock>
    );
  }

  return (
    <figure className="not-prose my-6 overflow-x-auto rounded-2xl border border-fd-border bg-fd-card/60 p-4 sm:p-6">
      <div
        className="flex justify-center [&_svg]:h-auto [&_svg]:max-w-full"
        // SVG is synchronously generated from trusted MDX source via beautiful-mermaid
        // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted SVG diagram output
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {caption && (
        <figcaption className="mt-3 text-center text-xs text-fd-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
