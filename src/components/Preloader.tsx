"use client";

import { animate, stagger, svg } from "animejs";
import { useEffect, useRef, useState } from "react";
import { heroBus, INTRO_EVENT } from "@/lib/heroBus";
import { getLenis, gsap, prefersReducedMotion } from "@/lib/motion";

const MIN_MS = 1400;
const MAX_MS = 4200;
const NEED = 18; // frames the hero needs before the curtain lifts

/**
 * A short opening: a leaf draws itself (anime.js) while the first frames of
 * the river film load, then the curtain lifts (GSAP) and the hero intro plays.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = rootRef.current!;
    const reduced = prefersReducedMotion();
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => getLenis()?.stop());

    let drawing: ReturnType<typeof animate> | undefined;
    if (reduced) root.querySelectorAll<HTMLElement>("[data-letter]").forEach((el) => (el.style.opacity = "1"));
    if (!reduced && svgRef.current) {
      const d = svg.createDrawable(svgRef.current.querySelectorAll("path"));
      drawing = animate(d, { draw: ["0 0", "0 1"], duration: 1600, delay: stagger(70), ease: "inOutSine" });
      animate(root.querySelectorAll("[data-letter]"), {
        opacity: [0, 1],
        y: [18, 0],
        delay: stagger(55, { start: 300 }),
        duration: 900,
        ease: "outExpo",
      });
    }

    const start = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      const done = () => {
        html.style.overflow = "";
        getLenis()?.start();
        window.scrollTo(0, 0);
        window.dispatchEvent(new Event(INTRO_EVENT));
        setGone(true);
      };
      if (reduced) return done();
      gsap.to(root, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.1,
        ease: "expo.inOut",
        onStart: () => window.setTimeout(() => window.dispatchEvent(new Event(INTRO_EVENT)), 350),
        onComplete: () => {
          html.style.overflow = "";
          getLenis()?.start();
          setGone(true);
        },
      });
    };

    const unsub = heroBus.subscribe((loaded, total) => {
      const need = Math.min(NEED, total);
      setPct(Math.min(100, Math.round((loaded / need) * 100)));
      if (loaded >= need) {
        const wait = Math.max(0, MIN_MS - (performance.now() - start));
        window.setTimeout(finish, reduced ? 0 : wait);
      }
    });
    const hard = window.setTimeout(finish, MAX_MS);

    return () => {
      cancelAnimationFrame(raf);
      unsub();
      window.clearTimeout(hard);
      drawing?.pause();
      html.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      id="mk-preloader"
      role="status"
      aria-label="Loading the rainforest experience"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night text-cream"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <noscript>
        <style>{"#mk-preloader{display:none}"}</style>
      </noscript>
      <svg ref={svgRef} viewBox="0 0 120 200" className="h-28 w-auto text-moss" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
        <path d="M60 196 C60 150 58 110 60 6" />
        <path d="M60 6 C96 40 112 92 96 140 C86 170 70 186 60 196 C50 186 34 170 24 140 C8 92 24 40 60 6 Z" />
        <path d="M60 60 C74 52 84 44 92 34" />
        <path d="M60 60 C46 52 36 44 28 34" />
        <path d="M60 100 C76 92 88 82 98 70" />
        <path d="M60 100 C44 92 32 82 22 70" />
        <path d="M60 140 C74 132 84 124 92 112" />
        <path d="M60 140 C46 132 36 124 28 112" />
      </svg>
      <p className="mt-8 flex font-display text-[1.6rem] tracking-[0.32em] uppercase" aria-hidden="true">
        {"Makandawa".split("").map((c, i) => (
          <span key={i} data-letter className="inline-block" style={{ opacity: 0 }}>
            {c}
          </span>
        ))}
      </p>
      <p className="label mt-4 text-moss/80">Kitulgala · Sri Lanka</p>
      <div className="mt-10 h-px w-40 overflow-hidden bg-cream/15">
        <div className="h-full bg-amber transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
