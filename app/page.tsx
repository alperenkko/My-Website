import { Hero } from "@/components/hero";
import { FeaturedScroll } from "@/components/featured-scroll";
import { SectionHeading } from "@/components/section-heading";
import { PostList } from "@/components/post-list";
import { ProjectsGrid } from "@/components/projects-grid";
import { ArrowLink } from "@/components/arrow-link";
import { NowSection } from "@/components/now-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { posts } from "@/lib/posts";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedScroll />

      <section
        id="writing"
        className="wrap scroll-mt-24 py-16 md:py-24"
      >
        <SectionHeading
          index="02 / Writing"
          title="Recent notes"
          action={<ArrowLink href="/writing">All posts</ArrowLink>}
        />
        <div className="mt-8">
          <PostList posts={posts.slice(0, 3)} />
        </div>
      </section>

      <section
        id="projects"
        className="wrap scroll-mt-24 border-t border-border py-16 md:py-24"
      >
        <SectionHeading
          index="03 / Projects"
          title="Things I've built"
          action={
            <ArrowLink href="https://github.com/alper">
              More on GitHub
            </ArrowLink>
          }
        />
        <ProjectsGrid className="mt-10" />
      </section>

      <NowSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
