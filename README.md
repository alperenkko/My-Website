# Alper — personal blog

A small personal site for a teenage engineer: writing, projects, a "now" page, socials, and an email address. Warm paper background, editorial type, and one scroll-driven feature built with Framer Motion.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4 (`@tailwindcss/postcss`)
- shadcn/ui structure (`components.json`, `components/ui`, `lib/utils.ts`)
- Framer Motion for the featured scroll animation
- Lucide icons
- Posts stored as typed objects in `lib/posts.ts` (no CMS, no database)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build with `npm run build`, serve with `npm start`.

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd run dev` / `npm.cmd install`, or run the commands from Command Prompt.

## Change your info

Almost everything personal is in **`lib/site.ts`**. Edit that file and the header, hero, about page, contact block, footer, SEO tags, RSS feed, sitemap, and JSON-LD all update together.

```ts
export const site = {
  name: "Alper",                              // your first name / display name
  title: "Alper — teenage engineer",          // browser tab + default SEO title
  description: "Notes from a teenage engineer...", // SEO + RSS description
  url: "https://alper.dev",                   // your live domain, no trailing slash
  email: "hello@alper.dev",
  location: "Istanbul, Türkiye",
  coordinates: "41.0082° N, 28.9784° E",      // shown in the hero + footer
  availability: "Open to small projects",     // the green dot in the hero
  nav: [...],                                 // header links
  socials: [                                  // GitHub, X, LinkedIn, etc.
    { label: "GitHub", href: "https://github.com/yourname" },
  ],
  now: [...],                                 // "Now" list on the homepage
  toolbox: [...],                             // tools list under "Now"
};
```

The email link is generated from `site.email`, and the contact section adds an **Email** link automatically — you do not need to repeat it in `socials`.

Other files:

| What | File |
| --- | --- |
| Projects (title, description, stack, links) | `lib/projects.ts` |
| Blog posts and post bodies | `lib/posts.ts` |
| Bio paragraphs and timeline | `app/about/page.tsx` + `components/about-section.tsx` |
| Design tokens (colors, fonts, radii) | `app/globals.css` |
| Hero / feature image | `components/featured-scroll.tsx` |
| Layout, metadata, JSON-LD | `app/layout.tsx` |

All current names, handles, and emails are **placeholders**. Replace them before deploying, and set `site.url` to your real domain.

## Put it online

The fastest free host for this stack is **Vercel** (made by the Next.js team, free for personal projects):

1. Push the project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and **Import** the repo.
3. Keep the defaults (`next build`) and click **Deploy**. You get `your-project.vercel.app` with HTTPS.
4. Every future `git push` redeploys automatically.

Alternatives: **Cloudflare Pages**, **Netlify**, and **GitHub Pages** (needs a static export). Vercel is the least config for App Router.

## Get a free domain

You cannot get a free `.com`, but you can get a free **subdomain** that looks legitimate:

| Service | What you get | How |
| --- | --- | --- |
| **is-a.dev** | `yourname.is-a.dev` | Open a pull request on [github.com/is-a-dev/register](https://github.com/is-a-dev/register) |
| **js.org** | `project.js.org` | For open-source JS projects, GitHub PR |
| **pages.dev** | `project.pages.dev` | Automatic with Cloudflare Pages |
| **vercel.app** | `project.vercel.app` | Automatic with Vercel |

**is-a.dev** is the best fit for a personal developer blog. It is free, reviewed by humans, and the site must be a real personal/developer site (yours qualifies once deployed).

### Point an is-a.dev domain at Vercel

1. Deploy to Vercel first and copy the project's `.vercel.app` URL.
2. In Vercel → your project → **Settings → Domains**, add `yourname.is-a.dev` and **disable** the `www` redirect.
3. Fork [is-a-dev/register](https://github.com/is-a-dev/register) and add `domains/yourname.json`:

```json
{
  "owner": {
    "username": "your-github-username",
    "email": "you@example.com"
  },
  "record": {
    "CNAME": "cname.vercel-dns.com"
  }
}
```

4. Commit, open a pull request, and wait for review. Once merged, DNS propagates in a few minutes.
5. In Vercel, verify the domain. Set `site.url` in `lib/site.ts` to `https://yourname.is-a.dev` so RSS, sitemap, and SEO links use the real address.

Free domains for email (`you@yourname.is-a.dev`) are separate — **ImprovMX** can forward mail to your Gmail for free. Sending mail usually needs a paid provider.

## Content model

Posts are plain objects, so the site stays fast and there is nothing to maintain:

```ts
{
  slug: "my-post",
  title: "My post",
  description: "One sentence for cards and search results.",
  date: "2026-12-01",
  tags: ["hardware"],
  blocks: [
    { type: "p", text: "A paragraph." },
    { type: "h2", text: "A heading" },
    { type: "quote", text: "A pull quote." },
    { type: "ul", items: ["One", "Two"] },
    { type: "code", lang: "ts", text: "const answer = 42;" },
  ],
}
```

Add the object to `allPosts`, and the post gets a page, an RSS item, a sitemap entry, and a listing automatically.

## shadcn/ui

This project was initialized with:

```bash
npx shadcn@latest init
```

The component path is exactly `components/ui` (see `components.json` → `aliases.ui: "@/components/ui"`). Keep that folder so future components installed with:

```bash
npx shadcn@latest add dialog
```

land where imports expect them. Site-specific components live in `components/`, utility code in `lib/`, and global styles in `app/globals.css` — the shadcn defaults.

To set up the same stack in an empty project instead:

```bash
npx create-next-app@latest my-site --typescript --tailwind --app
cd my-site
npx shadcn@latest init
npm install framer-motion
```

## Images and feeds

The featured project image is a remote Unsplash photo. Add any new remote image host to `next.config.ts` → `images.remotePatterns`, or use local files in `public/`.

RSS lives at `/rss.xml`, sitemap at `/sitemap.xml`, and robots at `/robots.txt`.
