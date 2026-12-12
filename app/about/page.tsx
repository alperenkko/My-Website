import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `A teenage engineer in ${site.location}. Embedded systems, the web, and a growing pile of half-finished projects.`,
};

const facts = [
  { label: "Based", value: site.location },
  { label: "School", value: "High school, final years" },
  { label: "Focus", value: "Embedded systems and the web" },
  { label: "Learning", value: "Rust, KiCad, patience" },
];

const timeline = [
  {
    year: "2022",
    text: "First line of code: a Python script that renamed my music files badly.",
  },
  {
    year: "2023",
    text: "First Arduino board and first soldering burn. Both still work.",
  },
  {
    year: "2024",
    text: "Built a website for a local shop and joined the robotics team.",
  },
  {
    year: "2025",
    text: "Started writing things down instead of losing them in my notes app.",
  },
  {
    year: "2026",
    text: "Skywatch, Line 34, and this site. Still figuring out the rest.",
  },
];

const colophon = [
  { label: "Framework", value: "Next.js App Router" },
  { label: "Styling", value: "Tailwind CSS" },
  { label: "Motion", value: "Framer Motion" },
  { label: "Type", value: "Instrument Serif, Inter, JetBrains Mono" },
  { label: "Analytics", value: "None" },
];

export default function AboutPage() {
  return (
    <>
      <div className="wrap pt-14 pb-20 md:pt-20 md:pb-28">
        <header className="max-w-3xl">
          <p className="label">About</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight md:text-7xl">
            The person behind
            <br />
            <span className="italic text-clay">the notes.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            I&apos;m {site.name}, a teenage engineer in {site.location}. I build
            small tools, take them apart when they misbehave, and try to leave a
            clear note behind for the next time.
          </p>
        </header>

        <section className="mt-14 grid gap-10 border-t border-border pt-10 md:mt-20 md:grid-cols-12 md:gap-8 md:pt-12">
          <div className="md:col-span-7">
            <p className="font-serif text-2xl leading-snug tracking-tight md:text-[30px]">
              I care about the part of a project where it finally does
              something, and the part after that where you find out why it
              doesn&apos;t.
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-7 text-muted-foreground">
              <p>
                Most of what I know came from breaking things in my room:
                sensors that returned the wrong number, a robot that drove in a
                slow circle, a website that worked on my laptop and nowhere else.
                Each one left a note in this site or in a notebook.
              </p>
              <p>
                I&apos;m interested in embedded systems and the web, especially
                where they meet. A dashboard is only useful if the board under
                it is honest. I like projects that have to work outside, in the
                cold, for more than a weekend.
              </p>
              <p>
                Away from the desk I read, take long walks with headphones on,
                and play chess badly but enthusiastically.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="label">At a glance</p>
            <dl className="mt-4 border-t border-border">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 border-b border-border py-3 text-sm"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="text-right">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="label mt-8">Find me</p>
            <SocialLinks className="mt-3" />
            <a
              href={`mailto:${site.email}`}
              className="prose-link mt-4 inline-block text-sm"
            >
              {site.email}
            </a>
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-10 md:mt-24 md:pt-12">
          <SectionHeading index="Timeline" title="How I got here" />
          <ol className="mt-8 border-b border-border">
            {timeline.map((entry) => (
              <li
                key={entry.year}
                className="grid grid-cols-12 gap-4 border-t border-border py-4 first:border-t-0"
              >
                <span className="col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-clay sm:col-span-2">
                  {entry.year}
                </span>
                <span className="col-span-9 text-[15px] leading-7 text-muted-foreground sm:col-span-10">
                  {entry.text}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 border-t border-border pt-10 md:mt-24 md:pt-12">
          <SectionHeading index="Colophon" title="How this site is made" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="max-w-xl text-[15px] leading-7 text-muted-foreground">
                Next.js with the App Router, TypeScript, and Tailwind. The
                scroll animation on the home page uses Framer Motion. Posts are
                plain TypeScript objects in a single file, because setting up a
                CMS felt like more work than writing the posts.
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">
                There are no trackers, no cookies, and no newsletter pop-up. If
                something here is wrong, the email address at the bottom is the
                fastest way to tell me.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <dl className="border-t border-border">
                {colophon.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-border py-3 text-sm"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>

      <ContactSection />
    </>
  );
}
