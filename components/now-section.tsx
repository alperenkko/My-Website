import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export function NowSection() {
  return (
    <section
      id="now"
      className="wrap scroll-mt-24 border-t border-border py-16 md:py-24"
    >
      <SectionHeading
        index="04 / Now"
        title="What I'm up to"
        action={
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Updated 12 Dec 2026
          </p>
        }
      />

      <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <dl className="border-y border-border">
            {site.now.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 border-t border-border py-4 first:border-t-0 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:col-span-3 sm:pt-1">
                  {item.label}
                </dt>
                <dd className="text-[15px] leading-7 sm:col-span-9">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <p className="label">Toolbox</p>
          <dl className="mt-4 space-y-4">
            {site.toolbox.map((group) => (
              <div key={group.label}>
                <dt className="text-sm font-medium">{group.label}</dt>
                <dd className="mt-0.5 text-sm leading-6 text-muted-foreground">
                  {group.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
