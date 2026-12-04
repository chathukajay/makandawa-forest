"use client";

import { animate, stagger } from "animejs";
import { useEffect, useRef, useState } from "react";
import { facts } from "@/data/site";
import { prefersReducedMotion, ScrollTrigger } from "@/lib/motion";
import { useReveal } from "@/lib/useReveal";
import { Sprig } from "./ui/Botanical";
import { SectionHeading } from "./ui/SectionHeading";

/** "Did You Know?" — flip cards that deal in with an anime.js grid stagger. */
export function DidYouKnow() {
  const ref = useReveal<HTMLElement>();
  const gridRef = useRef<HTMLUListElement>(null);
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;
    const cards = grid.querySelectorAll<HTMLElement>("[data-fact]");
    cards.forEach((c) => (c.style.opacity = "0"));
    const st = ScrollTrigger.create({
      trigger: grid,
      start: "top 82%",
      once: true,
      onEnter: () =>
        animate(cards, {
          opacity: [0, 1],
          y: [60, 0],
          rotate: [() => (Math.random() - 0.5) * 10, 0],
          scale: [0.92, 1],
          delay: stagger(90, { grid: [4, 2], from: "center" }),
          duration: 1100,
          ease: "outElastic(1, .8)",
        }),
    });
    return () => st.kill();
  }, []);

  const toggle = (i: number) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section ref={ref} id="facts" aria-labelledby="facts-title" className="relative bg-paper px-5 py-24 sm:px-8 md:px-[5vw] md:py-32">
      <SectionHeading id="facts-title" eyebrow="06 — Did you know?" title={<>Small facts, <em className="accent text-emerald">big forest.</em></>} intro="Tap a card to flip it." align="center" />
      <ul ref={gridRef} className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => {
          const isOn = flipped.has(i);
          return (
            <li key={f.front} data-fact>
              <button
                onClick={() => toggle(i)}
                aria-pressed={isOn}
                aria-label={`${f.front} ${isOn ? f.back : "Tap to reveal the answer."}`}
                className={`flip block h-56 w-full sm:h-64 text-left ${isOn ? "is-flipped" : ""}`}
              >
                <span className="flip-inner block size-full">
                  <span className={`flip-face flex flex-col justify-between rounded-[22px] p-6 ${i % 3 === 0 ? "bg-forest text-cream" : i % 3 === 1 ? "bg-sand/60 text-ink" : "bg-cream text-ink ring-1 ring-ink/10"}`}>
                    <span className="flex items-center justify-between">
                      <span className="label text-[0.62rem] opacity-70">{f.topic}</span>
                      <span className="font-display text-[1.1rem] opacity-50">{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="font-display text-[1.55rem] leading-tight">{f.front}</span>
                    <span className="flex items-center gap-2 text-[0.78rem] font-semibold opacity-70">
                      <Sprig className="h-4 w-10" /> Tap to reveal
                    </span>
                  </span>
                  <span className="flip-face flip-back flex flex-col justify-between rounded-[22px] bg-emerald p-6 text-cream">
                    <span className="label text-[0.62rem] text-moss">Did you know?</span>
                    <span className="text-[1rem] leading-relaxed">{f.back}</span>
                    <span className="text-[0.74rem] font-semibold text-cream/60">Tap to flip back</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
