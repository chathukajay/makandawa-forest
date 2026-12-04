"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Image from "next/image";
import { mapPoints, refs, trailSign, visit } from "@/data/site";
import { useReveal } from "@/lib/useReveal";
import { SectionHeading } from "./ui/SectionHeading";

const ForestMap = dynamic(() => import("./ForestMap"), {
  ssr: false,
  loading: () => <div className="grid size-full place-items-center bg-sand/40 text-[0.9rem] text-ink/50">Loading map…</div>,
});

const KIND_LABEL = { town: "Town", forest: "Forest (reference point)", heritage: "Heritage" };
const KIND_DOT = { town: "bg-earth", forest: "bg-emerald", heritage: "bg-amber" };

export function Visit() {
  const ref = useReveal<HTMLElement>();
  const [focus, setFocus] = useState<number | null>(null);

  return (
    <section ref={ref} id="visit" aria-labelledby="visit-title" className="relative bg-cream px-5 py-24 sm:px-8 md:px-[5vw] md:py-36">
      <SectionHeading id="visit-title" eyebrow={visit.eyebrow} title={<>Plan a <em className="accent text-emerald">responsible</em> visit</>} />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div data-reveal className="relative h-[62svh] min-h-[22rem] overflow-hidden rounded-[26px] ring-1 ring-ink/10 lg:h-[36rem]">
          <ForestMap focus={focus} onSelect={setFocus} />
        </div>
        <div className="flex flex-col gap-4">
          <ul data-reveal className="grid gap-2">
            {mapPoints.map((p, i) => (
              <li key={p.name}>
                <button
                  onClick={() => setFocus(i)}
                  aria-pressed={focus === i}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${focus === i ? "border-emerald bg-paper" : "border-ink/10 hover:border-emerald/50 hover:bg-paper"}`}
                >
                  <span className={`mt-1.5 size-3 shrink-0 rounded-full ${KIND_DOT[p.kind]}`} />
                  <span>
                    <span className="block font-display text-[1.15rem] leading-tight text-ink">{p.name}</span>
                    <span className="label mt-1 block text-[0.6rem] text-ink/50">{KIND_LABEL[p.kind]}</span>
                    <span className="mt-1.5 block text-[0.86rem] leading-relaxed text-ink/65">{p.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p data-reveal className="rounded-2xl bg-sand/35 p-4 text-[0.82rem] leading-relaxed text-ink/70">
            {visit.mapNote}
          </p>
        </div>
      </div>

      {/* Trail sign from the field visit */}
      <div data-reveal className="mt-6 grid overflow-hidden rounded-[26px] bg-forest text-cream md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[22rem]">
          <Image src={trailSign.image} alt="Makandawa Reserved Forest trail sign with routes to waterfalls, a mountain peak and the bird watching centre" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="p-6 md:p-10">
          <p className="label text-moss">Trails inside the reserve</p>
          <p className="mt-3 font-display text-[1.6rem] leading-tight md:text-[2rem]">Where the paths lead</p>
          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {trailSign.destinations.map((d) => (
              <li key={d} className="flex items-center gap-3 rounded-xl bg-cream/8 px-3.5 py-2.5 text-[0.95rem]">
                <span className="size-2 rounded-full bg-moss" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.8rem] leading-relaxed text-cream/60">{trailSign.note}</p>
        </div>
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        <div data-reveal className="rounded-[24px] bg-paper p-6 md:p-8">
          <p className="label text-emerald">Getting there</p>
          {visit.location.map((l) => (
            <p key={l} className="mt-4 text-[0.95rem] leading-relaxed text-ink/75">
              {l}
            </p>
          ))}
          <a href={refs.forestDept.url} target="_blank" rel="noreferrer" className="mt-5 inline-block text-[0.86rem] font-semibold text-emerald underline underline-offset-2">
            Forest Department of Sri Lanka ↗
          </a>
        </div>
        <div data-reveal data-delay="0.08" className="rounded-[24px] bg-forest p-6 text-cream md:p-8">
          <p className="label text-moss">Responsible visitor guidelines</p>
          <ul className="mt-4 space-y-3">
            {visit.guidelines.map((g) => (
              <li key={g} className="flex gap-3 text-[0.94rem] leading-relaxed text-cream/85">
                <span className="mt-1 text-moss">✓</span>
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal data-delay="0.16" className="rounded-[24px] border-2 border-amber/50 bg-paper p-6 md:p-8">
          <p className="label text-earth">Safety & conservation</p>
          <ul className="mt-4 space-y-3">
            {visit.safety.map((g) => (
              <li key={g} className="flex gap-3 text-[0.94rem] leading-relaxed text-ink/80">
                <span className="mt-0.5 text-amber">▲</span>
                {g}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
