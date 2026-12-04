"use client";

import { useGSAP } from "@gsap/react";
import { animate, stagger, svg } from "animejs";
import { useRef } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger } from "./motion";

/**
 * Section-level motion, scoped to the returned ref:
 *  - [data-reveal]        fades/slides in on enter (GSAP + ScrollTrigger)
 *  - [data-reveal-img]    photo reveals through a clip-path mask
 *  - [data-parallax=n]    drifts n% of its height while the section scrolls
 *  - svg[data-draw-on-view] [data-draw] paths draw themselves (anime.js)
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      if (prefersReducedMotion()) return;

      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
        const delay = Number(el.dataset.delay ?? 0);
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            delay,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-img]", root).forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 12% 18% 12% round 28px)", scale: 1.08 },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            scale: 1,
            duration: 1.5,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((el) => {
        const amt = Number(el.dataset.parallax ?? 10);
        gsap.fromTo(
          el,
          { yPercent: -amt / 2 },
          {
            yPercent: amt / 2,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // anime.js — botanical line drawing when the SVG enters the viewport.
      gsap.utils.toArray<SVGSVGElement>("svg[data-draw-on-view]", root).forEach((el) => {
        const paths = el.querySelectorAll("[data-draw]");
        if (!paths.length) return;
        const drawables = svg.createDrawable(paths);
        animate(drawables, { draw: "0 0", duration: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            animate(drawables, {
              draw: ["0 0", "0 1"],
              duration: 2200,
              delay: stagger(45),
              ease: "inOutQuad",
            }),
        });
      });
    },
    { scope: ref },
  );

  return ref;
}
