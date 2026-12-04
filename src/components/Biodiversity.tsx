"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { categories, species, type Category, type Evidence, type Species } from "@/data/species";
import { getLenis, gsap, prefersReducedMotion } from "@/lib/motion";
import { useReveal } from "@/lib/useReveal";
import { SpeciesPhoto } from "./SpeciesPhoto";
import { CategoryIcon, Fern } from "./ui/Botanical";
import { SectionHeading } from "./ui/SectionHeading";

export const evidenceMeta: Record<Evidence, { label: string; short: string; dot: string; chip: string }> = {
  reported: {
    label: "Reported at Makandawa / Kitulgala by the cited sources",
    short: "Reported here",
    dot: "bg-emerald",
    chip: "bg-emerald text-cream",
  },
  regional: {
    label: "Sri Lankan wet-zone species — not yet confirmed at Makandawa",
    short: "Wider region",
    dot: "bg-amber",
    chip: "bg-amber text-night",
  },
  placeholder: {
    label: "A slot for our group's own verified record",
    short: "Your record",
    dot: "border border-dashed border-ink/40",
    chip: "border border-dashed border-cream/60 text-cream",
  },
};

const FLORA_TAGS = ["Endemic plants", "Medicinal plants", "Rare species", "Important trees", "Useful plants"];

