import type { CSSProperties } from "react";

export interface SectionColorScheme {
  /** Human-readable name for the scheme (useful in docs/UI) */
  label: string;
  /** Primary accent color in light mode (any valid CSS color: hsl, oklch, hex) */
  light: string;
  /** Primary accent color in dark mode */
  dark: string;
}

/**
 * Per-subject / per-section primary color schemes.
 * Add a key matching your folder name under `content/docs/<section>` and
 * the docs layout + home cards will automatically adopt its accent colors.
 */
export const SECTION_COLOR_SCHEMES: Record<string, SectionColorScheme> = {
  "theory-of-automata": {
    label: "Coral",
    light: "hsl(10deg 80% 55%)",
    dark: "hsl(10deg 90% 65%)",
  },
  "linear-algebra": {
    label: "Violet",
    light: "hsl(270deg 80% 60%)",
    dark: "hsl(270deg 90% 75%)",
  },
  "starter-guide": {
    label: "Amber",
    light: "hsl(42deg 90% 42%)",
    dark: "hsl(45deg 90% 64%)",
  },
};

export function getSectionThemeStyle(
  section?: string,
): CSSProperties | undefined {
  if (!section) return undefined;
  const scheme = SECTION_COLOR_SCHEMES[section];
  if (!scheme) return undefined;

  return {
    "--fd-section-light": scheme.light,
    "--fd-section-dark": scheme.dark,
  } as CSSProperties;
}
