import Link from "next/link";
import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Fuzzberry Bay: privacy policy | Zapi.One",
  description: "Fuzzberry Bay collects no data from children or grown-ups, needs no account, and has no ads.",
  alternates: { canonical: "/games/fuzzberry-bay/privacy" },
};

const parts = [
  { t: "We collect nothing", d: "The game has no accounts, no ads, no analytics, no tracking, no chat and no sharing. It does not ask for an age, email address, location, photos, contacts, camera or microphone. We have no server that the game talks to." },
  { t: "Children", d: "Fuzzberry Bay is made for children. Because we collect nothing from anyone, there is no child's data to review, change or delete. If that ever changes, we will update this policy first and ask for a parent's consent where the law requires it." },
  { t: "What stays on your device", d: "The pet's name, haircuts, album, photos of the pet and settings are saved on your iPhone or iPad. We cannot see them. The Photo Booth takes pictures of the pet only. It never uses the camera or your photo library. A grown-up can erase the pet inside the game, under Grown-ups, then Start again. Deleting the game removes everything it saved on that device. If your device makes iCloud or computer backups, the saved game may be part of them, and Apple's privacy policy covers those." },
  { t: "Your own iCloud", d: "If iCloud is on, the game also keeps a copy in a private folder of your own iCloud, so it comes back on a new device with the same Apple Account. The copy holds the game and the pictures of the pet. Apple stores it under Apple's own privacy policy. We have no access to it. A grown-up can turn this off under Grown-ups. Start again also erases the copy, for every device that shares the game. You can delete it in the Settings app too, under your name, iCloud, Storage, Fuzzberry Bay." },
  { t: "The purchase", d: "One optional purchase opens the full game. A grown-up check comes first, and Apple handles the payment. We never see your name, your card or your Apple Account. The game only asks Apple whether the purchase was made. Ask to Buy and Screen Time limits work as usual." },
  { t: "Other companies", d: "The game contains no software from advertising, analytics or social media companies, and shares nothing with anyone." },
  { t: "If you write to us", d: "If you email support, we use your address and message only to answer you." },
  { t: "Changes", d: "If this policy changes, we will update this page and the date above before the change takes effect." },
];

export default function FuzzberryBayPrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <div className="container py-14">
          <div className="mx-auto max-w-3xl space-y-6">
            <p className="text-sm text-muted-foreground">Fuzzberry Bay, by ZAPI PTY LTD</p>
            <h1 className="text-3xl font-bold tracking-tight">Privacy policy</h1>
            <p className="text-sm text-muted-foreground">Last updated: 30 December 2026</p>
            <p>This policy covers the Fuzzberry Bay game for iPhone and iPad.</p>
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              {parts.map((p) => (
                <section key={p.t}>
                  <h2 className="text-base font-semibold text-foreground">{p.t}</h2>
                  <p className="mt-1">{p.d}</p>
                </section>
              ))}
              <section>
                <h2 className="text-base font-semibold text-foreground">Contact</h2>
                <p className="mt-1">
                  ZAPI PTY LTD, Brisbane, Australia. <a className="underline" href="mailto:support@zapi.one">support@zapi.one</a>
                </p>
              </section>
            </div>
            <Link className="inline-block text-sm underline" href="/games/fuzzberry-bay">Back to Fuzzberry Bay</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
