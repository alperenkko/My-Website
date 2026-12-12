import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5"
          aria-label={`${site.name} engineer, home`}
        >
          <span className="font-serif text-[26px] leading-none tracking-tight">
            {site.name}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-clay sm:inline">
            engineer
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-4 sm:gap-6 md:gap-7"
        >
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="hidden items-center gap-1 text-[13px] text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-clay hover:decoration-clay md:inline-flex"
          >
            Say hi
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </header>
  );
}
