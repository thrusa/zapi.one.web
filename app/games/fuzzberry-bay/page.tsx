import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BadgeDollarSign, Ban, Clock, EyeOff, Undo2, WifiOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { StructuredData } from "@/components/site/structured-data";
import { gameData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Fuzzberry Bay: wash, cut and style a sloth | Zapi.One",
  description:
    "A gentle pet salon by the sea. Cut, dye, brush and curl Mallow the sloth's hair any way you like. No ads, no subscription, no tracking.",
  alternates: { canonical: "/games/fuzzberry-bay" },
  openGraph: {
    title: "Fuzzberry Bay",
    description: "Meet Mallow, a gentle sloth who loves a new look. No ads, no subscription, no tracking.",
    images: ["/games/fuzzberry-bay/cover.jpg"],
  },
};

const shots = [
  { src: "/games/fuzzberry-bay/shot-home.webp", label: "Meet Mallow" },
  { src: "/games/fuzzberry-bay/shot-dye.webp", label: "Dye just the tips" },
  { src: "/games/fuzzberry-bay/shot-brush.webp", label: "Brush it to one side" },
  { src: "/games/fuzzberry-bay/shot-cut.webp", label: "Cut it any way you like" },
  { src: "/games/fuzzberry-bay/shot-dress.webp", label: "Match a poncho and a clip" },
  { src: "/games/fuzzberry-bay/shot-sleep.webp", label: "Tuck Mallow in" },
];

const plans = [
  { src: "/games/fuzzberry-bay/map.webp", w: 1600, h: 1200, t: "A map to explore", d: "Drag around the bay and tap a place to go there." },
  { src: "/games/fuzzberry-bay/pizza.webp", w: 1200, h: 800, t: "The Pizza Store", d: "Spread the sauce, pick the toppings and share a slice." },
  { src: "/games/fuzzberry-bay/nails.webp", w: 1200, h: 800, t: "The Nail Salon", d: "A different color for every claw." },
  { src: "/games/fuzzberry-bay/spa.webp", w: 1200, h: 800, t: "The Spa", d: "Warm water, a clay mask and cucumber slices." },
  { src: "/games/fuzzberry-bay/puddles.webp", w: 1200, h: 800, t: "Play outside", d: "Sprinklers, muddy puddles and a ball to throw." },
  { src: "/games/fuzzberry-bay/friends.webp", w: 1200, h: 800, t: "New friends", d: "Friends arrive because of how you play, never because you paid." },
];

const promises = [
  { icon: Ban, t: "No ads", d: "Not now, not ever." },
  { icon: BadgeDollarSign, t: "No subscription", d: "One purchase opens everything for good, and you can restore it on a new device." },
  { icon: EyeOff, t: "No tracking", d: "No account, and the game collects nothing about you or your child." },
  { icon: Clock, t: "You choose the play time", d: "Set daily minutes behind a grown-up check. When time is up, Mallow says goodnight." },
  { icon: Undo2, t: "Nothing to lose", d: "Every snip can be undone, hair grows back, and Mallow is never sad that you were away." },
  { icon: WifiOff, t: "Plays offline", d: "The game needs the internet only to buy or restore the full version." },
];

export default function FuzzberryBayPage() {
  return (
    <>
      <StructuredData data={gameData("fuzzberry-bay")} />
      <SiteHeader />
      <main className="bg-background text-foreground">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0C3B4A] text-white">
          <div className="relative h-[46vw] max-h-[620px] min-h-[300px] w-full">
            <Image
              src="/games/fuzzberry-bay/cover.jpg"
              fill
              priority
              sizes="100vw"
              alt="Mallow the sloth waving on a green pouf with a red panda, an otter, a rabbit, a kitten and a puppy, in front of a lagoon and a great mountain"
              className="object-cover object-[50%_62%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0C3B4A] to-transparent" aria-hidden />
          </div>
          <div className="container relative -mt-16 pb-16 text-center sm:-mt-24">
            <h1>
              <Image src="/games/fuzzberry-bay/wordmark.webp" width={900} height={590} alt="Fuzzberry Bay" priority className="mx-auto h-auto w-[240px] drop-shadow-xl sm:w-[330px]" />
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl font-semibold md:text-2xl">Meet Mallow, a gentle sloth who loves a new look.</p>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
              A pet salon by the sea where the hair is real enough to cut. Snip, shave, dye, brush and curl it from any side,
              and every hair stays exactly where you left it.
            </p>
            <p className="mt-7 inline-flex items-center rounded-full border border-white/40 px-5 py-2 text-sm font-semibold">
              Coming soon to iPhone and iPad
            </p>
          </div>
        </section>

        {/* Screens */}
        <section className="py-14 sm:py-16">
          <div className="container">
            <h2 className="text-center font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">A day with Mallow</h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
              Catch leaves, scrub off the mud, share a mango, invent a haircut and save it in the album.
            </p>
            <div className="mt-10 flex gap-7 overflow-x-auto pb-4 hide-scrollbar">
              {shots.map((s) => (
                <figure key={s.src} className="shrink-0">
                  <Image src={s.src} width={603} height={1305} alt={s.label} className="h-auto w-[210px] rounded-[1.8rem] md:w-[230px]" />
                  <figcaption className="mt-3 text-center text-sm text-foreground/90">{s.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Plans */}
        <section className="bg-[#0C3B4A] py-14 text-white sm:py-16">
          <div className="container">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">Next around the bay</h2>
              <p className="mx-auto mt-3 max-w-xl text-center text-white/85">
                These places are still on the drawing board. The pictures are concept art, not screens from the game.
              </p>
              <div className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {plans.map((p) => (
                  <figure key={p.src}>
                    <Image src={p.src} width={p.w} height={p.h} alt="" className="aspect-[3/2] h-auto w-full rounded-2xl object-cover" />
                    <figcaption className="mt-3">
                      <h3 className="font-semibold">{p.t}</h3>
                      <p className="mt-1 text-sm text-white/80">{p.d}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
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
                  <p.icon className="mt-0.5 size-6 shrink-0 text-[#C9A2F2]" aria-hidden />
                  <div>
                    <h3 className="font-semibold">{p.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
              Playing, washing, feeding, sleeping, scissors, growing, brushing and three hair colors are free, with no time limit.
              One in-app purchase opens the clippers and patterns, curls, every color and every outfit.
            </p>
          </div>
        </section>

        {/* Help */}
        <section className="container pb-16">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="font-semibold">Help</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                New phone? Touch Grown-ups on the first screen, answer the sum and choose Restore purchase. For anything else, or an
                idea from your child for the bay, write to us.
              </p>
              <Button asChild variant="outline" className="mt-4">
                <a href="mailto:support@zapi.one">support@zapi.one</a>
              </Button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="font-semibold">Privacy</h2>
              <p className="mt-1 text-sm text-muted-foreground">No accounts, no tracking, no ads. Mallow and the album stay on your device and in your own iCloud.</p>
              <Button asChild variant="outline" className="mt-4">
                <Link href="/games/fuzzberry-bay/privacy">Privacy policy</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
