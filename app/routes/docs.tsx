import { useFumadocsLoader } from "fumadocs-core/source/client";
import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/notebook/page";
import { use } from "react";
import { redirect } from "react-router";
import { useMDXComponents } from "@/components/mdx";
import { baseOptions, linkItems } from "@/lib/layout.shared";
import { defaultDocsRoute, getPageImageUrl, gitConfig } from "@/lib/shared";
import { docs, source } from "@/lib/source";
import type { Route } from "./+types/docs";

export async function loader({ params }: Route.LoaderArgs) {
  const slugs = params["*"].split("/").filter((v) => v.length > 0);
  if (slugs.length === 0) {
    throw redirect(defaultDocsRoute);
  }

  const page = source.getPage(slugs);
  if (!page) throw new Response("Not found", { status: 404 });

  return {
    path: page.path,
    section: slugs[0] ?? "root",
    title: page.data.title,
    description: page.data.description,
    markdownUrl: `/llms.mdx${page.url}.md`,
    pageTree: await source.serializePageTree(source.getPageTree()),
    imagePath: getPageImageUrl(page).url,
  };
}

function Content({
  path,
  title,
  description,
  markdownUrl,
  imagePath,
}: {
  path: string;
  title: string;
  description?: string;
  markdownUrl: string;
  imagePath: string;
}) {
  const page = docs.client().getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  // content is loaded lazily, call `page.preload()` in your loader to avoid suspending
  const { toc } = use(page.load());
  const Mdx = page.body;
  const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(path)}`;

  return (
    <DocsPage
      toc={toc}
      tableOfContent={{
        style: "clerk",
      }}
    >
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:image" content={imagePath} />

      <div className="relative flex flex-col items-start gap-2 @sm:flex-row @sm:items-center">
        <DocsTitle className="break-words text-[1.75em] font-semibold">
          {title}
        </DocsTitle>
        <div className="ml-auto hidden shrink-0 flex-row items-center justify-end gap-2 @sm:flex">
          <MarkdownCopyButton markdownUrl={markdownUrl} />
          <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
        </div>
      </div>

      <DocsDescription className="mb-2 text-lg text-fd-muted-foreground">
        {description}
      </DocsDescription>

      <div className="flex items-center gap-2 pb-4 @sm:hidden">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
      </div>

      <DocsBody>
        <Mdx components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { pageTree, section, ...page } = useFumadocsLoader(loaderData);
  const { nav, ...base } = baseOptions();

  return (
    <div data-section={section} className="contents">
      <DocsLayout
        {...base}
        links={linkItems.filter((item) => item.type === "icon")}
        nav={{
          ...nav,
          mode: "top",
        }}
        sidebar={{
          collapsible: true,
        }}
        tabMode="navbar"
        tree={pageTree}
      >
        <Content {...page} />
      </DocsLayout>
    </div>
  );
}
