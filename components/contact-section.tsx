import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border bg-sand">
      <div className="wrap py-20 md:py-28">
        <p className="label">Contact</p>
        <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h2 className="font-serif text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
            Have a question?
            <br />
            <span className="italic text-clay">Say hello.</span>
          </h2>

          <div className="md:max-w-sm">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-lg font-medium transition-colors hover:border-clay hover:text-clay md:text-xl"
            >
              {site.email}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              I read everything. I usually reply within a day, unless it is exam
              week.
            </p>
            <SocialLinks className="mt-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
