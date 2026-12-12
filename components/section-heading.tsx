import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  title,
  action,
  className,
}: {
  index: string;
  title: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-4 border-b border-foreground/70 pb-4",
        className,
      )}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">
          {index}
        </span>
        <h2 className="font-serif text-4xl leading-none tracking-tight md:text-5xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
