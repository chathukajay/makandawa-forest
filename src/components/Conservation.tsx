"use client";

import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { conservation } from "@/data/site";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { Branch, Fern, Leaf } from "./ui/Botanical";

const Fireflies = dynamic(() => import("./Fireflies"), { ssr: false });

const TONES: Record<string, string> = {
  moss: "bg-moss text-night",
  amber: "bg-amber text-night",
  cream: "bg-cream text-forest",
};

export function Conservation() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      if (prefersReducedMotion()) return;
      // Slogan: each word brightens as you scroll through it.
      gsap.fromTo(
        root.querySelectorAll("[data-word]"),
        { opacity: 0.12, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: root.querySelector("[data-slogan]"), start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-cons-reveal]", root).forEach((el, i) =>
        gsap.from(el, { autoAlpha: 0, y: 40, duration: 1, delay: (i % 3) * 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
      );
      gsap.utils.toArray<HTMLElement>("[data-poster]", root).forEach((el, i) =>
        gsap.from(el, {
          autoAlpha: 0,
          y: 80,
          rotate: (i - 1) * 6,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }),
      );
    },
    { scope: ref },
  );

  const words = conservation.slogan.map((line) => line.split(" "));

  return (
    <section ref={ref} id="conservation" aria-labelledby="cons-title" className="grain relative overflow-hidden bg-night px-5 py-28 text-cream sm:px-8 md:px-[5vw] md:py-40">
      <Fireflies />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_30%,rgba(40,118,83,0.28),transparent_70%)]" />
      <Fern className="pointer-events-none absolute -bottom-10 -left-16 h-[28rem] w-auto rotate-[18deg] text-moss/15" />
      <Leaf className="pointer-events-none absolute top-24 right-[4vw] hidden h-56 w-auto -rotate-12 text-moss/15 md:block" />

      <div className="relative mx-auto max-w-6xl text-center">
        <p data-cons-reveal className="label text-amber">05 — {conservation.eyebrow}</p>
        <h2 id="cons-title" data-slogan className="mt-8 font-display text-[clamp(2.4rem,7.4vw,7rem)] leading-[0.98] font-medium tracking-[-0.02em] uppercase">
          {words.map((line, li) => (
            <span key={li} className={`block ${li === 1 ? "accent mt-2 normal-case text-moss" : ""}`}>
              {line.map((w, wi) => (
                <span key={wi} data-word className="inline-block pr-[0.22em]">
                  {w}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p data-cons-reveal className="mx-auto mt-10 max-w-2xl text-lead text-cream/70">
          {conservation.body}
        </p>
      </div>

      {/* Why it needs protection */}
      <div className="relative mx-auto mt-24 grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-cons-reveal>
          <p className="label text-moss">Why rainforests matter</p>
          <p className="mt-4 font-display text-title text-balance">
            Rainforests hold soil, store water and shelter species found nowhere else.
          </p>
          <p className="mt-5 text-[1rem] leading-relaxed text-cream/65">
            Makandawa is a watershed forest: its trees and leaf litter soak up monsoon rain and feed the Kelani River slowly. Lose the forest and you lose the species, the clean water and the landscape that brings visitors to Kitulgala.
          </p>
          <Branch className="mt-8 h-auto w-64 text-moss/40" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {conservation.threats.map((t, i) => (
            <div key={t.title} data-cons-reveal className="rounded-2xl border border-cream/10 bg-cream/[0.04] p-5 backdrop-blur-sm">
              <p className="font-display text-[1.6rem] text-amber/90">0{i + 1}</p>
              <h3 className="mt-2 text-[1.05rem] font-semibold">{t.title}</h3>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-cream/60">{t.body}</p>
            </div>
          ))}
          {conservation.actions.map((a) => (
            <div key={a.title} data-cons-reveal className="rounded-2xl bg-canopy/70 p-5 sm:last:col-span-2">
              <p className="label text-[0.62rem] text-moss">What helps</p>
              <h3 className="mt-2 text-[1.05rem] font-semibold">{a.title}</h3>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-cream/70">{a.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Awareness posters */}
      <div className="relative mx-auto mt-24 max-w-6xl">
        <p data-cons-reveal className="label text-center text-moss">Campaign posters</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {conservation.posters.map((p, i) => (
            <figure
              key={p.big}
              data-poster
              className={`group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[22px] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] transition-transform duration-700 hover:-translate-y-2 hover:rotate-[-1deg] ${TONES[p.tone]}`}
            >
              <div className="flex items-center justify-between">
                <span className="label text-[0.6rem] opacity-70">Makandawa · No. 0{i + 1}</span>
                <Leaf className="h-10 w-auto opacity-60" />
              </div>
              {i === 0 ? (
                <Fern className="absolute -right-8 bottom-10 h-64 w-auto opacity-25 transition-transform duration-[1.5s] group-hover:rotate-6" />
              ) : i === 1 ? (
                <Branch className="absolute -right-10 top-1/3 h-auto w-80 opacity-25 transition-transform duration-[1.5s] group-hover:-rotate-6" />
              ) : (
                <Leaf className="absolute -right-4 bottom-16 h-56 w-auto rotate-12 opacity-25 transition-transform duration-[1.5s] group-hover:rotate-0" />
              )}
              <figcaption className="relative">
                <p className="font-display text-[2.4rem] leading-[0.95] font-semibold uppercase md:text-[2.6rem]">{p.big}</p>
                <p className="accent mt-2 text-[1.5rem]">{p.small}</p>
                <p className="label mt-6 text-[0.58rem] opacity-70">Protect the forest today · Preserve life for tomorrow</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
