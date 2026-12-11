import { createGetUrl } from "fumadocs-core/source";

export const appName = "Docs Starter";
export const docsRoute = "/docs";
/**
 * Default page opened when clicking "Docs" or visiting `/docs` directly.
 * Point this to your first root folder so the sidebar subject switcher starts on it.
 */
export const defaultDocsRoute = "/docs/theory-of-automata/w1";
export const docsImageRoute = "/og/docs";

/**
 * Update this with your GitHub repository details.
 * Used for header links, "Edit on GitHub", and view options.
 */
export const gitConfig = {
  user: "ehtisham-hashim",
  repo: "docs-starter",
  branch: "main",
};

export {
  getSectionThemeStyle,
  SECTION_COLOR_SCHEMES,
  type SectionColorScheme,
} from "./themes";

export interface HomeSection {
  title: string;
  description: string;
  href: string;
  /** Must match a key in `sectionIconMap` inside `app/routes/home.tsx` */
  icon: "compass" | "book" | "code" | "variable" | "layers" | "sparkles";
  /** Optional folder slug matching a key in `SECTION_COLOR_SCHEMES` (`app/lib/themes.ts`) */
  section?: string;
}

/**
 * Central landing page content — edit this object to customize your site
 * without touching layout components.
 */
export const siteConfig = {
  badge: "Fumadocs · React Router",
  heroTitle: "Structured Notes &",
  heroHighlight: "Documentation",
  description: "Comprehensive course notes, documentation, and starter guides.",
  footerText: "Built with Fumadocs on React Router.",
  sections: [
    {
      title: "Theory of Automata",
      description: "Study of abstract machines, DFAs, and formal languages.",
      href: "/docs/theory-of-automata/w1",
      icon: "code",
      section: "theory-of-automata",
    },
    {
      title: "Linear Algebra",
      description:
        "Matrices, vector spaces, determinants, and linear mappings.",
      href: "/docs/linear-algebra/w1",
      icon: "variable",
      section: "linear-algebra",
    },
    {
      title: "Starter Guide",
      description: "Customize branding, subject color schemes, and MDX blocks.",
      href: "/docs/starter-guide",
      icon: "compass",
      section: "starter-guide",
    },
  ] satisfies HomeSection[],
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.webp"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
