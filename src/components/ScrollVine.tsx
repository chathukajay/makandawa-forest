"use client";

import { useEffect, useRef } from "react";
import { getLenis, prefersReducedMotion, ScrollTrigger } from "@/lib/motion";

/**
 * Custom scroll bar: a jungle vine down the right edge with a toque macaque
 * (Macaca sinica, endemic to Sri Lanka) that climbs down as you scroll.
 *
 * - Position: one rAF loop that runs only while the monkey is catching up to
 *   the scroll position, writing a transform (no React re-renders).
 * - Climbing: while the page is moving, CSS keyframes swap the arms hand over
 *   hand; at rest the monkey sways gently from its grip.
 * - Drag the monkey to scrub the page, click the vine to jump, and the berries
 *   mark each section (desktop). On phones it is a small, touch-through guide.
 */

const SECTIONS: [string, string][] = [
  ["top", "Canopy"],
  ["discover", "Discover"],
  ["biodiversity", "Biodiversity"],
  ["experiences", "Experiences"],
  ["packages", "Packages"],
  ["research", "Research"],
  ["conservation", "Conserve"],
  ["facts", "Did you know?"],
  ["quiz", "Quiz"],
  ["gallery", "Gallery"],
  ["visit", "Visit"],
  ["about", "About"],
];

const GRIP = 5; // px from the monkey's top to its hands on the vine (at 44px wide)

