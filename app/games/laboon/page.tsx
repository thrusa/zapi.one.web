import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BadgeDollarSign, Ban, EyeOff, Hand, Undo2, WifiOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { StructuredData } from "@/components/site/structured-data";
import { gameData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Laboon: coloring and games for small hands | Zapi.One",
  description:
    "Coloring by number, letters, cakes and more for children from age 3. No ads, no subscription, no tracking. Made by parents for their own kids.",
  alternates: { canonical: "/games/laboon" },
  openGraph: {
    title: "Laboon: coloring and games for small hands",
    description: "No ads, no subscription, no tracking. One price, and it keeps growing.",
    images: ["/games/laboon/cover.jpg"],
  },
};

const promises = [
  { icon: Ban, t: "No ads", d: "Not now, not ever." },
  { icon: BadgeDollarSign, t: "No subscription", d: "Pay once and it stays open. New games and pictures are included." },
  { icon: EyeOff, t: "No tracking", d: "The app collects nothing about you or your child." },
  { icon: Hand, t: "Nothing leads out of the app", d: "The few links for parents sit behind a sum that only a grown-up can do." },
  { icon: Undo2, t: "No lost cakes", d: "Every button that could end a child's work asks first, with pictures to choose from." },
  { icon: WifiOff, t: "No internet needed", d: "It plays on a plane, in the car and on older iPhones and iPads." },
];

const shots = [
  { src: "/games/laboon/map.webp", label: "Every island is a game" },
  { src: "/games/laboon/color.webp", label: "128 pictures to color" },
  { src: "/games/laboon/scene.webp", label: "Giant scenes to explore" },
  { src: "/games/laboon/cake.webp", label: "Build and ice a layer cake" },
  { src: "/games/laboon/letters.webp", label: "Trace every letter" },
  { src: "/games/laboon/cupcake.webp", label: "Pipe a cupcake" },
];

export default function LaboonPage() {
  return (
    <>
      <StructuredData data={gameData("laboon")} />
      <SiteHeader />
      <main className="bg-background text-foreground">
        {/* Hero */}
        <section className="overflow-hidden bg-[#0B6E78] text-white">
          <div className="container">
            <nav className="flex items-center gap-2 pt-8 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
              <Link href="/" className="hover:text-white">Zapi.One</Link>
              <span className="text-white/30">/</span>
              <Link href="/games" className="hover:text-white">Games</Link>
              <span className="text-white/30">/</span>
              <span className="text-white">Laboon</span>
            </nav>
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 pb-16 pt-10 lg:flex-row lg:justify-between lg:pb-20">
              <div className="max-w-xl text-center lg:text-left">
                <h1>
                  <Image src="/games/laboon/wordmark.webp" width={900} height={286} alt="Laboon" priority className="mx-auto h-auto w-[280px] lg:mx-0 lg:w-[360px]" />
                </h1>
                <p className="mt-7 text-xl font-semibold md:text-2xl">Coloring and games for small hands, with no ads, ever.</p>
                <p className="mt-4 text-lg text-white/90">
                  We were sick of ads and endless subscriptions in the apps our own kids play. So we made one with a single price,
                  that keeps growing, and never shows a child anything outside the app.
                </p>
                <p className="mt-7 inline-flex items-center rounded-full border border-white/40 px-5 py-2 text-sm font-semibold">
                  Coming soon to iPhone and iPad
                </p>
              </div>
              <Image src="/games/laboon/laboon.webp" width={818} height={1240} alt="Laboon, a round pink balloon with a bow, shooting upward and blowing out colored blocks" priority className="h-auto w-[250px] lg:w-[330px]" />
            </div>
          </div>
        </section>

        {/* The name */}
        <section className="container py-14 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">Why Laboon?</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              It is how our daughter said &ldquo;balloon&rdquo;. Now he is one. When a child finishes a picture, a letter or a cake, Laboon lets go
              and shoots into the air, blowing colored blocks behind him.
            </p>
          </div>
        </section>

        {/* Screens */}
        <section className="bg-[#073F46] py-14 text-white sm:py-16">
          <div className="container">
            <h2 className="text-center font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">17 games in one place</h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-white/80">
              No reading needed. Laboon says the colors, numbers and letters out loud.
            </p>
            <div className="mt-10 flex gap-7 overflow-x-auto pb-4 hide-scrollbar">
              {shots.map((s) => (
                <figure key={s.src} className="shrink-0">
                  <Image src={s.src} width={603} height={1305} alt={s.label} className="h-auto w-[210px] rounded-[1.8rem] md:w-[230px]" />
                  <figcaption className="mt-3 text-center text-sm text-white/90">{s.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Promises */}
        <section className="container py-14 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">Our promise to parents</h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {promises.map((p) => (
                <div key={p.t} className="flex gap-4">
                  <p.icon className="mt-0.5 size-6 shrink-0 text-[#FF86B4]" aria-hidden />
                  <div>
                    <h3 className="font-semibold">{p.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
              Try it before you buy: 22 pictures, the letters A to F, snap memory and cupcakes are open from the start, with no time limit.
              One in-app purchase opens everything else.
            </p>
          </div>
        </section>

        {/* Help */}
        <section className="container pb-16">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="font-semibold">Help</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                New phone? Scroll to the bottom of the map, touch &ldquo;For grown-ups&rdquo; and choose Restore purchase. For anything else, or an idea from
                your child for a new game, write to us.
              </p>
              <Button asChild variant="outline" className="mt-4">
                <a href="mailto:support@zapi.one">support@zapi.one</a>
              </Button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="font-semibold">Privacy</h2>
              <p className="mt-1 text-sm text-muted-foreground">No accounts, no tracking, no ads. Drawings and photos stay on your device.</p>
              <Button asChild variant="outline" className="mt-4">
                <Link href="/games/laboon/privacy">Privacy policy</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
