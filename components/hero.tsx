import { site } from "@/lib/site";
import { SocialLinks } from "@/components/social-links";

export function Hero() {
  return (
    <section className="wrap pt-14 pb-12 md:pt-20 md:pb-16">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
              {site.availability}
            </span>
            <span className="text-border" aria-hidden>
              /
            </span>
            <span>{site.location}</span>
          </div>

          <h1 className="mt-6 font-serif text-[clamp(2.6rem,8vw,5.75rem)] leading-[0.96] tracking-[-0.02em]">
            Notes from a
            <br />
            <span className="italic text-clay">teenage engineer.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[17px] leading-8 text-muted-foreground">
            I&apos;m {site.name}. I build small things with code and solder, then
            write down what broke. Right now that means a weather station, a bus
            app, and this notebook.
          </p>

          <SocialLinks className="mt-7" />
        </div>

        <div className="flex flex-col justify-between md:col-span-4 md:border-l md:border-border md:pl-7">
          <div>
            <div className="flex items-baseline justify-between border-b border-border pb-3">
              <p className="label">Currently</p>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Dec 2026
              </span>
            </div>
            <dl className="divide-y divide-border">
              {site.now.slice(0, 3).map((item) => (
                <div key={item.label} className="py-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-6">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-8 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:block">
            {site.coordinates}
          </p>
        </div>
      </div>
    </section>
  );
}
