"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { nav } from "@/data/site";
import { getLenis, gsap, prefersReducedMotion, scrollToHash } from "@/lib/motion";

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M16 30V10" />
      <path d="M16 18c-7 0-11-4-11-11 7 0 11 4 11 11zM16 12c0-6 3-10 11-10 0 6-4 10-11 10z" />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.9);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (firstRun.current) {
      firstRun.current = false;
      return; // don't fight the preloader's scroll lock on mount
    }
    const items = menu.querySelectorAll("[data-menu-item]");
    if (open) {
      getLenis()?.stop();
      document.documentElement.style.overflow = "hidden";
      if (!prefersReducedMotion()) gsap.fromTo(items, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.05, duration: 0.8, ease: "expo.out", delay: 0.15 });
    } else {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    const hash = e.currentTarget.getAttribute("href");
    if (!hash?.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToHash(hash), open ? 280 : 0);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div ref={progressRef} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-amber" style={{ transform: "scaleX(0)" }} aria-hidden="true" />
      <div className="px-3 pt-3 sm:px-5 md:px-[2.5vw] md:pt-4">
        <div
          className={`flex items-center justify-between rounded-full border py-2 pr-2 pl-4 transition-all duration-500 md:pl-5 ${
            solid || open ? "border-cream/10 bg-night/75 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.7)] backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" onClick={go} className="flex items-center gap-2.5 text-cream" aria-label="Makandawa — back to top">
            <Mark className="size-6 text-moss" />
            <span className="font-display text-[1.15rem] tracking-[0.04em]">Makandawa</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.slice(0, 7).map((item) => (
              <a key={item.href} href={item.href} onClick={go} className="rounded-full px-3 py-2 text-[0.86rem] font-medium text-cream/75 transition-colors hover:bg-cream/10 hover:text-cream">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="#visit" onClick={go} className="hidden rounded-full bg-moss px-5 py-2.5 text-[0.86rem] font-semibold text-night transition-colors hover:bg-cream sm:inline-flex">
              Plan a visit
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mk-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20 lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mk-menu"
        ref={menuRef}
        inert={!open}
        className={`fixed inset-0 -z-10 flex flex-col justify-between bg-night/97 px-6 pt-28 pb-10 backdrop-blur-xl transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {nav.map((item, i) => (
            <span key={item.href} className="overflow-hidden">
              <a data-menu-item href={item.href} onClick={go} className="flex items-baseline gap-4 py-1.5 font-display text-[2.1rem] leading-tight text-cream">
                <span className="label text-moss">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </span>
          ))}
        </nav>
        <p className="accent text-[1.25rem] text-sand/80">Protect the forest today, preserve life for tomorrow.</p>
      </div>
    </header>
  );
}
