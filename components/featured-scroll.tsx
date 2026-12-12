import Image from "next/image";
import { ArrowLink } from "@/components/arrow-link";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function FeaturedScroll() {
  return (
    <section
      id="featured"
      className="overflow-x-clip border-y border-border bg-sand"
    >
      <ContainerScroll
        titleComponent={
          <div className="mx-auto max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-clay">
              01 / Featured project
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              The weather station that{" "}
              <span className="italic">argues</span> with me.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground md:text-[15px]">
              A solar-powered board on my windowsill, a sensor that lies when it
              is cold, and a dashboard I check before I check the weather app.
            </p>
            <ArrowLink href="/writing/the-bug-that-wasnt" className="mt-5">
              Read the build log
            </ArrowLink>
          </div>
        }
      >
        <div className="relative h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80"
            alt="A close-up of a circuit board with sensors and wiring"
            fill
            sizes="(min-width: 1024px) 960px, 100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-5">
            <span className="bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
              Prototype no. 2 / March 2026
            </span>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
