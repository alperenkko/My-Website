/**
 * Your personal details live here. Edit this file first.
 * The header, hero, about copy, contact links, metadata, and footer use these values.
 */
export const site = {
  name: "Alper",
  title: "Alper — teenage engineer",
  description:
    "Notes from a teenage engineer. Small tools, embedded systems, and the things that break along the way.",
  // Replace this with your real URL after deploying.
  url: "https://alper.dev",
  email: "hello@alper.dev",
  location: "Istanbul, Türkiye",
  coordinates: "41.0082° N, 28.9784° E",
  availability: "Open to small projects",
  nav: [
    { label: "Writing", href: "/writing" },
    { label: "Projects", href: "/projects" },
    { label: "Now", href: "/#now" },
    { label: "About", href: "/about" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/alper" },
    { label: "X", href: "https://x.com/alper" },
    { label: "LinkedIn", href: "https://linkedin.com/in/alper" },
  ],
  now: [
    {
      label: "Building",
      value: "Skywatch v2 — a wind sensor, a small camera, and fewer loose wires",
    },
    {
      label: "Learning",
      value: "Rust ownership, slowly, and how to route a PCB without losing my mind",
    },
    {
      label: "Reading",
      value: "The Design of Everyday Things by Don Norman",
    },
    {
      label: "Listening",
      value: "Khruangbin, mostly while soldering",
    },
  ],
  toolbox: [
    { label: "Languages", value: "TypeScript / Python / C++" },
    { label: "Web", value: "Next.js / React / Tailwind" },
    { label: "Hardware", value: "ESP32 / KiCad / a tired soldering iron" },
    { label: "Every day", value: "VS Code / Git / a grid notebook" },
  ],
};
