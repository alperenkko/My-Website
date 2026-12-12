import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Live: "bg-emerald-600",
  Ongoing: "bg-amber-500",
  Archived: "bg-muted-foreground/60",
};

export function ProjectsGrid({
  className,
  headingLevel = 3,
}: {
  className?: string;
  headingLevel?: 2 | 3;
}) {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";

  return (
    <div
      className={cn(
        "grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2",
        className,
      )}
    >
      {projects.map((project) => {
        const external = project.href.startsWith("http");
        return (
          <article
            key={project.title}
            className="flex h-full flex-col bg-background p-6 transition-colors duration-200 hover:bg-card md:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {project.year}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    statusStyles[project.status],
                  )}
                  aria-hidden
                />
                {project.status}
              </span>
            </div>

            <HeadingTag className="mt-8 font-serif text-3xl leading-none tracking-tight md:text-4xl">
              {project.title}
            </HeadingTag>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-auto pt-7">
              <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                href={project.href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:text-clay hover:decoration-clay"
              >
                {project.linkLabel}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
