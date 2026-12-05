"use client";

import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { experiences, type Experience } from "@/data/site";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { SpeciesPhoto } from "./SpeciesPhoto";

const WHERE = {
  reserve: { label: "Inside the reserve · guided", chip: "bg-moss text-night" },
  kitulgala: { label: "Wider Kitulgala area", chip: "bg-amber text-night" },
};

/**
 * Scene 05 — a horizontal gallery of experiences. On desktop the section pins
 * and the track slides sideways with the scroll; on phones it's a native
 * swipeable row with scroll-snap (no scroll hijacking on touch).
 */
export function Experiences() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const track = trackRef.current!;
      gsap.from(root.querySelectorAll("[data-exp-head]"), {
        autoAlpha: 0,
        y: 40,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 75%", once: true },
      });
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const distance = () => track.scrollWidth - window.innerWidth + window.innerWidth * 0.05;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            fastScrollEnd: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-exp-img]", track).forEach((img) => {
          gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: () => `+=${distance()}`, scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="experiences" aria-labelledby="exp-title" className="relative overflow-hidden bg-deep py-24 text-cream lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
      <div className="grid gap-6 px-5 sm:px-8 md:px-[5vw] lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p data-exp-head className="label flex items-center gap-3 text-moss">
            <span className="h-px w-8 bg-moss/60" />
            03 — Experience the forest
          </p>
          <h2 id="exp-title" data-exp-head className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.4vw,4rem)] leading-[1.05] text-balance">
            Slow down. <em className="accent text-moss">Look closer.</em>
          </h2>
        </div>
        <ul data-exp-head className="flex flex-wrap gap-3 text-[0.8rem]" aria-label="Where each activity happens">
          {Object.values(WHERE).map((w) => (
            <li key={w.label} className={`rounded-full px-3 py-1.5 font-semibold ${w.chip}`}>
              {w.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="no-scrollbar mt-10 overflow-x-auto snap-x snap-mandatory lg:mt-12 lg:overflow-visible lg:snap-none">
        <div ref={trackRef} className="flex w-max gap-4 px-5 sm:px-8 md:px-[5vw] lg:gap-6">
          {experiences.map((e, i) => (
            <ExperienceCard key={e.title} e={e} i={i} />
          ))}
          <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-center rounded-[26px] border border-cream/15 p-8 sm:w-[46vw] lg:w-[26vw]">
            <p className="accent text-[1.6rem] leading-snug text-sand">Tourism that pays the forest back.</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-cream/70">
              Hiring local guides, boatmen and homestays keeps income in Kitulgala — giving the community a reason to protect the forest that visitors come to see.
            </p>
            <a href="#conservation" className="mt-6 w-fit rounded-full bg-cream px-5 py-3 text-[0.88rem] font-semibold text-night hover:bg-moss">
              Why it matters →
            </a>
          </div>
        </div>
      </div>
      <p className="mt-6 px-5 text-[0.75rem] text-cream/45 sm:px-8 md:px-[5vw] lg:hidden">Swipe to see more →</p>
    </section>
  );
}

function ExperienceCard({ e, i }: { e: Experience; i: number }) {
  const w = WHERE[e.where];
  return (
    <article className="group relative flex h-[68svh] max-h-[34rem] w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-[26px] bg-forest sm:w-[46vw] lg:h-[62vh] lg:max-h-none lg:w-[30vw]">
      <div className="absolute inset-0 overflow-hidden">
        <div data-exp-img className="absolute -inset-x-[10%] inset-y-0">
          {e.image ? (
            <Image src={e.image} alt="" fill loading="eager" sizes="(min-width:1024px) 34vw, 80vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
          ) : (
            <SpeciesPhoto wiki={e.wiki} alt="" category="birds" large showCredit={false} className="absolute inset-0 size-full" />
          )}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/5" />
      <div className="relative flex items-start justify-between p-5">
        <span className={`rounded-full px-2.5 py-1 text-[0.66rem] font-bold tracking-wide uppercase ${w.chip}`}>{w.label}</span>
        <span className="font-display text-[1.3rem] text-cream/60">{String(i + 1).padStart(2, "0")}</span>
      </div>
      <div className="relative mt-auto p-5 md:p-7">
        <h3 className="font-display text-[1.7rem] leading-tight md:text-[2rem]">{e.title}</h3>
        <p className="mt-3 text-[0.93rem] leading-relaxed text-cream/80">{e.body}</p>
        <p className="mt-4 flex gap-2 border-t border-cream/15 pt-4 text-[0.82rem] text-sand">
          <span aria-hidden="true">✦</span>
          {e.tip}
        </p>
      </div>
    </article>
  );
}
