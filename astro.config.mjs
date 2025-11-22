// @ts-check
import { defineConfig } from "astro/config";
import solidJs from "@astrojs/solid-js";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { remarkCustomDirectives, remarkCallouts } from "./src/lib/markdown-plugins.mjs";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://thessholloway.github.io",
  integrations: [
    solidJs(),
    mdx(),
  ],
  markdown: {
    remarkPlugins: [
      remarkGfm,
      remarkDirective,
      remarkCustomDirectives,
      remarkCallouts,
    ],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: "wrap",
          properties: {
            className: ["heading-link"],
          },
        },
      ],
    ],
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
});