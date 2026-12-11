import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";
import { cn } from "@/lib/cn";

export interface WeekModule {
  title: string;
  description: string;
  link: string;
}

export interface WeekOverviewProps {
  title: string;
  description: string;
  modules: WeekModule[];
  ctaLabel?: string;
}

/**
 * Displays a structured module overview card grid for course weeks or multi-part guides.
 */
export function WeekOverview({
  title,
  description,
  modules,
  ctaLabel = "Start Learning",
}: WeekOverviewProps) {
  return (
    <section className="not-prose my-8 overflow-hidden rounded-xl border border-fd-border bg-linear-to-br from-fd-card to-fd-muted/20 shadow-sm">
      <header className="flex flex-col space-y-1.5 border-b border-fd-border bg-fd-muted/10 p-6">
        <h2 className="text-2xl font-bold leading-none tracking-tight text-fd-primary/90">
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-fd-muted-foreground">
          {description}
        </p>
      </header>
      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <Link
              key={mod.link}
              to={mod.link}
              className={cn(
                "group relative flex flex-col justify-between rounded-xl border border-fd-border bg-fd-card p-5 transition-all duration-300",
                "hover:-translate-y-1 hover:border-fd-primary/50 hover:shadow-lg",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background",
              )}
            >
              <article className="flex h-full flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-fd-primary/10 p-2 text-fd-primary ring-1 ring-fd-primary/20 transition-colors group-hover:bg-fd-primary group-hover:text-fd-primary-foreground">
                      <CheckCircle2 className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold leading-tight tracking-tight text-fd-foreground transition-colors group-hover:text-fd-primary">
                      {mod.title}
                    </h3>
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-fd-muted-foreground">
                    {mod.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center text-xs font-semibold uppercase tracking-wider text-fd-primary/80 group-hover:text-fd-primary">
                  {ctaLabel}
                  <ArrowRight
                    className="ml-2 size-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
