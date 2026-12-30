import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  ClipboardPaste,
  Columns2,
  FileText,
  GitCompare,
  ListTree,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { StructuredData } from "@/components/site/structured-data";
import { getApp } from "@/lib/apps";
import { appData } from "@/lib/structured-data";

const app = getApp("emdash")!;

export const metadata: Metadata = {
  title: "Emdash — Markdown that keeps your formatting | Zapi.One",
  description:
    "A native Mac Markdown editor that renders like GitHub and writes your file back exactly as you wrote it. Edit formatted or raw, compare two documents word by word, export to HTML and PDF.",
  alternates: { canonical: "/apps/emdash" },
  openGraph: {
    type: "website",
    url: "/apps/emdash",
    title: "Emdash — Markdown that keeps your formatting",
    description:
      "A native Mac Markdown editor that renders like GitHub and writes your file back exactly as you wrote it.",
    images: [{ url: "/apps/emdash/og.png", width: 1200, height: 630, alt: "Emdash for macOS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emdash — Markdown that keeps your formatting",
    description:
      "A native Mac Markdown editor that renders like GitHub and writes your file back exactly as you wrote it.",
    images: ["/apps/emdash/og.png"],
  },
};

const features = [
  {
    icon: Zap,
    t: "Opens instantly",
    d: "Native AppKit, not a browser in a costume. Double-click a file and it is on screen — no splash screen, no workspace to pick, no project to index first. Built for the file you need to read right now.",
  },
  {
    icon: FileText,
    t: "Renders like GitHub",
    d: "Tables, task lists, footnotes, front matter, syntax-highlighted code and local images — using cmark-gfm, the same parser GitHub uses. What you see is what your README will look like.",
  },
  {
    icon: ShieldCheck,
    t: "It keeps your formatting",
    d: "Emdash records which source lines every block came from, so only the blocks you actually touched get rewritten. Fix a typo and one line changes on disk — the rest of the file keeps whatever style it was written in.",
  },
  {
    icon: Columns2,
    t: "Four ways to work",
    d: "Read it formatted, edit the formatted page in place, edit the raw Markdown, or put both side by side with a live preview and synchronised scrolling. Switch with ⌘1 to ⌘4.",
  },
  {
    icon: GitCompare,
    t: "Compare two documents",
    d: "Put two files side by side, as source or formatted, with changes marked down to the individual word. The comparison follows both documents as you edit them.",
  },
  {
    icon: ClipboardPaste,
    t: "Paste anything",
    d: "Markdown renders as you paste it. Rich text from a web page or a word processor is converted to Markdown on the way in. New from Clipboard builds a whole document out of whatever you copied.",
  },
  {
    icon: ListTree,
    t: "Keeps up with the pile",
    d: "Documents open as tabs in one window, with an outline sidebar to jump around a long one. When an agent rewrites a file you have open, Emdash notices and shows you the new version without being asked.",
  },
];

export default function EmdashPage() {
  return (
    <>
      <StructuredData data={appData("emdash")} />
      <SiteHeader />
      {/* No bg-background here: the body already paints it, and an opaque background on this
          element would cover the -z-10 hero artwork below. */}
      <main className="relative overflow-hidden text-foreground">
        {/* Hero */}
        <section className="relative">
          {/* The mask holds the artwork off until past the headline column, so nothing sits
              behind the text. */}
          <Image
            src={app.cover}
            alt=""
            aria-hidden
            width={1536}
            height={864}
            priority
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-right opacity-70 [mask-image:linear-gradient(to_right,transparent_30%,#000_68%)]"
          />
          {/* Solid behind the text column, then fading out, so the artwork never reduces
              contrast on the headline or the paragraph. */}
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--background))_0%,hsl(var(--background))_50%,transparent_80%)]" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/40 to-transparent" />

          <div className="container py-20 sm:py-28">
            <div className="max-w-2xl rise">
              <div className="flex items-center gap-4">
                <Image
                  src={app.icon}
                  width={72}
                  height={72}
                  alt="Emdash app icon"
                  className="h-16 w-16 rounded-2xl border border-white/10 shadow-2xl"
                />
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#3FE0D0]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#3FE0D0]">
                    Coming soon · {app.platform}
                  </span>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {app.category}
                  </p>
                </div>
              </div>

              <h1 className="mt-7 font-[var(--font-heading)] text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Markdown that <span className="text-gradient">keeps your formatting</span>.
              </h1>

              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {app.longBlurb}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button size="lg" asChild>
                  <a href="mailto:hello@zapi.one?subject=Tell%20me%20when%20Emdash%20ships">
                    Tell me when it ships
                    <ArrowUpRight className="ml-2 size-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#screens">See it in action</Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                {app.requirements} {app.price}
              </p>
            </div>
          </div>
        </section>

        {/* The one that matters */}
        <section className="container pb-4">
          <div className="ring-glow mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1626] via-[#0a0d18] to-[#140a20] p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#3FE0D0]">Why Emdash</p>
            <h2 className="mt-3 max-w-3xl font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">
              Your agents are not going to stop writing Markdown.
            </h2>
            <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
              <p>
                It used to be one README per project, updated grudgingly, about twice a year. Now a
                coding agent hands you <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.85em] text-foreground">PLAN.md</code>,
                then <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.85em] text-foreground">PLAN-V2.md</code>,
                then <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.85em] text-foreground">MIGRATION-NOTES.md</code>,
                then a summary of the migration notes. Your repo has four hundred Markdown files and
                you wrote nine of them.
              </p>
              <p>
                Reading the pile is the bottleneck. Quick Look gives you a wall of hashes and pipes.
                A browser throws the formatting away. Your editor renders a table as ASCII art and a
                task list as square brackets. So you push the branch and read it on GitHub instead —
                a remarkable amount of ceremony for a file sitting on your own disk.
              </p>
              <p>
                Emdash opens it instantly, formatted exactly the way GitHub will show it, and lets
                you fix the one wrong line without reflowing the other three hundred. Which matters,
                because whatever wrote it will be back in twenty minutes with more.
              </p>
              <p className="text-foreground/90">
                And yes, it is called Emdash. We are well aware which writer is fondest of the em
                dash — no judgement here. We just thought its output deserved somewhere decent to be
                read.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="container py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9B5CFF]">What it does</p>
            <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl">
              Built for people who live in Markdown
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div key={f.t} className="card-hover rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#3FE0D0]/20 to-[#9B5CFF]/20">
                    <f.icon className="size-5 text-[#3FE0D0]" />
                  </div>
                  <h3 className="mt-4 font-semibold">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              Also in there: find and replace, printing, export to HTML and PDF, autosave and
              versions, drag images straight into a document, and your choice of light, dark or
              whatever the system is doing. It opens <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.9em] text-foreground">.md</code>,{" "}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.9em] text-foreground">.markdown</code>,{" "}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.9em] text-foreground">.mdown</code>,{" "}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.9em] text-foreground">.mkd</code> and
              friends, and keeps whatever line endings and text encoding the file already had.
            </p>
          </div>
        </section>

        {/* Screenshots */}
        <section id="screens" className="container scroll-mt-20 pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#3FE0D0]">Screens</p>
            <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl">
              Every pixel is the real app
            </h2>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {app.shots.map((s) => (
                <figure key={s.src}>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-[0_24px_70px_-30px_rgba(63,224,208,0.4)]">
                    <Image
                      src={s.src}
                      width={1200}
                      height={800}
                      alt={s.caption}
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-muted-foreground">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="container pb-20">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <h2 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight">
                Your documents stay yours
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Emdash has no account, no sign-in, no analytics and no ads. Your files never leave
                your Mac — there is no server to send them to. It runs in Apple&apos;s App Sandbox and
                treats every document as untrusted input: nothing in a Markdown file can run code,
                and a document can only load pictures from its own folder, with your permission.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <Link href="/apps/emdash/privacy" className="font-semibold text-[#3FE0D0] hover:underline">
                  Privacy policy →
                </Link>
                <Link href="/apps/emdash/support" className="font-semibold text-[#3FE0D0] hover:underline">
                  Support →
                </Link>
              </div>
            </div>

            <dl className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Platform</dt>
                <dd className="mt-1 text-sm">{app.requirements}</dd>
              </div>
              <div className="mt-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Price</dt>
                <dd className="mt-1 text-sm">{app.price}</dd>
              </div>
              <div className="mt-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Age rating</dt>
                <dd className="mt-1 text-sm">4+ — no objectionable content</dd>
              </div>
              <div className="mt-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Published by</dt>
                <dd className="mt-1 text-sm">ZAPI PTY LTD, Brisbane, Australia</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
