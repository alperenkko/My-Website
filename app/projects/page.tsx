import type { Metadata } from "next";
import { ArrowLink } from "@/components/arrow-link";
import { ProjectsGrid } from "@/components/projects-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Small tools and hardware projects: a weather station, a bus app, a hand-wired keyboard, and more.",
};

export default function ProjectsPage() {
  return (
    <div className="wrap pt-14 pb-20 md:pt-20 md:pb-28">
      <header className="max-w-2xl">
        <p className="label">Projects</p>
        <h1 className="mt-4 font-serif text-5xl leading-none tracking-tight md:text-7xl">
          Small things, made properly.
        </h1>
        <p className="mt-5 text-[17px] leading-8 text-muted-foreground">
          A weather station, a bus app, a keyboard built around a cereal box.
          Most of these started as a problem in my own week. Some of them are
          still running.
        </p>
        <ArrowLink href="https://github.com/alper" className="mt-6">
          Everything public on GitHub
        </ArrowLink>
      </header>

      <ProjectsGrid className="mt-12" headingLevel={2} />

      <p className="mt-6 max-w-xl font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-muted-foreground">
        The rest lives on my desk: half-finished PCBs, a robot that turns left
        very well, and a folder called final-final-v2.
      </p>
    </div>
  );
}
