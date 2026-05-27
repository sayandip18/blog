import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getAllPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: `${post.title} — engineering blog`,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let PostContent: React.ComponentType;
  try {
    const mod = await import(`@/content/${slug}.mdx`);
    PostContent = mod.default;
  } catch {
    notFound();
  }

  const post = getAllPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight mb-3 text-neutral-900 dark:text-neutral-100">
          {post.title}
        </h1>
        <div className="flex items-center gap-3 text-sm text-neutral-400">
          <time dateTime={post.date}>{formattedDate}</time>
          <span aria-hidden>·</span>
          <span>{post.readingTime}</span>
        </div>
      </div>

      <article>
        <PostContent />
      </article>
    </main>
  );
}
