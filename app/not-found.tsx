import type { Metadata } from "next";
import { ArrowLink } from "@/components/arrow-link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label">404 / Page not found</p>
      <h1 className="mt-4 max-w-2xl font-serif text-5xl leading-[1.02] tracking-tight md:text-7xl">
        This page took a <span className="italic text-clay">detour.</span>
      </h1>
      <p className="mt-5 max-w-md text-[15px] leading-7 text-muted-foreground">
        The link is broken, the page moved, or I deleted something while
        reorganising at midnight. Happens to the best of us, and to my bus app.
      </p>
      <div className="mt-8">
        <ArrowLink href="/">Back to the home page</ArrowLink>
      </div>
    </div>
  );
}