export function Biodiversity() {
  const ref = useReveal<HTMLElement>();
  const gridRef = useRef<HTMLUListElement>(null);
  const [cat, setCat] = useState<Category>("birds");
  const [tag, setTag] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const list = useMemo(
    () => species.filter((s) => s.category === cat && (!tag || s.tags?.includes(tag))),
    [cat, tag],
  );
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, species.filter((s) => s.category === c.id).length])), []);
  const current = categories.find((c) => c.id === cat)!;
  const openIndex = list.findIndex((s) => s.id === openId);

  useEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { autoAlpha: 0, y: 40, scale: 0.97 },
      { autoAlpha: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.8, ease: "expo.out" },
    );
  }, [cat, tag]);

  return (
    <section ref={ref} id="biodiversity" aria-labelledby="bio-title" className="relative overflow-hidden bg-paper px-5 py-24 sm:px-8 md:px-[5vw] md:py-36">
      <Fern data-draw-on-view className="pointer-events-none absolute -right-16 top-10 hidden h-[34rem] w-auto rotate-12 text-emerald/15 md:block" />

      <SectionHeading
        id="bio-title"
        eyebrow="02 — Biodiversity explorer"
        title={
          <>
            Meet the residents of the <em className="accent text-emerald">rainforest</em>
          </>
        }
        intro="Tap a group, then a species to open its profile. Every species is labelled by how sure we are that it lives at Makandawa — we never present a Sri Lankan species as a forest resident without a source."
      />

      {/* Evidence legend */}
      <ul data-reveal className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.82rem] text-ink/70" aria-label="Evidence legend">
        {(Object.keys(evidenceMeta) as Evidence[]).map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className={`size-2.5 rounded-full ${evidenceMeta[k].dot}`} />
            <span>
              <strong className="font-semibold text-ink">{evidenceMeta[k].short}</strong> — {evidenceMeta[k].label}
            </span>
          </li>
        ))}
      </ul>

      {/* Category tabs */}
      <div data-reveal className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Species groups">
        {categories.map((c) => {
          const active = c.id === cat;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={active}
              aria-controls="species-grid"
              onClick={() => {
                setCat(c.id);
                setTag(null);
              }}
              className={`flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-[0.92rem] font-semibold transition-all duration-300 ${
                active ? "border-forest bg-forest text-cream shadow-[0_14px_30px_-16px_rgba(16,45,36,0.8)]" : "border-ink/12 bg-cream text-ink/75 hover:border-forest/40 hover:text-ink"
              }`}
            >
              <CategoryIcon id={c.id} className="size-5" />
              {c.label}
              <span className={`rounded-full px-1.5 text-[0.7rem] ${active ? "bg-cream/15" : "bg-ink/5"}`}>{counts[c.id]}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xl text-[0.98rem] text-ink/65">{current.blurb}</p>
        {cat === "flora" && (
          <div className="flex flex-wrap gap-2" aria-label="Plant filters">
            {FLORA_TAGS.map((t) => (
              <button
                key={t}
                onClick={() => setTag(tag === t ? null : t)}
                aria-pressed={tag === t}
                className={`rounded-full px-3 py-1.5 text-[0.78rem] font-semibold transition-colors ${tag === t ? "bg-emerald text-cream" : "bg-sand/40 text-ink/70 hover:bg-sand/70"}`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <ul ref={gridRef} id="species-grid" role="tabpanel" className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {list.map((s, i) => (
          <li key={s.id} className={i === 0 && list.length > 4 ? "col-span-2 row-span-2" : ""}>
            <SpeciesCard s={s} big={i === 0 && list.length > 4} onOpen={() => setOpenId(s.id)} />
          </li>
        ))}
        {list.length === 0 && <li className="col-span-full rounded-2xl border border-dashed border-ink/20 p-10 text-center text-ink/60">No species in this filter yet — add one in src/data/species.ts.</li>}
      </ul>

      {openIndex >= 0 && (
        <SpeciesModal
          s={list[openIndex]}
          onClose={() => setOpenId(null)}
          onPrev={() => setOpenId(list[(openIndex - 1 + list.length) % list.length].id)}
          onNext={() => setOpenId(list[(openIndex + 1) % list.length].id)}
        />
      )}
    </section>
  );
}

function SpeciesCard({ s, big, onOpen }: { s: Species; big: boolean; onOpen: () => void }) {
  const ev = evidenceMeta[s.evidence];
  const placeholder = s.evidence === "placeholder";
  return (
    <button
      onClick={onOpen}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[22px] text-left transition-transform duration-500 hover:-translate-y-1 ${
        placeholder ? "border-2 border-dashed border-ink/15 bg-cream" : "bg-forest shadow-[0_24px_50px_-30px_rgba(9,26,21,0.7)]"
      }`}
    >
      <SpeciesPhoto
        photo={s.photo}
        wiki={s.wiki}
        alt={`${s.common} (${s.scientific})`}
        category={s.category}
        showCredit={false}
        className={`${big ? "aspect-square sm:aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[4/5]"} w-full transition-transform duration-[1.2s] group-hover:scale-[1.04]`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
        <span className={`rounded-full px-2 py-0.5 text-[0.62rem] font-bold tracking-wide uppercase ${ev.chip}`}>{ev.short}</span>
        {s.endemic && <span className="rounded-full bg-cream/90 px-2 py-0.5 text-[0.62rem] font-bold tracking-wide text-forest uppercase">Endemic</span>}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-3.5 md:p-5">
        <p className={`font-display leading-tight text-cream ${big ? "text-[1.5rem] md:text-[2.2rem]" : "text-[1.05rem] md:text-[1.25rem]"}`}>{s.common}</p>
        <p className="accent mt-0.5 text-[0.95rem] text-sand/90 md:text-[1.05rem]">{s.scientific}</p>
        {big && <p className="mt-3 line-clamp-2 hidden max-w-md text-[0.9rem] text-cream/75 sm:block">{s.description}</p>}
        <span className="mt-3 inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-moss opacity-90 transition-transform duration-500 group-hover:translate-x-1">
          View profile →
        </span>
      </div>
    </button>
  );
}

function SpeciesModal({ s, onClose, onPrev, onNext }: { s: Species; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const ev = evidenceMeta[s.evidence];

  useEffect(() => {
    getLenis()?.stop();
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    if (!prefersReducedMotion() && panelRef.current) gsap.fromTo(panelRef.current, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out" });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      prevFocus?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows: [string, string][] = [
    ["Habitat", s.habitat],
    ["Ecological importance", s.importance],
    ["Endemic to Sri Lanka", s.endemic === null ? "To be verified" : s.endemic ? "Yes" : "No"],
    ["Conservation status", s.status],
    ["Evidence", ev.label],
  ];

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-night/70 backdrop-blur-sm md:items-center md:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="species-title">
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-y-auto md:grid rounded-t-[28px] bg-paper md:grid-cols-[1fr_1.1fr] md:overflow-hidden md:rounded-[28px]"
      >
        <SpeciesPhoto key={s.id} photo={s.photo} wiki={s.wiki} alt={`${s.common} (${s.scientific})`} category={s.category} large className="aspect-[4/3] w-full shrink-0 md:aspect-auto md:h-full md:min-h-[34rem]" />
        <div className="p-6 md:max-h-[88svh] md:overflow-y-auto md:p-10" data-lenis-prevent>
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-full px-2.5 py-1 text-[0.66rem] font-bold tracking-wide uppercase ${s.evidence === "placeholder" ? "border border-dashed border-ink/40 text-ink" : ev.chip}`}>{ev.short}</span>
            {s.endemic && <span className="rounded-full bg-forest px-2.5 py-1 text-[0.66rem] font-bold tracking-wide text-cream uppercase">Endemic</span>}
            <span className="rounded-full bg-sand/50 px-2.5 py-1 text-[0.66rem] font-bold tracking-wide text-earth uppercase">{s.category}</span>
          </div>
          <h3 id="species-title" className="mt-4 font-display text-[2rem] leading-tight text-ink md:text-[2.6rem]">
            {s.common}
          </h3>
          <p className="accent text-[1.25rem] text-emerald">{s.scientific}</p>
          <p className="mt-5 text-[1rem] leading-relaxed text-ink/75">{s.description}</p>

          {s.facts.length > 0 && (
            <div className="mt-6 rounded-2xl bg-cream p-5">
              <p className="label text-earth">Interesting facts</p>
              <ul className="mt-3 space-y-2">
                {s.facts.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.94rem] text-ink/80">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]">
                <dt className="text-[0.8rem] font-semibold text-ink/55">{k}</dt>
                <dd className="text-[0.94rem] text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          {s.sources.length > 0 && (
            <div className="mt-6">
              <p className="label text-earth">Sources</p>
              <ul className="mt-2 space-y-1">
                {s.sources.map((r) => (
                  <li key={r.url}>
                    {r.url.startsWith("#") ? (
                      <span className="text-[0.86rem] text-ink/70">{r.label}</span>
                    ) : (
                      <a href={r.url} target="_blank" rel="noreferrer" className="text-[0.86rem] text-emerald underline decoration-emerald/30 underline-offset-2 hover:decoration-emerald">
                        {r.label} ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {s.photo && <p className="mt-4 text-[0.74rem] text-ink/45">Photo collected by our campaign group — photographer credit to be added.</p>}
          {!s.photo && s.wiki && <p className="mt-4 text-[0.74rem] text-ink/45">Placeholder photo from Wikipedia / Wikimedia Commons until our group&apos;s own photograph is added.</p>}

          <div className="sticky bottom-0 -mx-6 mt-8 flex items-center justify-between gap-2 bg-paper/95 px-6 py-3 backdrop-blur md:-mx-10 md:px-10">
            <button onClick={onPrev} className="rounded-full border border-ink/15 px-4 py-2.5 text-[0.85rem] font-semibold hover:bg-ink hover:text-cream">
              ← Prev
            </button>
            <button onClick={onNext} className="rounded-full border border-ink/15 px-4 py-2.5 text-[0.85rem] font-semibold hover:bg-ink hover:text-cream">
              Next →
            </button>
          </div>
        </div>
        <button ref={closeRef} onClick={onClose} aria-label="Close profile" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-night/70 text-xl text-cream backdrop-blur hover:bg-night">
          ×
        </button>
      </div>
    </div>
  );
}
