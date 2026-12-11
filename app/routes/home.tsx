import { HomeLayout } from "fumadocs-ui/layouts/home";
import {
  ArrowRight,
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
      links={linkItems}
      style={{ "--fd-layout-width": "1300px" } as CSSProperties}
    >
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-20 sm:py-28">
        <DocsBackground />

        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-secondary/60 px-3.5 py-1 text-xs font-medium tracking-wide text-fd-secondary-foreground backdrop-blur-sm">
            <span
              className="size-1.5 rounded-full bg-fd-primary"
              aria-hidden="true"
            />
            {siteConfig.badge}
          </div>

          <h1 className="max-w-4xl font-extrabold tracking-tight text-fd-foreground text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.06]">
            {siteConfig.heroTitle}
            <br />
            <span className="bg-linear-to-r from-fd-primary via-fd-primary/80 to-fd-foreground/60 bg-clip-text text-transparent">
              {siteConfig.heroHighlight}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={defaultDocsRoute}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-fd-primary px-5 text-sm font-semibold text-fd-primary-foreground shadow-sm transition-all hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background"
            >
              Explore Docs
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-fd-border bg-fd-card/80 px-5 text-sm font-medium text-fd-foreground backdrop-blur-sm transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background"
            >
              View on GitHub
            </a>
          </div>

          <section
            aria-label="Documentation sections"
            className="mt-16 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3"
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
                  className="group block rounded-2xl border border-fd-border bg-fd-card/90 p-6 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-fd-primary/50 hover:bg-fd-card hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background"
                >
                  <article className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl border border-fd-border bg-fd-background text-fd-primary shadow-xs transition-colors group-hover:border-fd-primary/40 group-hover:bg-fd-primary/10">
                          {sectionIconMap[section.icon]}
                        </span>
                        {section.tag && (
                          <span className="rounded-full border border-fd-border bg-fd-secondary/60 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-fd-muted-foreground">
                            {section.tag}
                          </span>
                        )}
                      </div>
                      <h2 className="mb-1.5 text-lg font-semibold tracking-tight text-fd-foreground transition-colors group-hover:text-fd-primary">
                        {section.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-fd-muted-foreground">
                        {section.description}
                      </p>
                    </div>
                    <p className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-fd-primary/85 group-hover:text-fd-primary">
                      Open Section
                      <ArrowRight
                        className="ml-1.5 size-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </p>
                  </article>
                </Link>
              );
            })}
          </section>
        </div>
      </main>

      <footer className="mt-auto border-t border-fd-border bg-fd-card/60 px-6 py-5 text-fd-secondary-foreground">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-fd-foreground">
              {appName}
            </p>
            <p className="text-xs text-fd-muted-foreground">
              {siteConfig.footerText}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-fd-muted-foreground">
            <Link
              to={defaultDocsRoute}
              className="transition-colors hover:text-fd-foreground"
            >
              Documentation
            </Link>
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
