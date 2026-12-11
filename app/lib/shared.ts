import { createGetUrl } from "fumadocs-core/source";

export const appName = "Docs Starter";
export const docsRoute = "/docs";
/**
 * Default page opened when clicking "Explore Docs" or visiting `/docs` directly.
 * Point this to your first root tab so the Notebook navbar tabs appear immediately.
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
  /** Optional tag displayed in the top-right of the card */
  tag?: string;
  /** Optional folder slug matching a key in `SECTION_COLOR_SCHEMES` (`app/lib/themes.ts`) */
  section?: string;
}

/**
 * Central landing page content — edit this object to customize your site
 * without touching layout components.
 */
export const siteConfig = {
  badge: "Fumadocs + React Router v7",
  heroTitle: "Structured Notes &",
  heroHighlight: "Documentation",
  description:
    "A fast, themeable course-notes and documentation starter powered by Fumadocs UI, React Router, and MDX.",
  footerText: "Built with Fumadocs on React Router.",
  sections: [
    {
      title: "Theory of Automata",
      description:
        "Abstract machines, finite state models, DFAs, and formal language definitions.",
      href: "/docs/theory-of-automata/w1",
      icon: "code",
      tag: "Course 1",
      section: "theory-of-automata",
    },
    {
      title: "Linear Algebra",
      description:
        "Matrices, matrix operations, vector spaces, determinants, and linear mappings.",
      href: "/docs/linear-algebra/w1",
      icon: "variable",
      tag: "Course 2",
      section: "linear-algebra",
    },
    {
      title: "Starter Guide",
      description:
        "Configure branding, Solar theme presets, per-course accent colors, and root tabs.",
      href: "/docs/starter-guide",
      icon: "compass",
      tag: "Setup",
      section: "starter-guide",
    },
    {
      title: "MDX Components",
      description:
        "Explore Callouts, Tabs, Accordions, File Trees, TypeTable, and WeekOverview grids.",
      href: "/docs/starter-guide/components",
      icon: "layers",
      tag: "UI Kit",
      section: "starter-guide",
    },
    {
      title: "Search, RSS & LLMs",
      description:
        "Static full-text search, RSS feed (/rss.xml), OG images, and /llms.txt exports included.",
      href: "/docs/starter-guide/customization",
      icon: "sparkles",
      tag: "Built-in",
      section: "starter-guide",
    },
    {
      title: "Course Template Pattern",
      description:
        "Add new subjects by dropping a root folder with Week folders and WeekOverview cards.",
      href: "/docs/theory-of-automata/w2",
      icon: "book",
      tag: "Pattern",
      section: "theory-of-automata",
    },
  ] satisfies HomeSection[],
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.webp"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
