import { visit } from "unist-util-visit";
import { h } from "hastscript";

export function remarkCustomDirectives() {
  return (tree) => {
    visit(tree, (node) => {
      if (
        node.type === "containerDirective" ||
        node.type === "leafDirective" ||
        node.type === "textDirective"
      ) {
        const data = node.data || (node.data = {});
        const hast = h(node.name, node.attributes);

        data.hName = hast.tagName;
        data.hProperties = hast.properties;
      }
    });
  };
}

export function remarkCallouts() {
  return (tree) => {
    visit(tree, "containerDirective", (node) => {
      if (["note", "warning", "tip", "important", "quote", "aside"].includes(node.name)) {
        const data = node.data || (node.data = {});
        data.hName = "div";
        data.hProperties = {
          className: [`callout callout-${node.name}`],
          "data-callout": node.name,
        };
      }
    });
  };
}