export function ScrollVine() {
  const railRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const leavesRef = useRef<SVGGElement>(null);
  const berriesRef = useRef<HTMLDivElement>(null);
  const monkeyRef = useRef<HTMLDivElement>(null);
  const hitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current!;
    const svg = svgRef.current!;
    const base = baseRef.current!;
    const fill = fillRef.current!;
    const leaves = leavesRef.current!;
    const berries = berriesRef.current!;
    const monkey = monkeyRef.current!;
    const hit = hitRef.current!;
    const reduced = prefersReducedMotion();

    let W = 1;
    let H = 1;
    let MW = 44;
    let MH = 58;
    let track = 1;
    let len = 1;
    let grip = GRIP;
    let cur = 0;
    let target = 0;
    let lastTarget = 0;
    let raf = 0;
    let idle = 0;
    let climbing = false;
    let dragging = false;
    let grabOffset = 0;

    const AMP = 5;
    const PERIOD = 170;
    const vx = (y: number) => W / 2 + Math.sin((y / PERIOD) * Math.PI * 2 + 0.6) * AMP;
    const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollPos = () => getLenis()?.scroll ?? window.scrollY;
    const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

    const placeBerries = () => {
      const max = maxScroll();
      let html = "";
      for (const [id, label] of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const y = clamp(top / max) * track + grip;
        html += `<button type="button" tabindex="-1" aria-hidden="true" class="sv-berry" data-target="${id}" data-label="${label}" style="transform:translate3d(${vx(y).toFixed(1)}px,${y.toFixed(1)}px,0)"></button>`;
      }
      berries.innerHTML = html;
    };

    const build = () => {
      W = rail.clientWidth;
      H = rail.clientHeight;
      MW = monkey.offsetWidth;
      MH = monkey.offsetHeight;
      grip = (GRIP * MW) / 44;
      track = Math.max(1, H - MH);
      let d = `M${vx(0).toFixed(1)} 0`;
      for (let y = 8; y <= H; y += 8) d += `L${vx(y).toFixed(1)} ${y}`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      base.setAttribute("d", d);
      fill.setAttribute("d", d);
      len = fill.getTotalLength() || 1;
      fill.style.strokeDasharray = `${len}`;
      let g = "";
      for (let y = 46, i = 0; y < H - 12; y += 78, i++) {
        const x = vx(y);
        const s = i % 2 ? 1 : -1;
        g += `<path class="sv-leaf" style="transform-origin:${x.toFixed(1)}px ${y}px;animation-delay:${(-i * 0.73).toFixed(2)}s" d="M${x.toFixed(1)} ${y}q${7 * s} -9 ${16 * s} -5q${-6 * s} 9 ${-16 * s} 5z"/>`;
      }
      leaves.innerHTML = g;
      placeBerries();
      render(true);
    };

    const render = (snap = false) => {
      raf = 0;
      target = clamp(scrollPos() / maxScroll());
      cur = snap || reduced || dragging ? target : cur + (target - cur) * 0.22;
      if (Math.abs(target - cur) < 0.0003) cur = target;

      const y = cur * track;
      const x = vx(y + grip) - MW / 2;
      monkey.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      fill.style.strokeDashoffset = `${(len * (1 - (y + grip) / H)).toFixed(1)}`;

      // Hand-over-hand while the page moves; settle into a sway when it stops.
      if (Math.abs(target - lastTarget) > 0.00015) {
        if (!climbing) {
          climbing = true;
          monkey.classList.add("sv-climbing");
        }
        window.clearTimeout(idle);
        idle = window.setTimeout(() => {
          climbing = false;
          monkey.classList.remove("sv-climbing");
        }, 180);
        monkey.classList.toggle("sv-up", target < lastTarget);
      }
      lastTarget = target;

      if (cur !== target) raf = requestAnimationFrame(() => render());
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(() => render());
    };

    // Drag the monkey to scrub the page.
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      grabOffset = e.clientY - monkey.getBoundingClientRect().top;
      monkey.setPointerCapture(e.pointerId);
      rail.classList.add("sv-dragging");
      e.preventDefault();
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const r = rail.getBoundingClientRect();
      const p = clamp((e.clientY - r.top - grabOffset) / track);
      const top = p * maxScroll();
      const l = getLenis();
      if (l) l.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo(0, top);
      wake();
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      rail.classList.remove("sv-dragging");
      if (monkey.hasPointerCapture(e.pointerId)) monkey.releasePointerCapture(e.pointerId);
    };

    const goTo = (top: number) => {
      const l = getLenis();
      if (l) l.scrollTo(top, { duration: 1.4 });
      else window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    };
    // Click the vine to jump there.
    const onHit = (e: PointerEvent) => {
      const r = rail.getBoundingClientRect();
      goTo(clamp((e.clientY - r.top - MH / 2) / track) * maxScroll());
    };
    // Click a berry to go to its section.
    const onBerry = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-target]");
      if (!b) return;
      const el = document.getElementById(b.dataset.target!);
      if (el) goTo(el.getBoundingClientRect().top + window.scrollY - 8);
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(rail);
    ro.observe(document.body);
    window.addEventListener("scroll", wake, { passive: true });
    ScrollTrigger.addEventListener("refresh", build);
    monkey.addEventListener("pointerdown", onDown);
    monkey.addEventListener("pointermove", onMove);
    monkey.addEventListener("pointerup", onUp);
    monkey.addEventListener("pointercancel", onUp);
    hit.addEventListener("pointerdown", onHit);
    berries.addEventListener("click", onBerry);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      ro.disconnect();
      window.removeEventListener("scroll", wake);
      ScrollTrigger.removeEventListener("refresh", build);
      monkey.removeEventListener("pointerdown", onDown);
      monkey.removeEventListener("pointermove", onMove);
      monkey.removeEventListener("pointerup", onUp);
      monkey.removeEventListener("pointercancel", onUp);
      hit.removeEventListener("pointerdown", onHit);
      berries.removeEventListener("click", onBerry);
    };
  }, []);

  return (
    <div ref={railRef} className="sv-rail" aria-hidden="true">
      <svg ref={svgRef} className="sv-vine">
        <path ref={baseRef} className="sv-vine-base" />
        <path ref={fillRef} className="sv-vine-fill" />
        <g ref={leavesRef} />
      </svg>
      <div ref={hitRef} className="sv-hit" />
      <div ref={berriesRef} className="sv-berries" />

      <div ref={monkeyRef} className="sv-monkey" title="Drag me to scroll">
        <svg viewBox="0 0 48 64" className="size-full overflow-visible">
          <g className="sv-swing">
            {/* tail curled round the vine */}
            <path className="sv-tail" d="M27 47C39 51 44 41 40 34C37 29 31 31.5 33 35.5" fill="none" stroke="#a06c3c" strokeWidth="2.6" strokeLinecap="round" />
            {/* legs */}
            <path className="sv-leg sv-leg-l" d="M20 47C14 51 14 57 19 59" fill="none" stroke="#a06c3c" strokeWidth="4" strokeLinecap="round" />
            <path className="sv-leg sv-leg-r" d="M28 47C34 51 34 57 29 59" fill="none" stroke="#a06c3c" strokeWidth="4" strokeLinecap="round" />
            {/* body */}
            <ellipse cx="24" cy="40" rx="8.2" ry="10" fill="#b07a46" />
            <ellipse cx="24" cy="42.5" rx="4.6" ry="6.4" fill="#e3c597" />
            {/* arms reaching up to the vine */}
            <g className="sv-arm sv-arm-l">
              <path d="M19 31C15 22 17 11 22 5.5" fill="none" stroke="#a06c3c" strokeWidth="4" strokeLinecap="round" />
              <circle cx="22" cy="5" r="2.7" fill="#e9caa0" />
            </g>
            <g className="sv-arm sv-arm-r">
              <path d="M29 31C33 22 31 11 26 5.5" fill="none" stroke="#a06c3c" strokeWidth="4" strokeLinecap="round" />
              <circle cx="26" cy="5" r="2.7" fill="#e9caa0" />
            </g>
            {/* head */}
            <circle cx="16.4" cy="24.5" r="3" fill="#a06c3c" />
            <circle cx="31.6" cy="24.5" r="3" fill="#a06c3c" />
            <circle cx="16.4" cy="24.5" r="1.4" fill="#e9caa0" />
            <circle cx="31.6" cy="24.5" r="1.4" fill="#e9caa0" />
            <circle cx="24" cy="25" r="8.2" fill="#b07a46" />
            {/* the "toque": a whorl of hair like a cap */}
            <path d="M16.6 21.5C18.6 15 29.4 15 31.4 21.5C28 18.4 26 20.6 24 18.6C22 20.6 20 18.4 16.6 21.5Z" fill="#7a5230" />
            <ellipse cx="24" cy="27.6" rx="5.7" ry="5" fill="#f0d9b5" />
            <g className="sv-eyes">
              <circle cx="21.8" cy="26.3" r="1.05" fill="#18251e" />
              <circle cx="26.2" cy="26.3" r="1.05" fill="#18251e" />
            </g>
            <path d="M22.5 29.7q1.5 1.1 3 0" fill="none" stroke="#18251e" strokeWidth="0.8" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
