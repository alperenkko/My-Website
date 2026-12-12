import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function SocialLinks({ className }: { className?: string }) {
  const links = [
    ...site.socials,
    { label: "Email", href: `mailto:${site.email}` },
  ];

  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2", className)}>
      {links.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            {...(social.href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            className="group inline-flex items-center gap-0.5 border-b border-transparent pb-0.5 text-sm text-foreground transition-colors hover:border-clay hover:text-clay"
          >
            {social.label}
            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
