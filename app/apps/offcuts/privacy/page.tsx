import Link from "next/link";
import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Offcuts: Privacy Policy | Zapi.One",
  description:
    "Offcuts collects no data. It has no account, no analytics and no network access. What it looks at on your Mac stays on your Mac.",
  alternates: { canonical: "/apps/offcuts/privacy" },
};

const sections: [string, string[]][] = [
  ["No data collected", [
    "Offcuts has no analytics, no advertising, no crash-reporting service and no tracking of any kind. There is no sign-in, and it never asks who you are. In Apple’s App Privacy terms, our declaration is Data Not Collected.",
    "It also has no network access. Apple’s App Sandbox only lets an app use the network if the app declares that it does. Offcuts does not, so macOS blocks it.",
  ]],
  ["What it looks at", [
    "You choose which folders Offcuts may look through, starting with your own folder, the one with your name that holds your Desktop, Documents and Downloads. In those folders it reads the names, sizes and dates of files and folders, and adds them up.",
    "It opens very few files, and only to describe what it found: git’s own records in a worktree, to warn you about changes that are not committed or pushed; the file in which Simulator keeps a simulator’s name; and, on your disk, the list of names in folders such as Xcode archives. It does not open your documents, photos, messages or source code.",
    "It does not look inside other apps’ private containers, Mail, Messages, Safari, your Photos library or iCloud Drive.",
  ]],
  ["What it keeps, and where", [
    "Offcuts keeps two things, both in its own folder on your Mac: permission from macOS to open the folders you chose, and a list of what you moved to the Trash with it, so that it can put those things back. You can remove a folder in Settings at any time. Deleting the app’s data removes both.",
    "The results of a scan are kept only while the app is open.",
  ]],
  ["Moving and deleting files", [
    "Offcuts moves only what you choose, and only to the Trash. When you empty it, Offcuts permanently deletes the things it moved there itself, after asking you. It checks that each one is the same file it moved. Nothing else in your Trash is touched.",
  ]],
  ["Purchase", [
    "You buy Offcuts once from the Mac App Store. Apple handles the payment. We never see your payment details, and we receive nothing that identifies you. There are no in-app purchases and no subscription.",
  ]],
  ["Diagnostics you choose to send Apple", [
    "If you have turned on Share Mac Analytics in macOS, Apple may share crash reports for apps with their developers. Those reports come from Apple, not from Offcuts, under Apple’s privacy policy and your own system settings.",
  ]],
  ["If you email us", [
    "When you write to our support address we receive your email address and whatever you put in the message. We use it to answer you, and for nothing else.",
  ]],
  ["Children", ["Offcuts is rated 4+. It collects no data from anyone, of any age."]],
  ["Your rights", [
    "Privacy law in many places, including the GDPR and the Australian Privacy Act, lets you see, correct or delete personal data a company holds about you. Offcuts sends us none. If you have emailed us and want that message deleted, just ask.",
  ]],
  ["Changes", ["If a later version of Offcuts uses data differently, this page will say so before that version is released."]],
];

export default function OffcutsPrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <div className="container py-14">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight">Offcuts privacy policy</h1>
            <p className="mt-2 text-sm text-muted-foreground">Last updated: 2 January 2027</p>
            <p className="mt-6 text-lg leading-relaxed">
              Offcuts runs entirely on your Mac. We collect no data, and nothing about your files leaves your computer.
            </p>
            {sections.map(([heading, paragraphs]) => (
              <section key={heading} className="mt-9">
                <h2 className="text-base font-semibold">{heading}</h2>
                {paragraphs.map((p) => (
                  <p key={p} className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
                ))}
              </section>
            ))}
            <section className="mt-9">
              <h2 className="text-base font-semibold">Contact</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                ZAPI PTY LTD (ABN 85 694 868 481), Brisbane, Australia. Questions about privacy:{" "}
                <a className="underline" href="mailto:support@zapi.one">support@zapi.one</a>.
              </p>
            </section>
            <Link className="mt-10 inline-block text-sm underline" href="/apps/offcuts">Back to Offcuts</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
