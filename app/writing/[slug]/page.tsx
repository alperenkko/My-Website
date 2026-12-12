import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PostBody } from "@/components/post-body";
import {
  formatPostDate,
  getPost,
  getReadingTime,
  posts,
} from "@/lib/posts";
import { site } from "@/lib/site";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/writing/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${site.url}/writing/${post.slug}`,
      publishedTime: `${post.date}T00:00:00.000Z`,
      authors: [site.name],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const postIndex = posts.findIndex((item) => item.slug === post.slug);
  const nextPost =
    postIndex >= 0 && postIndex < posts.length - 1
      ? posts[postIndex + 1]
      : undefined;

  return (
    <article className="pb-4">
      <header className="mx-auto w-full max-w-3xl px-5 pt-12 sm:px-6 md:px-8 md:pt-20">
        <Link
          href="/writing"
          className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-clay"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          All writing
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span className="text-border" aria-hidden>
            /
          </span>
          <span>{getReadingTime(post)} min read</span>
          <span className="text-border" aria-hidden>
            /
          </span>
          <span>{post.tags.map((tag) => `#${tag}`).join("  ")}</span>
        </div>

        <h1 className="mt-4 font-serif text-[2.65rem] leading-[1.02] tracking-tight sm:text-5xl md:text-[4.25rem]">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {post.description}
        </p>
        <div className="mt-10 border-t border-foreground/20" />
      </header>

      <div className="mx-auto w-full max-w-3xl px-5 sm:px-6 md:px-8">
        <PostBody blocks={post.blocks} />
      </div>

      <footer className="mx-auto mt-16 w-full max-w-3xl px-5 sm:px-6 md:px-8">
        <div className="flex flex-col gap-8 border-t border-border py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label">Thanks for reading</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              Found a mistake, or want to argue about sensors?{" "}
              <a
                href={`mailto:${site.email}`}
                className="prose-link text-foreground"
              >
                Send me a note
              </a>
              .
            </p>
          </div>

          {nextPost ? (
            <Link
              href={`/writing/${nextPost.slug}`}
              className="group sm:text-right"
            >
              <span className="label">Previous note</span>
              <span className="mt-1 flex items-start gap-1.5 font-serif text-xl leading-snug tracking-tight transition-colors group-hover:text-clay sm:justify-end">
                {nextPost.title}
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0" />
              </span>
            </Link>
          ) : (
            <Link
              href="/writing"
              className="group inline-flex items-center gap-1.5 text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:text-clay hover:decoration-clay"
            >
              Back to all notes
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}
