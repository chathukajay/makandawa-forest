"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

/** The page's single Lenis instance (null on reduced motion). */
let lenisRef: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenisRef = l;
};
export const getLenis = () => lenisRef;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isMobileViewport = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

/** Smooth-scroll to an in-page anchor such as "#biodiversity". */
export function scrollToHash(hash: string) {
  const target = hash === "#top" ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  const l = getLenis();
  if (l) {
    l.scrollTo(target, { duration: 1.6, offset: hash === "#top" ? 0 : -8 });
  } else if (typeof target === "number") {
    window.scrollTo({ top: 0 });
  } else {
    target.scrollIntoView();
  }
  history.replaceState(null, "", hash === "#top" ? " " : hash);
}
