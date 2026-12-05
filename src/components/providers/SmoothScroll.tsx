"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { INTRO_EVENT } from "@/lib/heroBus";
import { gsap, prefersReducedMotion, ScrollTrigger, setLenis } from "@/lib/motion";

/**
 * Lenis drives smooth wheel scrolling and is advanced by GSAP's ticker, so
 * every ScrollTrigger reads the same scroll position on the same frame.
 * Touch scrolling stays native (better on phones that arrive via QR code).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, touchMultiplier: 1, smoothWheel: true, anchors: { offset: -8, duration: 1.6 } });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sections above a pinned section can change height after load (fonts,
    // the hero, switching species tabs, quiz states). Re-measure every
    // ScrollTrigger when that happens so pins start in the right place.
    let t = 0;
    let lastH = document.body.scrollHeight;
    const refresh = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    };
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastH) > 2) {
        lastH = h;
        refresh();
      }
    });
    ro.observe(document.body);
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    window.addEventListener(INTRO_EVENT, refresh);

    return () => {
      ro.disconnect();
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      window.removeEventListener(INTRO_EVENT, refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
