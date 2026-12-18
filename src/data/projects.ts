/**
 * Single source of truth for the Selected Work section and the /work index.
 *
 * Facts come from the project repos. Nothing here is embellished. If a claim
 * is not in the repo, it does not belong in this file.
 */

export type Status = "wip" | "scaffold";
export type Tier = "featured" | "shipped" | "index";
export type Category = "web" | "mobile" | "tools" | "content" | "other";

/** Visible wording for a status, shared by the home page and /work. */
export const statusLabel: Record<Status, string> = {
  wip: "Work in progress",
  scaffold: "Scaffold",
};

export interface ProjectShot {
  /**
   * Frame name from scripts/shots.mjs. Files are <slug>-<frame>-<theme>-<size>.webp.
   * Whether a site has one theme or two is read from shots.json, not declared here.
   */
  frame: string;
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  tier: Tier;
  /**
   * Maturity, separate from `tier` (which is prominence). Omit when the
   * project is finished and running. Only set what the repo states.
   */
  status?: Status;
  category: Category;
  /** One line, index level. */
  pitch: string;
  /** Two or three sentences. Featured tier only. */
  summary?: string;
  /** The single strongest talking point, as one sentence. */
  proof?: string;
  stack: string[];
  links: {
    live?: string;
    /**
     * ONLY set this when the repo is genuinely public. Most of these repos are
     * private, and a Source link to a private repo is a 404 for every visitor.
     * Verify with `gh repo list dstN --json name,visibility` before adding one.
     */
    source?: string;
    npm?: string;
  };
  shot?: ProjectShot;
  /** Explains an absent link where the reason is worth stating. */
  note?: "client work" | "work in progress";
}

