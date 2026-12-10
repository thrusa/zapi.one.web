import Link from "next/link";
import type { Metadata } from "next";
import { Mail } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Emdash — Support | Zapi.One",
  description:
    "Help with Emdash for macOS: system requirements, keyboard shortcuts, granting access to a document's images, refunds, and how to reach a human.",
  alternates: { canonical: "/apps/emdash/support" },
};

const shortcuts = [
  ["⌘1", "Read — the formatted document"],
  ["⌘2", "Edit — the formatted document, in place"],
  ["⌘3", "Raw — the Markdown source"],
  ["⌘4", "Split — source beside a live preview"],
  ["⇧⌘N", "New document from the clipboard"],
  ["⌃⇥", "Next document tab"],
  ["⇧⌘\\", "Show all tabs"],
];

const faqs = [
  {
    q: "A document's images are not showing. Why?",
    a: "macOS only gives Emdash access to the file you opened, not to the other files sitting beside it. When a document asks for a picture Emdash cannot reach, a bar appears under the toolbar saying it shows images from that folder. Click Grant Access and choose the folder. Emdash remembers it, so you are only asked once per folder — and it only ever reads pictures from that folder, nothing else.",
  },
  {
    q: "Will Emdash reformat my whole file?",
    a: "No, and this is the main thing it was built for. Emdash tracks which source lines each block came from and rewrites only the blocks you actually edited. Everything you did not touch is written back byte for byte, whatever style it was in.",
  },
  {
    q: "Which Markdown does it support?",
    a: "GitHub Flavored Markdown, parsed with cmark-gfm — the same library GitHub uses. That includes tables, task lists, footnotes, strikethrough, autolinks and fenced code with syntax highlighting, plus YAML front matter.",
  },
  {
    q: "Can I open a file that is not called .md?",
    a: "Yes. Emdash handles .md, .markdown, .mdown, .mkd, .mkdn, .mdwn and .mdtext, and can open any plain text file. When you save, it keeps the extension, line endings, text encoding and byte order mark the file already had.",
  },
  {
    q: "Someone else changed the file while I had it open.",
    a: "Emdash watches the file and quietly shows you the new contents, including when another program saves by replacing the file. If you have unsaved edits of your own it never discards them — you will get the usual conflict handling when you save.",
  },
  {
    q: "Does it need an account or an internet connection?",
    a: "Neither. There is no sign-in, no subscription and no server. Emdash only touches the network if a document you open references an image hosted on the web, and even then the request goes to that host, not to us. See the privacy policy.",
  },
  {
    q: "How do I get a refund?",
    a: "Purchases are handled by Apple, so refunds go through Apple rather than us — use reportaproblem.apple.com, or Apple Support. If something is broken, please tell us too so we can fix it.",
  },
];

export default function EmdashSupportPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <div className="container py-14">
          <div className="mx-auto max-w-3xl space-y-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Emdash · ZAPI PTY LTD
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight">Support</h1>
              <p className="mt-4 text-muted-foreground">
                Emdash is a Markdown editor for macOS. It needs{" "}
                <strong className="text-foreground">macOS 26 or later</strong> and runs natively on
                both Apple silicon and Intel Macs.
              </p>
            </div>

            <div className="ring-glow rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1626] to-[#140a20] p-7">
              <h2 className="font-[var(--font-heading)] text-xl font-bold tracking-tight">
                Talk to a human
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We are a small studio and we read every message. Bug reports, questions and feature
                requests all go to the same place, and we usually reply within two business days.
              </p>
              <a
                href="mailto:support@zapi.one?subject=Emdash%20support"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#3FE0D0]/40 bg-[#3FE0D0]/10 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#3FE0D0]/20"
              >
                <Mail className="size-4" />
                support@zapi.one
              </a>
              <p className="mt-4 text-xs text-muted-foreground">
                Reporting a bug? Telling us your macOS version, what you were doing, and attaching
                the document if you can share it gets it fixed much faster.
              </p>
            </div>

            <section>
              <h2 className="font-[var(--font-heading)] text-xl font-bold tracking-tight">
                Keyboard shortcuts
              </h2>
              <dl className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                {shortcuts.map(([key, what]) => (
                  <div key={key} className="flex items-center gap-4 px-5 py-3">
                    <dt className="w-20 shrink-0 font-mono text-sm font-semibold text-[#3FE0D0]">{key}</dt>
                    <dd className="text-sm text-muted-foreground">{what}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 className="font-[var(--font-heading)] text-xl font-bold tracking-tight">
                Common questions
              </h2>
              <div className="mt-4 space-y-4">
                {faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <h3 className="text-sm font-semibold text-foreground">{f.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-4 text-sm">
              <Link className="underline" href="/apps/emdash">
                ← Back to Emdash
              </Link>
              <Link className="underline" href="/apps/emdash/privacy">
                Privacy policy
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
