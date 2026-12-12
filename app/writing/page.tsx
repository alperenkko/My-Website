import type { Metadata } from "next";
import { ArrowLink } from "@/components/arrow-link";
import { PostList } from "@/components/post-list";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on hardware, software, and the parts in between. Written when something breaks.",
};

export default function WritingPage() {
  return (
    <div className="wrap pt-14 pb-20 md:pt-20 md:pb-28">
      <header className="max-w-2xl">
        <p className="label">Writing</p>
        <h1 className="mt-4 font-serif text-5xl leading-none tracking-tight md:text-7xl">
          Notes, mostly.
        </h1>
        <p className="mt-5 text-[17px] leading-8 text-muted-foreground">
          {posts.length} posts about things I built, broke, or had to explain
          twice. No schedule and no newsletter. When something goes wrong, I
          write it down.
        </p>
        <ArrowLink href="/rss.xml" className="mt-6">
          RSS feed
        </ArrowLink>
      </header>

      <div className="mt-12">
        <PostList posts={posts} headingLevel={2} />
      </div>
    </div>
  );
}
