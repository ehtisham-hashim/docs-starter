import { HomeLayout } from "fumadocs-ui/layouts/home";
import {
  BookOpen,
  Code2,
  Compass,
  Layers,
  Sparkles,
  Variable,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { DocsBackground } from "@/components/docs-background";
import { baseOptions, linkItems } from "@/lib/layout.shared";
import {
  appName,
  defaultDocsRoute,
  getSectionThemeStyle,
  gitConfig,
  type HomeSection,
  siteConfig,
} from "@/lib/shared";
import type { Route } from "./+types/home";

const sectionIconMap: Record<HomeSection["icon"], ReactNode> = {
  compass: <Compass className="size-5" aria-hidden="true" />,
  book: <BookOpen className="size-5" aria-hidden="true" />,
  code: <Code2 className="size-5" aria-hidden="true" />,
  variable: <Variable className="size-5" aria-hidden="true" />,
  layers: <Layers className="size-5" aria-hidden="true" />,
  sparkles: <Sparkles className="size-5" aria-hidden="true" />,
};

export function meta(_args: Route.MetaArgs) {
  return [
    { title: appName },
    { name: "description", content: siteConfig.description },
  ];
}

export default function Home() {
  const base = baseOptions();

  return (
    <HomeLayout
      {...base}
      links={linkItems.filter((item) => item.type === "icon")}
      style={{ "--fd-layout-width": "1300px" } as CSSProperties}
    >
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:px-6 sm:py-24">
        <DocsBackground />

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-secondary/50 px-3 py-1 text-xs font-medium text-fd-secondary-foreground backdrop-blur-sm">
            <span
              className="size-1.5 rounded-full bg-sky-400"
              aria-hidden="true"
            />
            {siteConfig.badge}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-fd-foreground sm:text-6xl sm:leading-[1.08]">
            {siteConfig.heroTitle}
            <br />
            <span className="bg-linear-to-r from-sky-600 to-slate-500 bg-clip-text text-transparent dark:from-sky-200 dark:to-zinc-400">
              {siteConfig.heroHighlight}
            </span>
          </h1>

          <p className="max-w-xl text-base text-fd-muted-foreground sm:text-lg">
            {siteConfig.description}
          </p>

          <section
            aria-label="Subjects and guides"
            className="mt-10 grid w-full grid-cols-1 gap-4 text-left md:grid-cols-3"
          >
            {siteConfig.sections.map((section) => {
              const sectionStyle = getSectionThemeStyle(section.section);
              return (
                <Link
                  key={section.title}
                  to={section.href}
                  data-section={section.section}
                  data-section-themed={sectionStyle ? "" : undefined}
                  style={sectionStyle}
                  className="group rounded-2xl border border-fd-border bg-fd-card/90 p-6 shadow-sm transition-colors duration-150 hover:border-fd-primary/40 hover:bg-fd-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
                >
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg border border-fd-border bg-fd-background text-fd-primary shadow-xs transition-colors group-hover:border-fd-primary/30 group-hover:bg-fd-primary/10">
                    {sectionIconMap[section.icon]}
                  </div>
                  <h2 className="mb-1.5 text-lg font-semibold tracking-tight text-fd-foreground">
                    {section.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-fd-muted-foreground">
                    {section.description}
                  </p>
                </Link>
              );
            })}
          </section>
        </div>
      </main>

      <footer className="mt-auto border-t border-fd-border/60 px-6 py-4 text-xs text-fd-muted-foreground">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-medium text-fd-foreground">{appName}</span>
            {" · "}
            {siteConfig.footerText}
          </p>
          <div className="flex items-center gap-4">
            <Link
              to={defaultDocsRoute}
              className="transition-colors hover:text-fd-foreground"
            >
              Notes
            </Link>
            <Link
              to="/docs/starter-guide"
              className="transition-colors hover:text-fd-foreground"
            >
              Guide
            </Link>
            <a
              href="/rss.xml"
              className="transition-colors hover:text-fd-foreground"
            >
              RSS
            </a>
            <a
              href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-fd-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </HomeLayout>
  );
}
