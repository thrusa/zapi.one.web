import Link from "next/link";
import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Emdash — Privacy Policy | Zapi.One",
  description:
    "Emdash collects no personal data, has no account, no ads and no analytics. Your documents never leave your Mac. Written for Apple's App Privacy requirements.",
  alternates: { canonical: "/apps/emdash/privacy" },
};

export default function EmdashPrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <div className="container py-14">
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Emdash · ZAPI PTY LTD
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
            <p className="text-sm text-muted-foreground">Last updated: 10 December 2026</p>
            <p>
              Emdash is a Markdown editor that runs entirely on your Mac.{" "}
              <strong className="text-foreground">
                We collect no personal data, there is no account, there are no ads, and there is no
                analytics or tracking of any kind
              </strong>
              . There is no Zapi server for your documents to go to.
            </p>

            <section className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <h2 className="text-base font-semibold text-foreground">No data collected</h2>
              <p>
                Emdash contains no analytics SDK, no advertising SDK, no crash-reporting service and
                no tracking of any kind. It does not ask for your name, email, contacts, photos,
                calendar or location, and it has no sign-in. In Apple&apos;s App Privacy terms, our
                declaration is{" "}
                <strong className="text-foreground">Data Not Collected</strong>.
              </p>

              <h2 className="text-base font-semibold text-foreground">Your documents stay on your Mac</h2>
              <p>
                The files you open and edit are read from and written to your own disk, and nowhere
                else. Emdash runs in Apple&apos;s App Sandbox, so it can only reach files you have
                opened or explicitly granted access to.
              </p>
              <p>
                Settings, window positions and your recent-documents list are stored locally by
                macOS. When you grant Emdash access to a folder so a document can show the images
                stored next to it, macOS gives us a bookmark to that folder which we save locally so
                you are not asked again. It records a location on your disk and nothing else, and it
                never leaves your Mac. You can revoke it by moving the folder or resetting the app.
              </p>

              <h2 className="text-base font-semibold text-foreground">Images your own documents request</h2>
              <p>
                This is the one case where Emdash causes any network traffic, and we want to be
                precise about it. A Markdown document can reference a picture hosted on the web, for
                example{" "}
                <code className="rounded bg-white/5 px-1 py-0.5 text-[0.8rem] text-foreground">
                  ![badge](https://example.com/badge.svg)
                </code>
                . When Emdash renders a document that does this, your Mac fetches that picture
                directly from whichever server hosts it, exactly as a browser would. That server
                will see your IP address and the request.
              </p>
              <p>
                We do not control, choose or receive any of that — it happens only because the
                document you opened asked for it, the request goes to a third party rather than to
                us, and nothing about it is reported back to Zapi. Documents with no remote images
                generate no network traffic at all. Everything other than images is blocked: a
                content security policy prevents a document from loading scripts, fonts, stylesheets
                or anything else from the network.
              </p>

              <h2 className="text-base font-semibold text-foreground">Documents are treated as untrusted</h2>
              <p>
                Emdash assumes a Markdown file may be hostile. Document content cannot run
                JavaScript, our own scripts run in a separate world the page cannot reach, and a
                document can only load local pictures from its own folder, through a handler limited
                to images, video and PDFs.
              </p>

              <h2 className="text-base font-semibold text-foreground">Purchase</h2>
              <p>
                Emdash is bought once from the Mac App Store. The purchase is handled entirely by{" "}
                <strong className="text-foreground">Apple</strong> — we never see or store your
                payment details, and we receive no information that identifies you. There are no
                in-app purchases and no subscription.
              </p>

              <h2 className="text-base font-semibold text-foreground">Children</h2>
              <p>
                Emdash is rated 4+ and contains no objectionable content, no user-generated content,
                no messaging, no social features and no advertising. Because we collect no personal
                data at all, we do not knowingly collect personal information from children of any
                age.
              </p>

              <h2 className="text-base font-semibold text-foreground">Diagnostics you choose to send Apple</h2>
              <p>
                If you have turned on <em>Share Mac Analytics</em> in macOS, Apple may share crash
                reports for apps on your Mac with their developers. Those reports come from Apple,
                not from Emdash, are aggregated, and are governed by Apple&apos;s privacy policy and
                your own system settings. Emdash itself sends us nothing.
              </p>

              <h2 className="text-base font-semibold text-foreground">Your rights</h2>
              <p>
                Privacy law in some places — including the GDPR and the Australian Privacy Act —
                gives you rights to access, correct or delete personal data a company holds about
                you. We hold none, so there is nothing for us to return or erase. If you would like
                that confirmed in writing, just ask.
              </p>

              <h2 className="text-base font-semibold text-foreground">Changes to this policy</h2>
              <p>
                If a future version of Emdash adds a feature that uses data differently — cloud sync,
                for example — this policy will be updated before that version ships, and any such
                feature will be clearly disclosed and opt-in.
              </p>

              <h2 className="text-base font-semibold text-foreground">Contact</h2>
              <p>
                ZAPI PTY LTD (ABN 85 694 868 481), Brisbane, Australia. Questions about your privacy:{" "}
                <a className="underline" href="mailto:support@zapi.one">
                  support@zapi.one
                </a>
                .
              </p>
            </section>

            <Link className="inline-block text-sm underline" href="/apps/emdash">
              ← Back to Emdash
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
