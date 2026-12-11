import { getPageTreePeers } from "fumadocs-core/page-tree";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Callout } from "fumadocs-ui/components/callout";
import { Card, Cards } from "fumadocs-ui/components/card";
import { File, Files, Folder } from "fumadocs-ui/components/files";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { useLocation } from "react-router";
import { DFASimulator, MatrixTransformDemo } from "./interactive";
import { InteractiveFrame } from "./interactive/client-frame";
import { Mermaid } from "./mdx/mermaid";
import { WeekOverview } from "./week-overview";

export function DocsCategory({ url }: { url?: string }) {
  const { full } = useTreeContext();
  const { pathname } = useLocation();
  const peers = getPageTreePeers(full, url ?? pathname);

  if (peers.length === 0) return null;

  return (
    <Cards>
      {peers.map((peer) => (
        <Card
          key={peer.url}
          href={peer.url}
          title={peer.name}
          description={peer.description}
        />
      ))}
    </Cards>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Callout,
    DFASimulator,
    DocsCategory,
    File,
    Files,
    Folder,
    InteractiveFrame,
    MatrixTransformDemo,
    Mermaid,
    Step,
    Steps,
    Tab,
    Tabs,
    TypeTable,
    WeekOverview,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
