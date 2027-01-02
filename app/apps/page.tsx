import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { apps, appHref, appStatusLabel } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Apps | Zapi.One",
  description:
    "Desktop and creator software from Zapi.One, including Emdash, a native Mac Markdown editor, and Offcuts, which clears what developer tools leave on your disk.",
  alternates: { canonical: "/apps" },
};

export default function AppsPage() {
  return (
    <>
      <SiteHeader />
      {/* No bg-background here: it would cover the -z-10 glow and -z-20 grid below. */}
      <main className="relative overflow-hidden text-foreground">
        <div className="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div className="bg-grid pointer-events-none absolute inset-0 -z-20" aria-hidden />

        <section className="container py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9B5CFF]">Software</p>
            <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-bold tracking-tight sm:text-5xl">
              Tools we wanted to use ourselves
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              Alongside our games, we build focused desktop software — the kind that does one job
              properly, without an account, a subscription or a dashboard full of upsells.
            </p>

            <div className="mt-12 space-y-6">
              {apps.map((a) => (
                <Link key={a.slug} href={appHref(a)} className="group block">
                  <article className="card-hover overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
                    <div className="grid md:grid-cols-[1.1fr_1fr]">
                      <div className="p-7 sm:p-9">
                        <div className="flex items-center gap-4">
                          <Image
                            src={a.icon}
                            width={56}
                            height={56}
                            alt=""
                            className="h-14 w-14 rounded-2xl border border-white/10"
                          />
                          <div>
                            <h2 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight">
                              {a.name}
                            </h2>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                              {a.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-wider">
                          <span className="rounded-full bg-[#3FE0D0]/15 px-2.5 py-0.5 text-[#3FE0D0]">
                            {appStatusLabel[a.status]}
                          </span>
                          <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-muted-foreground">
                            {a.platform}
                          </span>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{a.blurb}</p>

                        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3FE0D0]">
                          Read more
                          <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      <div className="relative min-h-[240px] overflow-hidden border-t border-white/10 md:border-l md:border-t-0">
                        <Image
                          src={a.cover}
                          alt={`${a.name} key art`}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
