import Link from "next/link";
import type { Metadata } from "next";
import { Mail } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Offcuts: Support | Zapi.One",
  description:
    "Help with Offcuts for Mac: what is safe to clear, putting things back, simulator runtimes, folder access, keyboard shortcuts, refunds, and how to reach us.",
  alternates: { canonical: "/apps/offcuts/support" },
};

const shortcuts = [
  ["⌘R", "Scan again"],
  ["⇧⌘A", "Choose all that is safe on this screen"],
  ["⇧⌘D", "Choose nothing"],
  ["⌘⌫", "Move what is chosen to the Trash"],
  ["⌘[", "Back"],
  ["⌘1", "Everything"],
  ["⌘2", "In the Trash"],
  ["⌘,", "Settings, with the folders to look through"],
];

const faqs = [
  {
    q: "What does “Safe to clear” mean?",
    a: "The tool that made it makes it again, or no longer needs it. A package cache downloads again, and a build comes back the next time you build. Some things, such as node_modules, need an install command first, and the item says so. “Have a look” means it may hold something you want, so open it before you decide.",
  },
  {
    q: "I cleared something I need. Can I get it back?",
    a: "Yes, until you empty it. Open In the Trash and click Put Back, and it returns to where it was. After it is emptied it is gone, unless you have a backup.",
  },
  {
    q: "Why does it ask for a folder the first time?",
    a: "Apple does not let an App Store app look at your files until you say so. When you click Scan my Mac, a window opens with the right folder already chosen: the one with your name, where your Desktop, Documents, Downloads and developer tools keep their files. Click Allow without choosing anything else. You do this once, and you can add or remove folders in Settings.",
  },
  {
    q: "I emptied the Trash, but the free space did not change. Why?",
    a: "macOS can take a few minutes to show it. Time Machine also keeps snapshots on your disk for up to a day, which hold on to deleted files until they expire. And some tools share one copy of a file between several folders, so clearing one of them frees less than its size.",
  },
  {
    q: "Why can’t it remove simulator runtimes?",
    a: "Apple keeps them in a protected part of the system that App Store apps may not change. In Xcode, open Settings, then Components, and remove the ones you no longer need.",
  },
  {
    q: "Why is the total lower than System Data in System Settings?",
    a: "System Data also includes macOS itself, other apps’ private data and other accounts, which Offcuts does not open. All folders shows how much that is.",
  },
  {
    q: "A simulator or cache says it is in use. What do I do?",
    a: "Shut the simulator down in Simulator, then scan again. If something changed in the last hour, a build or an app may still be writing to it, so Offcuts leaves it out when you choose all that is safe.",
  },
  {
    q: "How do I get a refund?",
    a: "Apple handles purchases, so refunds go through Apple at reportaproblem.apple.com. If something is broken, please tell us too, so that we can fix it.",
  },
];

export default function OffcutsSupportPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <div className="container py-14">
          <div className="mx-auto max-w-3xl space-y-12">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Offcuts support</h1>
              <p className="mt-4 text-muted-foreground">Offcuts needs macOS 26 or later, and runs on Macs with Apple silicon and with Intel.</p>
            </div>

            <div className="rounded-3xl bg-[#141b52] p-7">
              <h2 className="font-[var(--font-heading)] text-xl font-bold tracking-tight">Write to us</h2>
              <p className="mt-2 text-sm text-[#C5CCF0]">
                We are a small studio and read every message. For a problem, tell us your macOS version, what you did and what you saw. A picture of the window helps.
              </p>
              <a
                href="mailto:support@zapi.one?subject=Offcuts%20support"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#14183A] transition hover:bg-[#E3E8FB]"
              >
                <Mail className="size-4" />
                support@zapi.one
              </a>
            </div>

            <section>
              <h2 className="font-[var(--font-heading)] text-xl font-bold tracking-tight">Common questions</h2>
              <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {faqs.map((f) => (
                  <div key={f.q} className="py-5">
                    <dt className="font-semibold">{f.q}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 className="font-[var(--font-heading)] text-xl font-bold tracking-tight">Keyboard shortcuts</h2>
              <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {shortcuts.map(([key, what]) => (
                  <div key={key} className="flex items-center gap-4 py-3">
                    <dt className="w-16 shrink-0 text-sm font-semibold text-[#FFC94D]">{key}</dt>
                    <dd className="text-sm text-muted-foreground">{what}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="flex flex-wrap gap-6 text-sm">
              <Link className="underline" href="/apps/offcuts">Back to Offcuts</Link>
              <Link className="underline" href="/apps/offcuts/privacy">Privacy policy</Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
