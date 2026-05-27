import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-semibold tracking-tight mt-10 mb-4 text-neutral-900 dark:text-neutral-100">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-semibold tracking-tight mt-8 mb-3 text-neutral-900 dark:text-neutral-100">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-semibold mt-6 mb-2 text-neutral-900 dark:text-neutral-100">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-base leading-7 mb-5 text-neutral-700 dark:text-neutral-300">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-outside pl-5 mb-5 space-y-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-outside pl-5 mb-5 space-y-1">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-base leading-7 text-neutral-700 dark:text-neutral-300">
      {children}
    </li>
  ),
  code: ({ children }) => (
    <code className="bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-sm font-mono text-neutral-800 dark:text-neutral-200">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="bg-neutral-950 text-neutral-100 p-4 rounded-lg overflow-x-auto mb-5 text-sm font-mono leading-relaxed">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-neutral-300 dark:border-neutral-700 pl-4 my-5 text-neutral-500 dark:text-neutral-400 italic">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="underline underline-offset-4 text-neutral-900 dark:text-neutral-100 hover:text-neutral-500 transition-colors"
    >
      {children}
    </a>
  ),
  hr: () => (
    <hr className="border-neutral-200 dark:border-neutral-800 my-8" />
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
      {children}
    </strong>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