export const projects: Project[] = [
  // ─── Featured ────────────────────────────────────────────────────────────
  {
    slug: "gourmerge",
    name: "GourMerge",
    tier: "featured",
    category: "web",
    pitch: "Git for recipes: branches, commits, forks and diffable merge requests, applied to cooking.",
    summary:
      "Recipes are treated as repositories. You branch a dish, commit changes as full snapshots, fork someone else's version, and open a diffable GourMerge Request to propose your edits back. 69 API endpoints across 30 tables, with passkey auth and four languages.",
    proof:
      "Full GDPR self-service built on a GitHub-style ghost tombstone account, so hard-deleting a user never breaks referential integrity.",
    stack: ["Nuxt 4.7", "Vue 3.5", "Drizzle ORM", "MySQL 8.4", "TipTap 3", "Playwright"],
    links: { live: "https://gourmerge.de" },
    shot: {
      frame: "recipe",
      alt: "GourMerge recipe page showing a recipe with its branch and commit history controls",
    },
  },
  {
    slug: "bewerby",
    name: "bewerby",
    tier: "featured",
    category: "web",
    pitch: "Privacy-first job application tracker that keeps your applications on your own device.",
    summary:
      "A Kanban board, analytics and backups for job hunting, all running in the browser. Applications live in IndexedDB, PDF attachments in OPFS. A posting fills the form from a PDF, from pasted text or from a link, and the board exports a proof of applications for the German employment agency as a print-ready PDF or a CSV. Sync between devices is optional and end-to-end encrypted.",
    proof:
      "Audited against WCAG 2.2 AAA, the strictest level, via automated axe-core scans across every route, theme and viewport.",
    stack: ["SvelteKit 3", "Svelte 5 Runes", "Dexie 4", "IndexedDB + OPFS", "axe-core", "PWA"],
    links: { live: "https://bewerby.de" },
    shot: {
      frame: "board",
      alt: "bewerby application board with its Kanban columns",
    },
  },
  {
    slug: "eurodraft",
    name: "EuroDraft",
    tier: "featured",
    category: "web",
    pitch: "Draft an all-time XI from sixty years of tournament squads, then simulate the tournament.",
    summary:
      "Players roulette their way to a dream team from historical national squads spanning 1960 to 2024, then play out groups, knockouts and a final. Ten languages, shareable results and a leaderboard behind rate-limited server routes.",
    proof:
      "Runs on a self-built data pipeline that assembles a roughly 4,600-player database from Wikipedia and an external football data source.",
    stack: ["Nuxt 4", "Pinia", "Nuxt UI v4", "MySQL", "i18n · 10 locales", "Playwright"],
    links: { live: "https://ed.rntm.de", source: "https://github.com/dstN/EuroDraft" },
    shot: {
      frame: "home",
      alt: "EuroDraft landing page showing the dream team draft concept",
    },
  },
  {
    slug: "lawnetz",
    name: "LawNetz",
    tier: "featured",
    category: "content",
    pitch:
      "A responsive replacement for gesetze-im-internet.de: the same 6,130 federal statutes and 135 English translations, readable on a phone, searchable, no tracking.",
    summary:
      "The official gesetze-im-internet.de still serves its pages without a phone layout. LawNetz mirrors its complete stock into MySQL, 6,130 statutes and regulations plus the 135 English translations from the Federal Ministry of Justice, and renders it server-side with a responsive layout, in-browser full-text search, both themes and Gmail-style keyboard shortcuts. A delta sync checks each law with a conditional HEAD request and downloads only what changed.",
    proof:
      "Held to WCAG 2.2 AAA in CI: axe-core scans every route in both themes with the 7:1 enhanced-contrast rule switched on.",
    stack: ["Astro 7 SSR", "Drizzle ORM", "MySQL", "Pagefind", "axe-core", "Passenger"],
    links: { live: "https://lawnetz.de", source: "https://github.com/dstN/lawnetz.de" },
    shot: {
      frame: "law",
      alt: "LawNetz statute page for the German Civil Code with its section search and table of contents",
    },
  },

  // ─── Shipped ─────────────────────────────────────────────────────────────
  {
    slug: "footyguess",
    name: "footyguess",
    tier: "shipped",
    category: "web",
    pitch: "Guess the footballer from progressively revealed career stats, transfers and nationality.",
    proof: "An autonomous batch scraper with differential updates keeps the SQLite database filled with real career data.",
    stack: ["Nuxt 4", "better-sqlite3", "Valibot"],
    links: { live: "https://footyguess.yinside.de" },
    shot: {
      frame: "game",
      alt: "footyguess game view with a player card and revealed clues",
    },
  },
  {
    slug: "vsgraph",
    name: "VSGraph",
    tier: "shipped",
    category: "content",
    pitch: "Interactive dashboard for German domestic intelligence statistics on politically motivated crime.",
    proof: "Turns a dense government PDF report into a public dashboard you can search and compare across years.",
    stack: ["Next.js 16", "React 19", "Recharts 3", "SSG"],
    links: { live: "https://vsgraph.de" },
    shot: {
      frame: "dashboard",
      alt: "VSGraph dashboard charting politically motivated crime statistics over time",
    },
  },
  {
    slug: "twittrarchivr",
    name: "Twittr Archivr",
    tier: "shipped",
    category: "web",
    pitch: "Search and explore a downloaded Twitter/X export locally, with nothing uploaded.",
    proof:
      "The whole archive is unzipped, parsed and searched in the browser, so personal data never reaches a server.",
    stack: ["Vue 3", "Vite 8", "zip.js", "Tailwind CSS 4", "vue-i18n"],
    links: { live: "https://twittrarchivr.vercel.app" },
    shot: {
      frame: "home",
      alt: "Twittr Archivr interface for browsing an imported Twitter archive",
    },
  },
  {
    slug: "threadsdelete",
    name: "Threads Deleter",
    tier: "shipped",
    category: "tools",
    pitch: "CLI and web tool that bulk-deletes Threads posts through Meta's official API.",
    proof:
      "One hexagonal business core serves both the CLI and the web dashboard, with exponential backoff, a hard daily delete ceiling and token masking in logs.",
    stack: ["Node.js", "Express 5", "Commander", "Docker", "Jest"],
    links: { live: "https://threadsdelete.vercel.app", source: "https://github.com/dstN/threadsDeleter" },
    shot: {
      frame: "home",
      alt: "Threads Deleter web dashboard",
    },
  },
  {
    slug: "remcss",
    name: "remCSS",
    tier: "shipped",
    category: "tools",
    pitch: "Pure-CSS framework rooted in the golden ratio, with zero JavaScript runtime.",
    proof:
      "A unit test forbids every px value in the source, so no px value can slip into the golden-ratio rem scale.",
    stack: ["CSS Layers", "oklch()", "Container Queries", "@scope"],
    links: { live: "https://remcss.vercel.app", npm: "https://www.npmjs.com/package/@dstn/remcss" },
    shot: {
      frame: "docs",
      alt: "remCSS documentation site showing the framework's type scale",
    },
  },
  {
    slug: "tower67",
    name: "tower67",
    tier: "shipped",
    status: "wip",
    category: "web",
    pitch:
      "Retro 2D tower-control game played by mouse, keyboard or voice across five schematic airfields, with flight plans, pushback and emergencies. Every input becomes a radio call and goes through the same parser. The free browser demo covers the first airfield; the full game is planned for Steam.",
    proof:
      "Speech recognition (Vosk) and the pilots' voices (Piper) run in the browser on WASM models served from the site itself; an end-to-end test fails if a single request leaves the origin.",
    stack: ["Vanilla TypeScript", "Canvas 2D", "Web Audio", "Vosk + Piper (WASM)", "Playwright + axe"],
    links: { live: "https://tower67.rntm.de" },
    shot: {
      frame: "game",
      alt: "tower67 game view: a pixel-art airfield with runway 27, taxiways and two dot-matrix printers logging the radio traffic",
    },
  },

  // ─── Index ───────────────────────────────────────────────────────────────
  {
    slug: "fli",
    name: "fli",
    tier: "index",
    category: "tools",
    pitch: "npm CLI that downloads Google Webfonts locally and injects optimised @font-face CSS.",
    proof:
      "Detects the framework, picks the target directory, writes atomically and rolls back on failure. This site uses it as a real dependency.",
    stack: ["TypeScript", "tsup", "@clack/prompts", "fonteditor-core"],
    links: { npm: "https://www.npmjs.com/package/@dstn/fli" },
  },
  {
    slug: "axie",
    name: "Axie",
    tier: "index",
    category: "tools",
    pitch: "Self-hosted accessibility audit microservice running Playwright and axe-core scans.",
    proof: "Generated reports work fully offline: base64 fonts, inline SVGs, zero CDN dependencies.",
    stack: ["Fastify 5", "Drizzle ORM", "MariaDB 11", "Playwright", "Docker"],
    links: {},
  },
  {
    slug: "nedflichs",
    name: "Ned Flichs",
    tier: "index",
    status: "wip",
    category: "web",
    pitch: "Streaming picks matched to your mood, the time you have and the access features you need.",
    proof:
      "Accessibility is one of the filters: titles can be narrowed to SDH subtitles, audio description or a low-sensory cut.",
    stack: ["Astro 7", "Svelte 5", "Hono", "Drizzle", "MySQL", "Better Auth"],
    links: {},
  },
  {
    slug: "scanland",
    name: "scaNLand",
    tier: "index",
    status: "wip",
    category: "mobile",
    pitch: "Offline camera-OCR scanner that identifies producers from EU food approval numbers.",
    proof: "The full lookup database of roughly 16,000 entries ships inside the app, so scanning works offline.",
    stack: ["Ionic 8", "Vue 3", "Capacitor 8", "Fastify 5", "SQLite", "Turborepo"],
    links: {},
  },
  {
    slug: "worldcoup",
    name: "Weltcoup",
    tier: "index",
    status: "wip",
    category: "mobile",
    pitch: "Satirical Flutter collectible-album game with gacha mechanics and local peer-to-peer trading.",
    proof: "Offline-first SQLite with server sync, plus real P2P trading over Bluetooth and WiFi Direct.",
    stack: ["Flutter", "Riverpod", "drift", "Express 5", "MySQL"],
    links: {},
  },
  {
    slug: "spotifyscandals",
    name: "spotifyscandals",
    tier: "index",
    status: "wip",
    category: "web",
    pitch: "Scans Spotify playlists and surfaces documented controversies about the artists, with verified sources.",
    proof: "Gemini handles both live web research and cost-efficient batch processing across many artists at once.",
    stack: ["Svelte 5", "FastAPI", "SQLAlchemy 2.0", "Google Gemini"],
    links: {},
  },
  {
    slug: "mainstreet40",
    name: "mainstreet40",
    tier: "index",
    category: "content",
    pitch: "Monorepo for a rock cover band: Astro frontend, Directus headless CMS, fully editor-maintainable.",
    proof: "An axe-core audit is part of the default test suite, and Lighthouse CI runs as its own script.",
    stack: ["Astro 7", "Directus 12", "Tailwind CSS 4", "MySQL 8", "Docker Compose"],
    links: {},
    note: "client work",
  },
  {
    slug: "wc26-dashboard",
    name: "WC26 Data Engine",
    tier: "index",
    category: "content",
    pitch:
      "Parses FIFA World Cup 2026 PDF reports into an analytics dashboard: 96 matches and 1,248 players, through the Round of 16.",
    proof:
      "End-to-end typed contract: openapi-typescript generates the frontend types straight from the FastAPI OpenAPI schema.",
    stack: ["SvelteKit", "FastAPI", "SQLAlchemy 2.0", "MySQL 8", "Docker Compose"],
    links: { source: "https://github.com/dstN/wc26-dashboard" },
  },
  {
    slug: "portfolio",
    name: "dstn.github.io",
    tier: "index",
    category: "content",
    pitch: "This site. Static Astro, zero JS by default, hand-written CSS on oklch tokens.",
    proof: "Self-hosts its fonts through my own npm package, @dstn/fli.",
    stack: ["Astro 7", "TypeScript", "Vanilla CSS", "LightningCSS"],
    links: { source: "https://github.com/dstN/dstN.github.io" },
  },
  {
    slug: "detectivegame",
    name: "detectivegame",
    tier: "index",
    status: "scaffold",
    category: "other",
    pitch: "Neo-noir detective RPG in Godot with a graphic-novel look. So far a project scaffold with one case file.",
    stack: ["Godot 4", "GDScript"],
    links: {},
  },
  {
    slug: "videomaker",
    name: "Video Factory",
    tier: "index",
    category: "other",
    pitch: "Dockerised pipeline that writes short horror stories and turns them into narrated vertical videos.",
    proof:
      "Cloud LLMs write and translate; speech synthesis, WhisperX subtitles and NVENC rendering run locally on one GPU with 8 GB of VRAM.",
    stack: ["Python 3.12", "FastAPI", "Claude", "Gemini", "WhisperX", "ffmpeg", "Docker"],
    links: {},
  },
  {
    slug: "schlafcast",
    name: "schlafcast",
    tier: "index",
    category: "content",
    pitch:
      "Website and publishing pipeline for my German bedtime-story podcast: public-domain children's classics, read aloud chapter by chapter.",
    proof:
      "There is no backend: an MP3 and its transcript go up by SFTP, and a scheduled GitHub Actions run tags the file, adds it to the feed and publishes it on its release date.",
    stack: ["Astro 7", "TypeScript", "Vitest", "Playwright + axe", "Lighthouse CI"],
    links: { live: "https://schlafcast.de" },
  },
  {
    slug: "tresen",
    name: "Tresen",
    tier: "index",
    status: "wip",
    category: "web",
    pitch:
      "WordPress plugin for small restaurants: guests put an order together on the website and place it by phone with a three-digit code, then pay on site.",
    proof:
      "The public demo is an invented snack bar where ordering really works. Its staff login is open to everyone, locked out of wp-admin in code and reset every hour.",
    stack: ["WordPress 7", "PHP 8.3", "Vite 8", "Playwright + axe"],
    links: { live: "https://tresen.rntm.de" },
  },
  {
    slug: "kontakt-relay",
    name: "kontakt-relay",
    tier: "index",
    category: "tools",
    pitch:
      "Shared mail relay behind the contact forms of my sites, this one included: one PHP endpoint takes JSON, checks the origin against an allowlist and sends by SMTP. It stores nothing.",
    proof:
      "Rate limiting works on two levels without a database: per visitor, with IPv6 counted per /64, and per site.",
    stack: ["PHP 8", "PHPMailer 7"],
    links: {},
  },
  {
    slug: "status",
    name: "status",
    tier: "index",
    category: "tools",
    pitch:
      "Status page for my sites, hosted on GitHub Pages so it survives an outage of the server it watches. A scheduled GitHub Actions run checks every domain and its certificate expiry.",
    proof:
      "The page is public, its data is not: the workflow encrypts the history with AES-256-GCM and the browser decrypts it after a password prompt.",
    stack: ["Node.js", "GitHub Actions", "Web Crypto"],
    links: { source: "https://github.com/dstN/status" },
  },
];

// Deliberately not listed: the unsolicited client drafts (ulas-arztpraxis,
// chinarestaurant-ho, bleisteiner) and kz-gedenkstaette are not published
// client work, and the concept-only repos have no code to show.
export const featured = projects.filter((p) => p.tier === "featured");
export const shipped = projects.filter((p) => p.tier === "shipped");

/** Order and labels for the /work index. */
export const categories: { id: Category; label: string }[] = [
  { id: "web", label: "Web apps" },
  { id: "mobile", label: "Mobile" },
  { id: "tools", label: "Tools & CLIs" },
  { id: "content", label: "Content, CMS & dashboards" },
  { id: "other", label: "Games & pipelines" },
];

export function byCategory(id: Category): Project[] {
  return projects.filter((p) => p.category === id);
}
