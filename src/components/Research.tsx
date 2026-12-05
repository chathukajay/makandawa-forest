"use client";

import Image from "next/image";
import { research } from "@/data/site";
import { useReveal } from "@/lib/useReveal";
import { Contours, Leaf } from "./ui/Botanical";
import { SectionHeading } from "./ui/SectionHeading";

const ICONS = [
  "M4 20c4-8 8-12 16-16M8 20c0-5 2-8 6-10M4 20h16",
  "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
  "M3 7l9-4 9 4-9 4-9-4zM7 9v5c0 2 2.5 3 5 3s5-1 5-3V9",
  "M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11zM12 7v6M9 10h6",
  "M9 3v6L4 18a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-9V3M8 3h8",
  "M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M6 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
];

export function Research() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="research" aria-labelledby="research-title" className="relative overflow-hidden bg-cream px-5 py-24 sm:px-8 md:px-[5vw] md:py-36">
      <Contours data-draw-on-view className="pointer-events-none absolute -bottom-60 -left-40 size-[50rem] text-earth/12" />
      <div className="relative grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <SectionHeading id="research-title" eyebrow={research.eyebrow} title={research.heading} intro={research.intro} />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2">
            {research.pillars.map((p, i) => (
              <li key={p.title} data-reveal data-delay={(i % 2) * 0.08} className="group rounded-2xl border border-ink/8 bg-paper p-5 transition-colors duration-500 hover:border-emerald/40 hover:bg-white">
                <svg viewBox="0 0 24 24" className="size-7 text-emerald" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={ICONS[i]} />
                </svg>
                <h3 className="mt-4 font-display text-[1.25rem] text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink/65">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pt-24">
          <div className="relative">
            <div data-reveal-img className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
              <div data-parallax="12" className="absolute -inset-y-[8%] inset-x-0">
                <Image src="/images/field/education-centre.webp" alt="Forest Conservation Department displays about Makandawa's birds and fish" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-transparent" />
              <p className="absolute bottom-5 left-5 max-w-[16rem] font-display text-[1.25rem] leading-snug text-cream">“What we can name, we can protect.”</p>
              <Leaf className="absolute top-5 right-5 h-16 w-auto text-cream/50" />
            </div>
            <p className="mt-2 text-[0.74rem] text-ink/50">Forest Conservation Department (Kitulgala Range) displays on Makandawa&apos;s birds and endemic fish — photographed on our field visit.</p>
            <figure data-reveal className="absolute -top-10 -left-4 hidden w-44 rotate-[-4deg] overflow-hidden rounded-2xl border-4 border-paper shadow-[0_24px_50px_-20px_rgba(9,26,21,0.6)] sm:block md:-left-10 md:w-52">
              <Image src="/images/gallery/researcher.webp" alt="A researcher studying a specimen under a microscope in the forest" width={728} height={408} className="h-auto w-full" />
              <figcaption className="bg-paper px-2 py-1 text-[0.62rem] text-ink/55">Illustrative image</figcaption>
            </figure>
          </div>

          <div data-reveal className="mt-14 rounded-[24px] border border-ink/10 bg-paper p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="label text-earth">Centre details</p>
              <span className="rounded-full bg-emerald/15 px-2.5 py-1 text-[0.64rem] font-bold tracking-wide text-emerald uppercase">Wild Escape campaign</span>
            </div>
            <dl className="mt-4 divide-y divide-ink/8">
              {research.placeholders.map((r) => (
                <div key={r.k} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-[0.82rem] font-semibold text-ink/55">{r.k}</dt>
                  <dd className="text-[0.92rem] text-ink/80">
                    {r.v.includes("@") ? (
                      <a href={`mailto:${r.v}`} className="text-emerald underline decoration-emerald/30 underline-offset-2 hover:decoration-emerald">
                        {r.v}
                      </a>
                    ) : (
                      r.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
