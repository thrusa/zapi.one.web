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
    "A gentle pet salon by the sea. Cut, dye, brush and curl Mallow the sloth's hair, explore twelve places and earn new friends by playing. No ads, no subscription, no tracking.",
  alternates: { canonical: "/games/fuzzberry-bay" },
  openGraph: {
    title: "Fuzzberry Bay",
    description: "Meet Mallow, a gentle sloth who loves a new look. No ads, no subscription, no tracking.",
    images: ["/games/fuzzberry-bay/friends-cover.jpg"],
  },
};

const shots = [
  { src: "/games/fuzzberry-bay/shot-style.webp", label: "Dye, brush, curl and cut" },
  { src: "/games/fuzzberry-bay/shot-map.webp", label: "Twelve places on one map" },
  { src: "/games/fuzzberry-bay/shot-pizza.webp", label: "Bake a pizza and share it" },
  { src: "/games/fuzzberry-bay/shot-bath.webp", label: "Foam, warm water, fluffy fur" },
  { src: "/games/fuzzberry-bay/shot-beach.webp", label: "Dig for treasure at the Beach" },
  { src: "/games/fuzzberry-bay/shot-nails.webp", label: "Paint every claw" },
  { src: "/games/fuzzberry-bay/shot-booth.webp", label: "Funny faces in the Photo Booth" },
  { src: "/games/fuzzberry-bay/shot-garden.webp", label: "Run through the sprinkler" },
  { src: "/games/fuzzberry-bay/shot-spa.webp", label: "A clay mask at the Spa" },
  { src: "/games/fuzzberry-bay/shot-night.webp", label: "One big bed for everyone" },
];

const facts = [
  { t: "Hair that is really there", d: "Scissors, clippers, combs, dye, curlers and hair ties work exactly where the finger goes, from every side." },
  { t: "Clothes in layers", d: "A shirt, a poncho, glasses, a hat and a pair of wings, all worn at once." },
  { t: "From baby to grown-up", d: "Mallow starts with a bottle and a lullaby and grows up over a few naps." },
  { t: "Friends who come to stay", d: "An otter, a kitten and a snow leopard arrive one at a time, after days of play. They are never for sale." },
  { t: "Things to find", d: "Ideas to try, treasures in the sand, stories at bedtime and old tunes to play in the puddle." },
  { t: "No way to lose", d: "No score, no clock and no streak. A day without the game costs nothing." },
];

const promises = [
  { icon: Ban, t: "No ads", d: "Not now, not ever." },
  { icon: BadgeDollarSign, t: "No subscription", d: "One purchase opens everything for good, and you can restore it on a new device." },
  { icon: EyeOff, t: "No tracking", d: "No account, and the game collects nothing about you or your child." },
  { icon: Clock, t: "You choose the play time", d: "Set daily minutes behind a grown-up check. When time is up, Mallow says goodnight." },
  { icon: Undo2, t: "Nothing to lose", d: "Every snip can be undone, hair grows back, and Mallow is never sad that you were away." },
  { icon: WifiOff, t: "Plays offline", d: "The game needs the internet only to buy or restore the full version, and to keep a copy in your own iCloud." },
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
              src="/games/fuzzberry-bay/friends-cover.jpg"
              fill
              priority
              sizes="100vw"
              alt="An otter, Mallow the sloth, a snow leopard and a kitten side by side on the beach, in front of a lagoon and a great mountain"
              className="object-cover object-[50%_72%]"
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
              Catch leaves, scrub off the mud, bake a pizza, invent a haircut and save it in the album. These are pictures from the game.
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

        {/* In the game */}
        <section className="bg-[#0C3B4A] py-14 text-white sm:py-16">
          <div className="container">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center font-[var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">What there is to do</h2>
              <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.t}>
                    <h3 className="font-semibold">{f.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">{f.d}</p>
                  </div>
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
              Five of the twelve places are free, with no time limit: the Salon, the Garden, the Bath House, the Picnic Deck and the
              Moon Hut. One in-app purchase opens the other seven, the friends to earn by playing, and every tool, color and outfit.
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
