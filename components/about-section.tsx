import { ArrowLink } from "@/components/arrow-link";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

const facts = [
  { label: "Based", value: site.location },
  { label: "School", value: "High school, final years" },
  { label: "Focus", value: "Embedded systems and the web" },
  { label: "Learning", value: "Rust, KiCad, patience" },
];

export function AboutSection() {
  return (
    <section id="about" className="wrap scroll-mt-24 border-t border-border py-16 md:py-24">
      <SectionHeading index="05 / About" title="A short bio" />

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="font-serif text-2xl leading-snug tracking-tight md:text-[28px]">
            I&apos;m {site.name}, a teenage engineer in {site.location}. I like
            the moment a project finally does something, and the part after that
            where I write down why it didn&apos;t.
          </p>
          <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-7 text-muted-foreground">
            <p>
              I mostly build small tools: a weather station, a bus app, a
              keyboard that is slightly too loud. I&apos;m interested in
              embedded systems, the web, and the space between them.
            </p>
            <p>
              I learn by breaking things, asking people who are better at it than
              me, and reading datasheets at the kitchen table. This site is where
              I keep the notes.
            </p>
          </div>
          <ArrowLink href="/about" className="mt-6">
            The longer version
          </ArrowLink>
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
          <a
            href={`mailto:${site.email}`}
            className="prose-link mt-4 inline-block text-sm"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
