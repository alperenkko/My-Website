import Link from "next/link";
import { Rss, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink bg-ink text-paper">
      <div className="wrap py-14 md:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="font-serif text-3xl tracking-tight">
              {site.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-paper/60">
              Notes on hardware, software, and the things in between. Built and
              maintained by hand.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
              Site
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/writing"
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  Writing
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/rss.xml"
                  className="inline-flex items-center gap-1.5 text-paper/70 transition-colors hover:text-paper"
                >
                  <Rss className="h-3 w-3" />
                  RSS
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
              Elsewhere
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1 text-paper/70 transition-colors hover:text-paper"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
              Contact
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block border-b border-paper/20 pb-0.5 text-sm text-paper/80 transition-colors hover:border-paper hover:text-paper"
            >
              {site.email}
            </a>
            <p className="mt-5 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-paper/60">
              {site.location}
              <br />
              {site.coordinates}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All notes are mine.</p>
          <p>Set in Instrument Serif &amp; Inter. No trackers, no cookies.</p>
        </div>
      </div>
    </footer>
  );
}
