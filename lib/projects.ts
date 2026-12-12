export type Project = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  status: "Live" | "Ongoing" | "Archived";
  href: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    title: "Skywatch",
    year: "2026",
    description:
      "A solar-powered weather station on my windowsill. ESP32, a very stubborn temperature sensor, and a Grafana dashboard I check more than I should.",
    stack: ["ESP32", "C++", "InfluxDB", "Grafana"],
    status: "Live",
    href: "/writing/the-bug-that-wasnt",
    linkLabel: "Build log",
  },
  {
    title: "Line 34",
    year: "2026",
    description:
      "Real-time arrivals for the one bus that matters. Built for my route, now used by about forty neighbours with strong opinions about punctuality.",
    stack: ["Next.js", "GTFS-Realtime", "SQLite"],
    status: "Live",
    href: "https://github.com/alper/line-34",
    linkLabel: "Code",
  },
  {
    title: "Macropad",
    year: "2025",
    description:
      "A hand-wired 12-key macropad. The first case was cardboard, the second is acrylic, and the space bar is still slightly too loud.",
    stack: ["QMK", "KiCad", "Soldering"],
    status: "Ongoing",
    href: "https://github.com/alper/macropad",
    linkLabel: "Code",
  },
  {
    title: "Scout",
    year: "2025",
    description:
      "An offline-first scouting app for robotics competitions. Works in school gyms with no Wi-Fi, which is apparently the only kind of gym there is.",
    stack: ["React", "IndexedDB", "PWA"],
    status: "Archived",
    href: "https://github.com/alper/scout",
    linkLabel: "Code",
  },
];
