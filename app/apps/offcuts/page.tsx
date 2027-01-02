import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { StructuredData } from "@/components/site/structured-data";
import { getApp } from "@/lib/apps";
import { appData } from "@/lib/structured-data";

const app = getApp("offcuts")!;
const title = "Offcuts: see what your dev tools left behind | Zapi.One";
const description =
  "A native Mac app that finds old builds, package caches, simulators, git worktrees and installers, says what happens if each one goes, and clears the ones you choose.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/apps/offcuts" },
  openGraph: {
    type: "website",
    url: "/apps/offcuts",
    title,
    description,
    images: [{ url: "/apps/offcuts/og.png", width: 1200, height: 630, alt: "Offcuts for Mac" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/apps/offcuts/og.png"] },
};

// Each part has the colour its category has in the app.
const parts = [
  {
    title: "Know what happens before it goes",
    text: "Every item says what you are in for. A package cache downloads again. A build comes back, slowly, the next time you build. Anything that may hold your own work is marked “Have a look”, never “Safe to clear”.",
    shot: app.shots[1],
    ground: "bg-[#F0A500]",
    size: [2400, 1600],
  },
  {
    title: "Follow the space down to one folder",
    text: "Pick a slice of the ring and its contents open beside it. Pick one of those and it opens too. Keep going until you recognise what you are looking at.",
    shot: app.shots[2],
    ground: "bg-[#E4502E]",
    size: [2400, 1600],
  },
  {
    title: "Get a warning before you lose git work",
    text: "Old worktrees can be the largest thing on a developer’s disk. Offcuts finds them, and tells you when one has changes you have not committed or a commit that is on no remote.",
    shot: app.shots[3],
    ground: "bg-[#2E9461]",
    size: [2400, 1600],
  },
  {
    title: "Put it back, or empty it for good",
    text: "Nothing is deleted in one step. What you clear goes to the Trash and stays on a list, so you can put any of it back where it came from. Empty it when you are sure, and get the space.",
    shot: app.shots[4],
    ground: "bg-[#2F62F0]",
    size: [2400, 1600],
  },
];

const tools = [
  ["Builds", "Xcode, Swift, Rust, Gradle, Maven, CMake, Next.js and other web builds, node_modules, Python environments"],
  ["Package caches", "uv, pip, npm, pnpm, Yarn, Bun, Homebrew, CocoaPods, Cargo, Go, Gradle, Maven, NuGet, Playwright"],
  ["Simulators and devices", "Simulators with their data, device support files, and the size of simulator runtimes"],
  ["AI tools", "Claude Code and Codex history, Ollama, LM Studio and Hugging Face models, Claude’s virtual machine"],
  ["Everything else", "Git worktrees, disk images, installers, app caches, logs and files over 250 MB"],
];

export default function OffcutsPage() {
  return (
    <>
      <StructuredData data={appData("offcuts")} />
      <SiteHeader />
      <main className="overflow-hidden bg-background text-foreground">
        <section className="bg-[#1E2A78]">
          <div className="container pt-16 sm:pt-24">
            <div className="mx-auto max-w-6xl">
              <div className="flex items-center gap-4">
                <Image src={app.icon} width={80} height={80} alt="" className="h-16 w-16 sm:h-20 sm:w-20" />
                <p className="text-lg font-semibold text-[#D5DBF8]">Offcuts for Mac</p>
              </div>
              <h1 className="mt-6 max-w-4xl text-balance font-[var(--font-heading)] text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
                See what your dev tools left behind
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-[#D5DBF8] sm:text-lg">{app.longBlurb}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" asChild className="bg-white text-[#14183A] hover:bg-[#E3E8FB]">
                  <a href="mailto:hello@zapi.one?subject=Tell%20me%20when%20Offcuts%20ships">
                    Tell me when it ships
                    <ArrowUpRight className="ml-2 size-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <a href="#film">Watch it work</a>
                </Button>
              </div>
              <p className="mt-6 text-sm text-[#C5CCF0]">
                {app.requirements} {app.price}
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-t-2xl shadow-[0_-10px_80px_-10px_rgba(5,8,31,0.7)] sm:mt-16">
              <Image
                src={app.shots[0].src}
                width={2880}
                height={1800}
                priority
                sizes="(min-width: 1200px) 1152px, 100vw"
                alt="Offcuts showing 157.6 GB of leftovers in a ring, with the largest ones laid out beside it and a list below"
                className="h-auto w-full"
              />
            </div>
          </div>
        </section>

        <section id="film" className="container scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-3xl text-balance font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl">
              Scan, look, choose, clear
            </h2>
            <video
              className="mt-8 aspect-video w-full rounded-2xl bg-[#E3E8FB]"
              controls
              muted
              playsInline
              preload="none"
              poster="/apps/offcuts/preview-poster.jpg"
              aria-label="A silent, captioned film of Offcuts: it scans a disk, opens package caches, warns about a git worktree, moves what is safe to the Trash and empties it."
            >
              <source src="/apps/offcuts/preview.mp4" type="video/mp4" />
            </video>
            <p className="mt-3 text-sm text-muted-foreground">The real app, on made-up files. No sound. The scan is shortened: 3.4 million files take about 20 seconds on our own Mac. The app also asks before it empties the Trash.</p>
          </div>
        </section>

        {parts.map((part, i) => (
          <section key={part.title} className="container pb-20 sm:pb-28">
            <div className={`mx-auto grid max-w-6xl items-center gap-8 lg:gap-14 ${i % 2 ? "lg:grid-cols-[1.9fr_1fr]" : "lg:grid-cols-[1fr_1.9fr]"}`}>
              <div className={i % 2 ? "lg:order-2" : undefined}>
                <h2 className="text-balance font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">{part.title}</h2>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{part.text}</p>
              </div>
              <figure className={`${part.ground} overflow-hidden rounded-3xl ${i % 2 ? "pr-6 sm:pr-10 lg:order-1" : "pl-6 sm:pl-10"} pt-6 sm:pt-10`}>
                <Image
                  src={part.shot.src}
                  width={part.size[0]}
                  height={part.size[1]}
                  sizes="(min-width: 1024px) 720px, 100vw"
                  alt={part.shot.caption}
                  className={`h-auto w-full shadow-[0_20px_60px_-10px_rgba(5,8,31,0.5)] ${i % 2 ? "rounded-tr-xl" : "rounded-tl-xl"}`}
                />
              </figure>
            </div>
          </section>
        ))}

        <section className="container pb-20 sm:pb-28">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl">It knows your tools by name</h2>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {tools.map(([name, list]) => (
                <div key={name} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{name}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{list}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 max-w-3xl text-sm text-muted-foreground">
              Apple does not let App Store apps remove simulator runtimes, so Offcuts shows their size and where to remove them in Xcode. Other names belong to
              their owners, and Offcuts is not affiliated with any of them.
            </p>
          </div>
        </section>

        <section className="container pb-24">
          <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl bg-[#141b52] p-8 sm:p-12 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">Nothing about your files leaves your Mac</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-[#C5CCF0]">
                Offcuts has no account, no analytics and no network access at all. macOS would stop it if it tried. It looks through the folders you allow, and it
                leaves other apps’ private data, Mail, Messages, Photos and iCloud Drive alone.
              </p>
              <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-[#FFC94D]">
                <Link href="/apps/offcuts/privacy" className="hover:underline">Privacy policy</Link>
                <Link href="/apps/offcuts/support" className="hover:underline">Support</Link>
              </div>
            </div>
            <dl className="space-y-5 text-sm">
              {[["Needs", app.requirements], ["Price", app.price], ["Age rating", "4+"], ["Published by", "ZAPI PTY LTD, Brisbane, Australia"]].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[#C5CCF0]">{k}</dt>
                  <dd className="mt-0.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
