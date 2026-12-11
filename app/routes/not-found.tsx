import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Link } from "react-router";
import { DocsBackground } from "@/components/docs-background";
import { baseOptions, linkItems } from "@/lib/layout.shared";
import { defaultDocsRoute } from "@/lib/shared";
import type { Route } from "./+types/not-found";

export function meta(_args: Route.MetaArgs) {
  return [{ title: "Page Not Found" }];
}

export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()} links={linkItems}>
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
        <DocsBackground />
        <div className="relative z-10 flex max-w-md flex-col items-center">
          <span className="mb-4 rounded-lg border border-fd-border bg-fd-secondary/60 px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-fd-primary">
            404
          </span>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
            Page not found
          </h1>
          <p className="mb-8 text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-fd-border bg-fd-card px-4 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Home
            </Link>
            <Link
              to={defaultDocsRoute}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
            >
              <BookOpen className="size-4" aria-hidden="true" />
              Open Docs
            </Link>
          </div>
        </div>
      </main>
    </HomeLayout>
  );
}
