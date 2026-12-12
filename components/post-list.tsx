import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, getReadingTime, type Post } from "@/lib/posts";

export function PostList({
  posts,
  headingLevel = 3,
}: {
  posts: Post[];
  headingLevel?: 2 | 3;
}) {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";

  return (
    <ol className="border-b border-border">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/writing/${post.slug}`}
            className="group grid grid-cols-12 gap-x-4 border-t border-border py-6 first:border-t-0 sm:py-7"
          >
            <div className="col-span-12 sm:col-span-3 md:col-span-2">
              <time
                dateTime={post.date}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                {formatPostDate(post.date)}
              </time>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {getReadingTime(post)} min read
              </p>
            </div>

            <div className="col-span-12 mt-2 sm:col-span-9 sm:mt-0 md:col-span-9">
              <HeadingTag className="font-serif text-2xl leading-snug tracking-tight transition-colors group-hover:text-clay md:text-[28px]">
                {post.title}
              </HeadingTag>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
                {post.description}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {post.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
            </div>

            <div className="hidden items-start justify-end pt-1.5 md:col-span-1 md:flex">
              <ArrowUpRight className="h-4 w-4 -translate-x-1 translate-y-1 text-clay opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
