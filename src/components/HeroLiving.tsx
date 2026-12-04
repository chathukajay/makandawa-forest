"use client";

import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { heroBus, INTRO_EVENT } from "@/lib/heroBus";
import { gsap, prefersReducedMotion, scrollToHash } from "@/lib/motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { SceneControl } from "./LivingScene";
import { Contours, Fern } from "./ui/Botanical";

const LivingScene = dynamic(() => import("./LivingScene"), { ssr: false });

/**
 * Hero — a living rainforest.
 * The river film plays continuously (seamless 7 s loop, separate portrait cut
 * for phones). A Three.js layer adds drifting pollen and Blue Mormon
 * butterflies that land on the glass cards. Scrolling zooms into the canopy,
 * draws topographic contour lines over the film and reveals the statement.
 */
export function HeroLiving() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const control = useRef<SceneControl>({ progress: 0, paused: false });
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [paused, setPaused] = useState(false);
  // The film source depends on the screen, so it is chosen only in the browser
  // (a phone never downloads the desktop cut).
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Video: report readiness to the preloader, pause when off screen.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = 0.85;
    const ready = () => heroBus.report(1, 1);
    if (v.readyState >= 3) ready();
    v.addEventListener("canplay", ready, { once: true });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!control.current.paused && !prefersReducedMotion()) v.play().catch(() => {});
    });
    io.observe(v);
    return () => io.disconnect();
  }, [mobile, isClient]);

  const togglePause = () => {
    const v = videoRef.current;
    const next = !paused;
    setPaused(next);
    control.current.paused = next;
    if (!v) return;
    if (next) v.pause();
    else v.play().catch(() => {});
  };

  // Intro after the preloader lifts.
  useEffect(() => {
    const root = rootRef.current!;
    if (prefersReducedMotion()) return;
    const words = root.querySelectorAll("[data-word]");
    const fades = root.querySelectorAll("[data-intro]");
    const cards = root.querySelectorAll("[data-card]");
    gsap.set(words, { yPercent: 110, rotate: 3 });
    gsap.set(fades, { autoAlpha: 0, y: 20 });
    gsap.set(cards, { autoAlpha: 0, x: 60, filter: "blur(10px)" });
    const play = () =>
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo("[data-media]", { scale: 1.25, filter: "brightness(0.25) saturate(0.6)" }, { scale: 1.05, filter: "brightness(1) saturate(1)", duration: 2.6 }, 0)
        .to(words, { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.07 }, 0.25)
        .to(fades, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.8)
        .to(cards, { autoAlpha: 1, x: 0, filter: "blur(0px)", duration: 1.4, stagger: 0.12 }, 0.9);
    window.addEventListener(INTRO_EVENT, play, { once: true });
    return () => window.removeEventListener(INTRO_EVENT, play);
  }, []);

  // Scroll: zoom into the canopy, contour lines draw, statement appears.
  useGSAP(
    () => {
      const root = rootRef.current!;
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const lines = Array.from(root.querySelectorAll<SVGPathElement>("[data-contours] path"));
      lines.forEach((p) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      });
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => (control.current.progress = self.progress),
          },
        })
        .to(q("[data-media]"), { scale: 1.32, duration: 1 }, 0)
        .to(q("[data-content]"), { y: -120, autoAlpha: 0, filter: "blur(6px)", duration: 0.3 }, 0.02)
        .to(q("[data-card]"), { x: 80, autoAlpha: 0, stagger: 0.03, duration: 0.25 }, 0.02)
        .to(q("[data-chrome]"), { autoAlpha: 0, duration: 0.15 }, 0.02)
        .to(lines, { strokeDashoffset: 0, stagger: 0.015, duration: 0.45 }, 0.12)
        .to(q("[data-contours]"), { autoAlpha: 0, duration: 0.2 }, 0.72)
        .fromTo(q("[data-veil]"), { opacity: 0 }, { opacity: 0.55, duration: 0.4 }, 0.2)
        .fromTo(q("[data-statement] [data-line]"), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.18 }, 0.36)
        .to(q("[data-statement]"), { autoAlpha: 0, y: -50, duration: 0.15 }, 0.8)
        .fromTo(q("[data-exit]"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.88);
    },
    { scope: rootRef },
  );

  const heading = ["Step", "into", "the", "living", "rainforest"];

  return (
    <section id="top" ref={rootRef} aria-label="Makandawa — step into the living rainforest" className={`relative bg-night ${reduced ? "h-svh" : "h-[240svh] md:h-[260svh]"}`}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Film */}
        <div data-media className="absolute inset-0 origin-[50%_60%] will-change-transform">
          <video
            key={!isClient ? "ssr" : mobile ? "m" : "d"}
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            poster={isClient ? (mobile ? "/media/hero-poster-m.jpg" : "/media/hero-poster.jpg") : undefined}
            autoPlay={!reduced}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          >
            {isClient && <source src={mobile ? "/media/hero-mobile.webm" : "/media/hero-1280.webm"} type="video/webm" />}
            {isClient && <source src={mobile ? "/media/hero-mobile.mp4" : "/media/hero-1280.mp4"} type="video/mp4" />}
          </video>
        </div>

        {/* Light & legibility */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(9,26,21,0.78)_0%,rgba(9,26,21,0.35)_42%,rgba(9,26,21,0)_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(9,26,21,0.55)_0%,transparent_22%,transparent_60%,rgba(9,26,21,0.85)_100%)]" />
        <div className="pointer-events-none absolute -top-1/4 left-1/3 h-[80vh] w-[60vw] rotate-12 bg-[radial-gradient(closest-side,rgba(255,236,180,0.22),transparent)] mix-blend-screen" />
        <div data-veil className="pointer-events-none absolute inset-0 bg-night opacity-0" />

        {/* Topographic lines that draw over the film on scroll */}
        <Contours data-contours className="pointer-events-none absolute top-1/2 left-1/2 size-[150vmax] -translate-x-1/2 -translate-y-1/2 text-moss/70 [&_path]:[stroke-width:0.8]" />

        {/* Three.js: pollen + butterflies */}
        {!reduced && <LivingScene control={control} />}

        <div className="grain pointer-events-none absolute inset-0" />

        <Fern className="pointer-events-none absolute -bottom-16 -left-14 h-[46vh] w-auto rotate-[14deg] text-cream/20 md:h-[62vh]" />

        {/* Headline block */}
        <div data-content className="absolute inset-x-0 bottom-0 px-5 pb-24 sm:px-8 md:top-0 md:flex md:flex-col md:justify-center md:px-[5vw] md:pb-0">
          <p data-intro className="inline-flex w-fit items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.18em] text-cream uppercase backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-moss shadow-[0_0_12px_#a7b88a]" />
            Makandawa · Kitulgala · Sri Lanka
          </p>
          <h1 className="mt-5 max-w-[11ch] text-[clamp(3rem,7.6vw,7.4rem)] leading-[0.95] font-light tracking-[-0.035em] text-cream" aria-label="Step into the living rainforest">
            {heading.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-top" aria-hidden="true">
                <span data-word className={`inline-block ${w === "living" ? "accent font-normal text-moss" : ""}`}>
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <p data-intro className="mt-5 max-w-md text-[1.02rem] leading-relaxed font-light text-cream/80 md:text-[1.1rem]">
            Discover Makandawa — where nature tells its story. Explore the biodiversity, beauty and hidden treasures of Kitulgala&apos;s lowland rainforest.
          </p>
          <div data-intro className="mt-7 flex items-center gap-3">
            <a
              data-perch
              href="#discover"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash("#discover");
              }}
              className="glass-btn group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[0.95rem] font-semibold text-cream"
            >
              Explore the forest
              <span className="grid size-10 place-items-center rounded-full bg-cream text-night transition-transform duration-500 group-hover:rotate-45">↗</span>
            </a>
            <button type="button" onClick={togglePause} aria-pressed={paused} aria-label={paused ? "Play the forest" : "Pause the forest"} className="glass-btn grid size-14 place-items-center rounded-full text-cream">
              {paused ? (
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                  <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Glass cards (desktop) */}
        <div className="absolute top-1/2 right-[4vw] hidden w-[min(22rem,28vw)] -translate-y-[42%] flex-col gap-4 lg:flex">
          <div data-chrome className="flex justify-end gap-2">
            <span data-card className="glass rounded-full px-3 py-1.5 text-[0.72rem] text-cream/90">
              <strong className="font-semibold">54</strong> bird species
            </span>
            <span data-card className="glass rounded-full px-3 py-1.5 text-[0.72rem] text-cream/90">
              Gazetted <strong className="font-semibold">1903</strong>
            </span>
          </div>
          <a data-card data-perch href="#conservation" className="glass group block overflow-hidden rounded-[22px] p-2.5">
            <div className="relative h-32 overflow-hidden rounded-[16px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/field/forest-stream.webp" alt="A clear stream inside Makandawa Forest" className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
            </div>
            <div className="flex items-center justify-between gap-3 px-2.5 pt-3 pb-1.5">
              <div>
                <p className="text-[0.68rem] tracking-wide text-cream/60">Our campaign</p>
                <p className="mt-0.5 text-[1.05rem] font-medium text-cream">Protect the forest today.</p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-night transition-transform duration-500 group-hover:rotate-45">↗</span>
            </div>
          </a>
          <a data-card data-perch href="#visit" className="glass group block overflow-hidden rounded-[22px] p-2.5">
            <div className="flex items-center gap-3">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-[14px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/field/trail-map-sign.webp" alt="Trail sign of Makandawa Reserved Forest" className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[0.68rem] tracking-wide text-cream/60">Field note 01</p>
                <p className="mt-0.5 text-[1rem] leading-snug font-medium text-cream">Across the Kelani, into the reserve</p>
              </div>
              <span className="mr-1 grid size-9 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-colors group-hover:bg-cream group-hover:text-night">→</span>
            </div>
          </a>
        </div>

        {/* Statement revealed on scroll */}
        <div data-statement className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center">
          <p className="max-w-5xl text-[clamp(2.1rem,5.6vw,5.2rem)] leading-[1.02] font-light tracking-[-0.03em] text-cream">
            <span data-line className="block opacity-0">
              Some places are more than forests.
            </span>
            <span data-line className="accent mt-2 block text-moss opacity-0">
              They are living ecosystems.
            </span>
          </p>
        </div>

        {/* Bottom chrome */}
        <div data-chrome className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-between px-5 text-cream/70 sm:px-8 md:px-[5vw]">
          <span className="hidden text-[0.7rem] tracking-[0.2em] uppercase md:block">01 — 08 · Enter the canopy</span>
          <span className="mx-auto flex flex-col items-center gap-2 md:mx-0">
            <span className="text-[0.62rem] tracking-[0.22em] uppercase">Scroll</span>
            <span className="relative h-9 w-px overflow-hidden bg-cream/25">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-cream" style={{ animation: "scrollcue 1.8s ease-in-out infinite" }} />
            </span>
          </span>
        </div>

        <div data-exit className="pointer-events-none absolute inset-0 bg-night opacity-0" />
      </div>
    </section>
  );
}
