export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "code"; text: string; lang?: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  blocks: PostBlock[];
};

const allPosts: Post[] = [
  {
    slug: "the-bug-that-wasnt",
    title: "The 3 a.m. bug that wasn't a bug",
    description:
      "My weather station kept reporting 85 °C. The sensor was fine. The code was fine. The problem was a jumper wire I cut in November.",
    date: "2026-11-21",
    tags: ["hardware", "debugging"],
    blocks: [
      {
        type: "p",
        text: "For three nights last week, my weather station told me it was 85 degrees outside. It was February, and the window was frozen. I did what any reasonable person does at 3 a.m.: I blamed the code.",
      },
      { type: "h2", text: "The clue I ignored" },
      {
        type: "p",
        text: "The DS18B20 returns 85.0 °C when it has not finished a conversion yet. That number is a default, not a reading. I knew this. I had read the datasheet. I still spent two hours adding retries and logging to a file that said, very helpfully, 85.0.",
      },
      {
        type: "p",
        text: "The sensor was on a breadboard, connected with a jumper wire I had cut with my teeth in November. One end had a strand of copper hanging out. When the heating clicked on, the wire moved maybe half a millimetre.",
      },
      { type: "h2", text: "What fixed it" },
      {
        type: "p",
        text: "I soldered the connection, added a 4.7 kΩ pull-up resistor where it belonged, and stopped reading the sensor for 750 ms after asking for a conversion. The temperature dropped to 4.2 °C. I sat there feeling stupid and relieved in equal amounts.",
      },
      {
        type: "quote",
        text: "If a sensor gives you a suspiciously round number, check the wire before you check your maths.",
      },
      {
        type: "p",
        text: "The fix took four minutes. The lesson is taking longer. Now I keep a multimeter on my desk and a note above it: is the hardware okay?",
      },
    ],
  },
  {
    slug: "debug-on-paper",
    title: "I still debug on paper",
    description:
      "A grid notebook, a pencil, and fewer tabs open. Notes on thinking before typing.",
    date: "2026-10-02",
    tags: ["process", "notes"],
    blocks: [
      {
        type: "p",
        text: "My desk has a notebook that is mostly drawings of boxes and arrows. When something breaks, I close the laptop and draw the thing.",
      },
      { type: "h2", text: "The boxes" },
      {
        type: "p",
        text: "A bug is usually a missing arrow. The request goes from the phone to the API, the API reads from SQLite, the cron job writes to it at 04:00. Draw all of that and the empty space tells you where to look.",
      },
      {
        type: "p",
        text: "Last month my bus app showed the same arrival time for every route. On paper, the arrows made it obvious: I was caching the response under one key for all stops. Six lines of code. Two days of guessing.",
      },
      { type: "h2", text: "Slower is faster, sometimes" },
      {
        type: "p",
        text: "Typing feels like progress. Drawing feels like stalling. But I can hold a whole system in a notebook page in a way I cannot hold it in my head while six tabs compete for attention.",
      },
      {
        type: "p",
        text: "The notebook is not aesthetic. It is a cheap grid pad from the stationery shop. Half the pages have homework on the back. It works.",
      },
      {
        type: "p",
        text: "When I get stuck now, I set a ten-minute timer and draw. If the page is still empty at the end, I ask someone.",
      },
    ],
  },
  {
    slug: "cereal-box-keyboard",
    title: "A keyboard case made from a cereal box",
    description:
      "I wanted a macropad. I had switches, a microcontroller, and no 3D printer. Cardboard first.",
    date: "2026-08-19",
    tags: ["hardware", "making"],
    blocks: [
      {
        type: "p",
        text: "Every build guide says print the case. I don't have a 3D printer, and the makerspace is an hour away. So I made the first version from the box my cornflakes came in.",
      },
      { type: "h2", text: "Cardboard is a measurement tool" },
      {
        type: "p",
        text: "The first case was too shallow. The switches sat at an angle because the plate was 1 mm thicker than I measured. Cardboard is forgiving: I cut a new one in four minutes and found the real number before wasting filament or money.",
      },
      {
        type: "p",
        text: "I hand-wired the matrix on the kitchen table. Twelve keys, one diode each, a Pro Micro clone, and a firmware file I edited until the keys stopped repeating.",
      },
      { type: "h2", text: "What I'd do differently" },
      {
        type: "ul",
        items: [
          "Measure the switch plate with the switches in it, not the datasheet.",
          "Label the columns before soldering. I labelled them after. Twice.",
          "Leave room for the USB cable. Mine bends against the case.",
        ],
      },
      {
        type: "p",
        text: "The cardboard case lasted six weeks. Version two is a laser-cut acrylic sandwich from the makerspace, and it is not prettier, but it is flatter. The cereal box is still on the shelf, with the first wiring diagram drawn on the inside.",
      },
    ],
  },
  {
    slug: "forty-people-use-my-bus-app",
    title: "Forty people use my bus app",
    description:
      "A small app for one bus line taught me more about shipping than any tutorial.",
    date: "2026-06-30",
    tags: ["web", "shipping"],
    blocks: [
      {
        type: "p",
        text: "Line 34 is the bus I take to school. It arrives at 7:12, unless it doesn't. I built a tiny site that shows the next three arrivals so I could stop standing at the stop in the rain.",
      },
      { type: "h2", text: "The boring parts matter" },
      {
        type: "p",
        text: "The first version was a screen scrape that broke every time the transit site changed a table. The second version used GTFS-Realtime, which is official and also confusing. The third version caches for 30 seconds and says “no data” instead of lying.",
      },
      {
        type: "p",
        text: "Forty people use it now. I know because a neighbour stopped me at the bakery to say the 18:40 bus was missing. That is the whole growth strategy: be useful to people you can run into.",
      },
      { type: "h2", text: "Bugs arrive by text" },
      {
        type: "ul",
        items: [
          "A driver took a detour and the map showed the bus in the sea.",
          "Daylight saving broke the schedule for one morning.",
          "Someone's phone showed an arrival from yesterday, so now I show the timestamp.",
        ],
      },
      {
        type: "p",
        text: "I still don't have analytics. I have messages from people who trust the thing, which is better feedback and worse for sleep.",
      },
      {
        type: "p",
        text: "The app costs nothing to run and takes maybe an hour a month. I keep it because the 7:12 bus is still often late, and now at least I know.",
      },
    ],
  },
];

export const posts = [...allPosts].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function getReadingTime(post: Post) {
  const text = post.blocks
    .map((block) => {
      if (block.type === "ul") return block.items.join(" ");
      return block.text;
    })
    .join(" ");

  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
