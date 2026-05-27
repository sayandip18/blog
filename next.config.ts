import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter"] as any,
    rehypePlugins: [["rehype-pretty-code", { theme: "github-dark" }]] as any,
  },
});

export default withMDX(nextConfig);
