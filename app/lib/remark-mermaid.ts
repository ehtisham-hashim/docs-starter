interface MdastNode {
  type: string;
  lang?: string | null;
  value?: string;
  name?: string;
  attributes?: Array<{ type: string; name: string; value: string }>;
  children?: MdastNode[];
}

function transformNode(node: MdastNode): void {
  if (!Array.isArray(node.children)) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === "code" && child.lang === "mermaid") {
      node.children[i] = {
        type: "mdxJsxFlowElement",
        name: "Mermaid",
        attributes: [
          {
            type: "mdxJsxAttribute",
            name: "chart",
            value: child.value ?? "",
          },
        ],
        children: [],
      };
    } else {
      transformNode(child);
    }
  }
}

/**
 * Converts fenced ```mermaid code blocks into `<Mermaid chart="..." />` JSX nodes
 * so authors and AI assistants can write either standard Markdown fences or JSX.
 */
export function remarkMermaid() {
  return (tree: MdastNode) => {
    transformNode(tree);
  };
}
