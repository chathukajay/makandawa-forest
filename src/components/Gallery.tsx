"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, type GalleryItem } from "@/data/site";
import { getLenis, gsap, prefersReducedMotion } from "@/lib/motion";
import { useReveal } from "@/lib/useReveal";
import { useWikiImage } from "@/lib/wiki";
import { SectionHeading } from "./ui/SectionHeading";

const TAGS = ["All", "Scenery", "River", "Wildlife", "Flora", "Heritage"] as const;

function useItemImage(item: GalleryItem, large = false) {
  const { img, failed } = useWikiImage(item.src ? undefined : item.wiki);
  const src = item.src ?? (img ? (large ? img.large : img.src) : undefined);
  return { src, credit: item.src ? null : img, failed };
}

export function Gallery() {
  const ref = useReveal<HTMLElement>();
  const gridRef = useRef<HTMLUListElement>(null);
  const [tag, setTag] = useState<(typeof TAGS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = gallery.filter((g) => tag === "All" || g.tag === tag);

  useEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return;
    gsap.fromTo(gridRef.current.children, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.8, ease: "expo.out" });
  }, [tag]);

  return (
    <section ref={ref} id="gallery" aria-labelledby="gallery-title" className="relative bg-night px-5 py-24 text-cream sm:px-8 md:px-[5vw] md:py-32">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading id="gallery-title" tone="dark" eyebrow="Gallery & visual stories" title={<>Moments from the <em className="accent text-moss">wet zone</em></>} />
        <div data-reveal className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter photos">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`shrink-0 rounded-full px-4 py-2 text-[0.85rem] font-semibold transition-colors ${tag === t ? "bg-cream text-night" : "bg-cream/8 text-cream/70 hover:bg-cream/15"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <ul ref={gridRef} className="mt-12 columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {items.map((g, k) => (
          <li key={g.title} className="mb-3 break-inside-avoid md:mb-4">
            <Thumb item={g} tall={k % 3 === 1} onOpen={() => setOpen(k)} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[0.8rem] text-cream/45">
        Add your group&apos;s photographs to <code className="text-cream/70">public/images/gallery/</code> and list them in <code className="text-cream/70">src/data/site.ts</code>. Wildlife and heritage images are loaded from Wikipedia / Wikimedia Commons and credited in the viewer.
      </p>

      {open !== null && <Lightbox items={items} index={open} setIndex={setOpen} />}
    </section>
  );
}

function Thumb({ item, tall, onOpen }: { item: GalleryItem; tall: boolean; onOpen: () => void }) {
  const { src } = useItemImage(item);
  const [loaded, setLoaded] = useState(false);
  return (
    <button onClick={onOpen} className="group relative block w-full overflow-hidden rounded-[18px] bg-deep text-left" aria-label={`Open photo: ${item.title}`}>
      <div className={`relative w-full ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 size-full object-cover transition-[transform,opacity] duration-[1.2s] group-hover:scale-[1.06] ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-transparent opacity-80 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-3 md:translate-y-2 md:p-4 md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
        <p className="label text-[0.58rem] text-moss">{item.tag}</p>
        <p className="mt-1 font-display text-[1.05rem] leading-tight">{item.title}</p>
      </div>
    </button>
  );
}

function Lightbox({ items, index, setIndex }: { items: GalleryItem[]; index: number; setIndex: (i: number | null) => void }) {
  const item = items[index];
  const { src, credit } = useItemImage(item, true);
  const startX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prev = useCallback(() => setIndex((index - 1 + items.length) % items.length), [index, items.length, setIndex]);
  const next = useCallback(() => setIndex((index + 1) % items.length), [index, items.length, setIndex]);

  useEffect(() => {
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
    };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, setIndex]);

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col bg-night/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        startX.current = null;
      }}
    >
      <div className="flex items-center justify-between p-4 md:p-6">
        <p className="label text-cream/60">
          {index + 1} / {items.length}
        </p>
        <button ref={closeRef} onClick={() => setIndex(null)} aria-label="Close" className="grid size-11 place-items-center rounded-full bg-cream/10 text-2xl text-cream hover:bg-cream/20">
          ×
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={() => setIndex(null)}>
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={item.title} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl" />
        )}
        <button onClick={(e) => (e.stopPropagation(), prev())} aria-label="Previous photo" className="absolute left-2 hidden size-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 md:left-6 md:grid">
          ←
        </button>
        <button onClick={(e) => (e.stopPropagation(), next())} aria-label="Next photo" className="absolute right-2 hidden size-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 md:right-6 md:grid">
          →
        </button>
      </div>
      <div className="mx-auto w-full max-w-3xl p-5 text-center md:p-8">
        <p className="font-display text-[1.5rem] text-cream">{item.title}</p>
        <p className="mt-2 text-[0.95rem] text-cream/70">{item.caption}</p>
        {credit && (
          <a href={credit.page} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[0.78rem] text-moss underline underline-offset-2">
            Photo via Wikipedia / Wikimedia Commons — see licence ↗
          </a>
        )}
        <div className="mt-4 flex justify-center gap-3 md:hidden">
          <button onClick={prev} className="rounded-full bg-cream/10 px-5 py-2.5 text-cream">
            ← Prev
          </button>
          <button onClick={next} className="rounded-full bg-cream/10 px-5 py-2.5 text-cream">
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
