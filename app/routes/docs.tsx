import { useFumadocsLoader } from "fumadocs-core/source/client";
import { DocsLayout } from "fumadocs-ui/layouts/spacious";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/spacious/page";
import { use } from "react";
import { redirect } from "react-router";
import { useMDXComponents } from "@/components/mdx";
import { baseOptions, linkItems } from "@/lib/layout.shared";
import {
  defaultDocsRoute,
  docsRoute,
  getPageImageUrl,
  getSectionThemeStyle,
  gitConfig,
} from "@/lib/shared";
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
    <DocsPage toc={toc}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:image" content={imagePath} />

      <DocsTitle>{title}</DocsTitle>
      <DocsDescription className="mb-0">{description}</DocsDescription>

      <div className="flex flex-row flex-wrap items-center gap-2 border-b pt-1 pb-6">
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
  const sectionStyle = getSectionThemeStyle(section);

  return (
    <div
      className="contents"
      data-section={section}
      data-section-themed={sectionStyle ? "" : undefined}
      style={sectionStyle}
    >
      <DocsLayout
        {...baseOptions()}
        links={linkItems.filter((item) => item.type === "icon")}
        tabs={{
          transform(option) {
            const prefix = `${docsRoute}/`;
            const sectionSlug = option.url.startsWith(prefix)
              ? option.url.slice(prefix.length).split("/")[0]
              : undefined;
            const style = getSectionThemeStyle(sectionSlug);
            if (!style) return option;

            return {
              ...option,
              icon: option.icon ? (
                <span
                  data-section-themed=""
                  style={style}
                  className="inline-flex size-4 items-center justify-center text-fd-primary"
                >
                  {option.icon}
                </span>
              ) : (
                option.icon
              ),
              props: {
                ...option.props,
                "data-section-themed": "",
                style: { ...style, ...option.props?.style },
              },
            };
          },
        }}
        tree={pageTree}
      >
        <Content {...page} />
      </DocsLayout>
    </div>
  );
}
