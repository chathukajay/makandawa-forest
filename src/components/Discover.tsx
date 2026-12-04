"use client";

import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { discover, refs, stats } from "@/data/site";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { useReveal } from "@/lib/useReveal";
import { Branch, Contours } from "./ui/Botanical";

export function Discover() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="discover" aria-labelledby="discover-title" className="relative overflow-hidden bg-cream px-5 py-24 sm:px-8 md:px-[5vw] md:py-36">
      <Contours data-draw-on-view className="pointer-events-none absolute -top-40 -right-40 size-[44rem] text-emerald/15 md:size-[60rem]" />

      <div className="relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:pt-10">
          <p data-reveal className="label flex items-center gap-3 text-emerald">
            <span className="h-px w-8 bg-emerald/50" />
            {discover.eyebrow}
          </p>
          <h2 id="discover-title" data-reveal data-delay="0.08" className="mt-5 font-display text-display text-ink text-balance">
            A lowland rainforest on the banks of the <em className="accent text-emerald">Kelani</em>
          </h2>
          {discover.body.map((p, i) => (
            <p key={i} data-reveal data-delay={0.12 + i * 0.06} className="mt-6 max-w-xl text-lead text-ink/72 text-pretty">
              {p}
            </p>
          ))}
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <a href="#biodiversity" className="rounded-full bg-forest px-6 py-3.5 text-[0.95rem] font-semibold text-cream transition-colors hover:bg-emerald">
              Meet the species
            </a>
            <a href="#visit" className="rounded-full border border-ink/20 px-6 py-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream">
              See the map
            </a>
          </div>
          <Branch data-draw-on-view className="mt-14 hidden h-auto w-72 text-emerald/50 lg:block" />
        </div>

        <div className="relative">
          <div data-reveal-img className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-forest md:aspect-[5/6]">
            <div data-parallax="14" className="absolute -inset-y-[8%] inset-x-0">
              <Image src="/images/field/kelani-river.webp" alt="The Kelani River and forested hills at Kitulgala" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_80%]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
            <p className="label absolute bottom-5 left-5 text-cream/85">Our field visit · The Kelani at Kitulgala</p>
          </div>

          {/* Floating info cards */}
          <div className="relative -mt-16 grid grid-cols-2 gap-3 px-3 sm:px-6 md:-mt-24">
            {discover.cards.map((c, i) => (
              <div
                key={c.k}
                data-reveal
                data-delay={i * 0.08}
                className={`rounded-2xl border border-ink/5 bg-paper/95 p-4 shadow-[0_24px_50px_-28px_rgba(16,45,36,0.55)] backdrop-blur md:p-5 ${i % 2 ? "translate-y-6" : ""}`}
              >
                <p className="label text-[0.62rem] text-earth">{c.k}</p>
                <p className="mt-2 font-display text-[1.35rem] leading-tight text-forest md:text-[1.7rem]">{c.v}</p>
                <p className="mt-1.5 text-[0.78rem] leading-snug text-ink/60">{c.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="relative mt-16 text-[0.78rem] text-ink/50">
        Sources:{" "}
        {[refs.uma, refs.lakpura, refs.loveSL, refs.kba].map((r, i) => (
          <span key={r.url}>
            {i > 0 && " · "}
            <a href={r.url} target="_blank" rel="noreferrer" className="underline decoration-ink/20 underline-offset-2 hover:text-ink">
              {r.label}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}

/** Dark band of counters between the hero and Discover. */
export function StatsBand() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const root = ref.current!;
      const nums = root.querySelectorAll<HTMLElement>("[data-count]");
      if (prefersReducedMotion()) return;
      nums.forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { v: target > 1000 ? 1800 : 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
        });
      });
      gsap.from(root.querySelectorAll("[data-stat]"), {
        autoAlpha: 0,
        y: 30,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 80%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} aria-label="Makandawa in numbers" className="relative bg-night px-5 py-20 sm:px-8 md:px-[5vw] md:py-28">
      <p className="mx-auto max-w-4xl text-center font-display text-title text-cream/90 text-balance">
        Some of Sri Lanka&apos;s rarest forest life lives here — <span className="accent text-moss">a short boat ride from the road.</span>
      </p>
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-cream/10 bg-cream/10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} data-stat className="bg-night p-5 md:p-8">
            <p className="font-display text-[2.6rem] leading-none text-cream md:text-[3.6rem]">
              <span data-count={s.value}>{s.value}</span>
              {s.suffix}
            </p>
            <p className="mt-3 text-[0.95rem] font-semibold text-moss">{s.label}</p>
            <p className="mt-1 text-[0.76rem] leading-snug text-cream/45">{s.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
