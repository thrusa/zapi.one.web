import Link from "next/link";
import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Laboon: privacy policy | Zapi.One",
  description: "Laboon collects no data from children or grown-ups, needs no account, and has no ads.",
  alternates: { canonical: "/games/laboon/privacy" },
};

const parts = [
  { t: "We collect nothing", d: "Laboon does not collect, send, share or sell any information about you or your child. There are no accounts, no analytics, no advertising and no code from other companies in the app. We have no server that the app talks to." },
  { t: "Children", d: "Laboon is made for children from age 3. Because we collect nothing from anyone, we collect nothing from children. Links that leave the app, and the purchase, are behind a sum for grown-ups." },
  { t: "What stays on your device", d: "Coloring, drawings, cakes, progress and settings are saved only on your iPhone or iPad. Deleting the app deletes them. If you back up your device with Apple, that backup can include them, and Apple's privacy policy covers it." },
  { t: "Photos", d: "\u201cPhoto to blocks\u201d is for grown-ups. It uses Apple's photo picker, so the app only receives the one photo you choose. The photo is turned into blocks on your device and is never uploaded." },
  { t: "The purchase", d: "The one-time purchase is handled by Apple. We never see your name, your card or your Apple Account. The app asks Apple only whether the purchase has been made." },
  { t: "Laboon's voice", d: "The voice was made with AI and recorded ahead of time. The recordings are inside the app. Children never talk to an AI, and the app never listens." },
  { t: "If you write to us", d: "If you email support, we use your address and message only to answer you." },
  { t: "Changes", d: "If this policy changes, we will update this page and the date above before the change takes effect." },
];

export default function LaboonPrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <div className="container py-14">
          <div className="mx-auto max-w-3xl space-y-6">
            <p className="text-sm text-muted-foreground">Laboon, by ZAPI PTY LTD</p>
            <h1 className="text-3xl font-bold tracking-tight">Privacy policy</h1>
            <p className="text-sm text-muted-foreground">Last updated: 28 December 2026</p>
            <p>This policy covers the Laboon app for iPhone and iPad.</p>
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
            <Link className="inline-block text-sm underline" href="/games/laboon">Back to Laboon</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
