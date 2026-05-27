import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, groupPostsByMonthYear } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing on AI engineering, backend systems, and software engineering.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const groups = groupPostsByMonthYear(posts);

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight mb-12">
        Zero to One Engineering by Sayandip
      </h1>

      {groups.length === 0 ? (
        <p className="text-neutral-500">No posts yet.</p>
      ) : (
        <div className="space-y-10">
          {groups.map(([monthYear, monthPosts]) => (
            <section key={monthYear}>
              <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-widest mb-4">
                {monthYear}
              </h2>
              <ul className="space-y-4">
                {monthPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group flex items-baseline justify-between gap-6"
                    >
                      <span className="text-base text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4">
                        {post.title}
                      </span>
                      <span className="text-sm text-neutral-400 shrink-0 tabular-nums">
                        {post.readingTime}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
