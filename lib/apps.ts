export type AppStatus = "released" | "coming-soon" | "in-development";

export type DesktopApp = {
  slug: string;
  name: string;
  tagline: string;
  blurb: string;
  longBlurb: string;
  icon: string;
  cover: string;
  shots: { src: string; caption: string }[];
  status: AppStatus;
  platform: string;
  category: string;
  accent: string; // hex used for per-app glow accents
  requirements: string;
  price?: string;
  appStore?: string; // App Store listing URL, set once the app is released
};

export const apps: DesktopApp[] = [
  {
    slug: "emdash",
    name: "Emdash",
    tagline: "Markdown that keeps your formatting",
    blurb:
      "A fast, native Mac Markdown editor for the pile of .md files your agents keep generating. Renders like GitHub, and only rewrites the lines you touched.",
    longBlurb:
      "Emdash opens Markdown the way GitHub would show it — tables, task lists, footnotes, front matter, syntax-highlighted code and local images — and lets you edit the formatted page directly, or the raw source, or both side by side with a live preview. What makes it unusual is what it does to your file: only the blocks you actually touched are rewritten, so fixing a typo changes one line on disk and leaves every formatting choice in the rest of the document alone. It also compares two documents side by side, down to the changed word.",
    icon: "/apps/emdash/icon.png",
    cover: "/apps/emdash/keyart.png",
    shots: [
      { src: "/apps/emdash/shot-read.png", caption: "Read a document formatted, as GitHub would show it" },
      { src: "/apps/emdash/shot-split.png", caption: "Split view: edit the source beside a live preview" },
      { src: "/apps/emdash/shot-edit.png", caption: "Edit the formatted document in place" },
      { src: "/apps/emdash/shot-compare.png", caption: "Compare two documents, down to the changed word" },
      { src: "/apps/emdash/shot-tabs.png", caption: "Documents open as tabs in one window" },
      { src: "/apps/emdash/shot-light.png", caption: "Light and dark, following the system" },
    ],
    status: "coming-soon",
    platform: "macOS",
    category: "Productivity · Developer Tools",
    accent: "#3FE0D0",
    requirements: "macOS 26 or later. Apple silicon and Intel.",
    price: "Paid, one-time. No subscription, no ads, no account.",
  },
];

export const appStatusLabel: Record<AppStatus, string> = {
  released: "Out now",
  "coming-soon": "Coming soon",
  "in-development": "In development",
};

export function appHref(a: DesktopApp) {
  return `/apps/${a.slug}`;
}

export function getApp(slug: string) {
  return apps.find((a) => a.slug === slug);
}
