import type { BaseLayoutProps, LinkItemType } from "fumadocs-ui/layouts/shared";
import { BookOpen, Rss } from "lucide-react";
import { appName, defaultDocsRoute, gitConfig } from "./shared";

export const linkItems: LinkItemType[] = [
  {
    text: "Docs",
    url: defaultDocsRoute,
    icon: <BookOpen />,
    active: "nested-url",
  },
  {
    type: "icon",
    url: "/rss.xml",
    text: "RSS",
    label: "RSS Feed",
    icon: <Rss />,
    external: true,
  },
];

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2">
          <img
            src="/logo.svg"
            alt=""
            width={22}
            height={22}
            className="size-5.5 rounded-md"
          />
          <span className="font-semibold tracking-tight">{appName}</span>
        </span>
      ),
      transparentMode: "top",
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    themeSwitch: {
      mode: "light-dark-system",
    },
  };
}
