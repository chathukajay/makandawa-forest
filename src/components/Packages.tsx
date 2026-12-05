"use client";

import { AnimatePresence, LayoutGroup, motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { addOns, bookingEmail, packages, packageTabs, services, type PackageTab, type TourPackage } from "@/data/packages";
import { getLenis } from "@/lib/motion";
import { useReveal } from "@/lib/useReveal";
import { Fern, Sprig } from "./ui/Botanical";
import { SectionHeading } from "./ui/SectionHeading";

/**
 * Packages — camping, glamping, yoga & meditation and group travel.
 * motion (motion.dev): a sliding tab indicator (shared layoutId), cards that
 * re-flow with layout animations, and an expandable card whose photo and
 * title morph into the detail view. Cards carry a cursor spotlight.
 */

const ease = [0.2, 0.7, 0.1, 1] as const;

const mailto = (p: TourPackage) =>
  `mailto:${bookingEmail}?subject=${encodeURIComponent(`Booking enquiry: ${p.name}`)}&body=${encodeURIComponent(
    `Hello Wild Escape team,\n\nI'm interested in the "${p.name}" package (${p.duration}).\n\nName:\nNumber of guests:\nPreferred dates:\n\nThank you!`,
  )}`;

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.5l3.5 3.5L16 6" />
    </svg>
  );
}

function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Packages() {
  const ref = useReveal<HTMLElement>();
  const [tab, setTab] = useState<PackageTab>("camping");
  const [open, setOpen] = useState<TourPackage | null>(null);
  const list = packages.filter((p) => p.tab === tab);
  const current = packageTabs.find((t) => t.id === tab)!;

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} id="packages" aria-labelledby="packages-title" className="relative overflow-hidden bg-paper px-5 py-24 sm:px-8 md:px-[5vw] md:py-36">
        <Fern data-draw-on-view className="pointer-events-none absolute -top-10 -right-16 hidden h-[30rem] w-auto -rotate-12 text-emerald/15 md:block" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="packages-title"
            eyebrow="Wild Escape packages · Kitulgala"
            title={
              <>
                Stay a night. <em className="accent text-emerald">Leave lighter.</em>
              </>
            }
            intro="Camping, glamping and yoga & meditation packages our team is introducing at Kitulgala — for local guests, international visitors and groups."
          />
          <p data-reveal className="max-w-xs rounded-2xl border border-earth/15 bg-cream px-4 py-3 text-[0.82rem] leading-relaxed text-ink/65">
            Introductory prices from our campaign. Final prices and dates are confirmed when you book.
          </p>
        </div>

        {/* Tabs — sliding pill shares one layoutId */}
        <LayoutGroup id="pkg-tabs">
          <div data-reveal className="no-scrollbar -mx-5 mt-12 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Package types">
            <div className="flex gap-1 rounded-full border border-ink/10 bg-cream p-1.5">
              {packageTabs.map((t) => {
                const active = t.id === tab;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={active}
                    aria-controls="package-grid"
                    onClick={() => setTab(t.id)}
                    className={`relative shrink-0 rounded-full px-4 py-2.5 text-[0.9rem] font-semibold transition-colors duration-300 sm:px-5 ${active ? "text-cream" : "text-ink/65 hover:text-ink"}`}
                  >
                    {active && <motion.span layoutId="pkg-pill" className="absolute inset-0 rounded-full bg-forest shadow-[0_10px_24px_-12px_rgba(16,45,36,0.9)]" transition={{ type: "spring", bounce: 0.18, duration: 0.6 }} />}
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </LayoutGroup>

        <AnimatePresence mode="wait">
          <motion.p
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            className="mt-5 text-[0.98rem] text-ink/65"
          >
            {current.blurb}
          </motion.p>
        </AnimatePresence>

        {/* Cards */}
        <motion.ul layout id="package-grid" role="tabpanel" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease, delay: i * 0.06 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
              >
                <PackageCard p={p} onOpen={() => setOpen(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Services & add-ons */}
        <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div data-reveal className="rounded-[26px] bg-forest p-6 text-cream md:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="label text-moss">Our services</p>
              <Sprig className="h-5 w-14 text-moss/60" />
            </div>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-3 text-[0.95rem] text-cream/85">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-moss/20 text-moss">
                    <Check className="size-3.5" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-delay="0.08" className="flex flex-col justify-between gap-6 rounded-[26px] border border-ink/10 bg-cream p-6 md:p-8">
            <div>
              <p className="label text-earth">Add-on</p>
              {addOns.map((a) => (
                <div key={a.name} className="mt-4">
                  <p className="font-display text-[1.35rem] text-ink">{a.name}</p>
                  <p className="mt-1 text-[0.95rem] text-ink/65">{a.value}</p>
                </div>
              ))}
            </div>
            <a
              href={`mailto:${bookingEmail}?subject=${encodeURIComponent("Package enquiry — Wild Escape: Discover Makandawa")}`}
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-forest py-2 pr-2 pl-5 text-[0.92rem] font-semibold text-cream transition-colors hover:bg-emerald"
            >
              Ask about a package
              <span className="grid size-9 place-items-center rounded-full bg-cream text-forest transition-transform duration-500 group-hover:rotate-45">↗</span>
            </a>
          </div>
        </div>

        <AnimatePresence>{open && <PackageDetail p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
      </section>
    </MotionConfig>
  );
}

function PackageCard({ p, onOpen }: { p: TourPackage; onOpen: () => void }) {
  return (
    <motion.article
      layoutId={`pkg-card-${p.id}`}
      onMouseMove={spotlight}
      className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-ink/8 bg-cream shadow-[0_24px_50px_-34px_rgba(16,45,36,0.55)] [--mx:50%] [--my:0%]"
    >
      {/* cursor spotlight */}
      <div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(420px_circle_at_var(--mx)_var(--my),rgba(167,184,138,0.22),transparent_45%)]" />
      <button onClick={onOpen} className="relative block aspect-[4/3] w-full overflow-hidden text-left" aria-label={`View details: ${p.name}`}>
        <motion.div layoutId={`pkg-img-${p.id}`} className="absolute inset-0">
          <Image src={p.image} alt="" fill sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-cream/90 px-2.5 py-1 text-[0.64rem] font-bold tracking-wide text-forest uppercase backdrop-blur">{p.audience}</span>
        <span className="absolute top-3 right-3 rounded-full bg-night/60 px-2.5 py-1 text-[0.64rem] font-bold tracking-wide text-cream uppercase backdrop-blur">{p.duration}</span>
        {p.illustrative && <span className="absolute bottom-2 left-3 text-[0.6rem] text-cream/70">Illustrative image</span>}
      </button>
      <div className="relative z-20 flex flex-1 flex-col p-5">
        <motion.h3 layoutId={`pkg-title-${p.id}`} className="font-display text-[1.45rem] leading-tight text-ink">
          {p.name}
        </motion.h3>
        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink/65">{p.summary}</p>
        <ul className="mt-4 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-[0.88rem] text-ink/80">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5" />
        <div className="flex items-end justify-between gap-3 border-t border-ink/10 pt-4">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-wide text-earth uppercase">{/^(LKR|USD)/.test(p.price) ? "From" : "Price"}</p>
            <p className="font-display text-[1.5rem] leading-none text-forest">{p.price}</p>
            <p className="mt-1 text-[0.72rem] text-ink/55">{p.priceNote}</p>
          </div>
          <button onClick={onOpen} className="rounded-full border border-ink/15 px-4 py-2.5 text-[0.82rem] font-semibold text-ink transition-colors hover:border-forest hover:bg-forest hover:text-cream">
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function PackageDetail({ p, onClose }: { p: TourPackage; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6" role="dialog" aria-modal="true" aria-labelledby={`pkg-detail-${p.id}`}>
      <motion.div
        className="absolute inset-0 bg-night/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        layoutId={`pkg-card-${p.id}`}
        data-lenis-prevent
        className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-y-auto rounded-t-[28px] bg-paper md:grid md:grid-cols-[1fr_1.05fr] md:overflow-hidden md:rounded-[28px]"
        transition={{ type: "spring", bounce: 0.12, duration: 0.6 }}
      >
        <motion.div layoutId={`pkg-img-${p.id}`} className="relative aspect-[4/3] w-full shrink-0 md:aspect-auto md:h-full md:min-h-[30rem]">
          <Image src={p.image} alt={p.name} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
          {p.illustrative && <span className="absolute bottom-3 left-3 rounded-full bg-night/60 px-2 py-0.5 text-[0.62rem] text-cream/80">Illustrative image</span>}
        </motion.div>
        <div className="p-6 md:max-h-[88svh] md:overflow-y-auto md:p-9" data-lenis-prevent>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-forest px-2.5 py-1 text-[0.66rem] font-bold tracking-wide text-cream uppercase">{p.audience}</span>
            <span className="rounded-full bg-sand/50 px-2.5 py-1 text-[0.66rem] font-bold tracking-wide text-earth uppercase">{p.duration}</span>
          </div>
          <motion.h3 layoutId={`pkg-title-${p.id}`} id={`pkg-detail-${p.id}`} className="mt-4 font-display text-[2rem] leading-tight text-ink md:text-[2.4rem]">
            {p.name}
          </motion.h3>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.45, ease } }} exit={{ opacity: 0 }}>
            <p className="mt-3 text-[1rem] leading-relaxed text-ink/70">{p.summary}</p>
            <p className="label mt-6 text-earth">What&apos;s included</p>
            <ul className="mt-3 space-y-2.5">
              {p.details.map((d) => (
                <li key={d} className="flex items-start gap-3 text-[0.95rem] text-ink/85">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald/15 text-emerald">
                    <Check className="size-3" />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-cream p-5">
              <div>
                <p className="text-[0.7rem] font-semibold tracking-wide text-earth uppercase">{/^(LKR|USD)/.test(p.price) ? "From" : "Price"}</p>
                <p className="font-display text-[2rem] leading-none text-forest">{p.price}</p>
                <p className="mt-1 text-[0.76rem] text-ink/55">{p.priceNote}</p>
              </div>
              <a href={mailto(p)} className="group inline-flex items-center gap-3 rounded-full bg-forest py-2 pr-2 pl-5 text-[0.9rem] font-semibold text-cream transition-colors hover:bg-emerald">
                Book this package
                <span className="grid size-9 place-items-center rounded-full bg-cream text-forest transition-transform duration-500 group-hover:rotate-45">↗</span>
              </a>
            </div>
            <p className="mt-4 text-[0.74rem] text-ink/50">Booking opens an email to our team at {bookingEmail}. Activities follow Forest Department rules and local guidance.</p>
          </motion.div>
        </div>
        <button ref={closeRef} onClick={onClose} aria-label="Close package details" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-night/70 text-xl text-cream backdrop-blur hover:bg-night">
          ×
        </button>
      </motion.div>
    </div>
  );
}
