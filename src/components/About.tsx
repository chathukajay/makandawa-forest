"use client";

import { project, refs } from "@/data/site";
import { useReveal } from "@/lib/useReveal";
import { Leaf } from "./ui/Botanical";

const isEdit = (s: string) => s.startsWith("[EDIT]");

function Value({ v }: { v: string }) {
  return isEdit(v) ? (
    <span className="rounded-md border border-dashed border-earth/40 bg-cream px-2 py-0.5 text-earth/80">{v.replace("[EDIT] ", "")}</span>
  ) : (
    <span>{v}</span>
  );
}

export function About() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-[#e9dfc6] px-5 py-24 sm:px-8 md:px-[5vw] md:py-32">
      <Leaf className="pointer-events-none absolute -right-10 -bottom-10 h-[26rem] w-auto rotate-[30deg] text-earth/10" />
      <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p data-reveal className="label flex items-center gap-3 text-earth">
            <span className="h-px w-8 bg-earth/50" />
            {project.eyebrow}
          </p>
          <h2 id="about-title" data-reveal className="mt-5 font-display text-display text-ink text-balance">
            Wild Escape: <em className="accent text-emerald">Discover Makandawa</em>
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-lead text-ink/72">
            {project.body}
          </p>
          <dl data-reveal className="mt-8 grid gap-3 text-[0.95rem]">
            {[
              ["University", project.university],
              ["Faculty", project.faculty],
              ["Module", project.module],
              ["Group", project.group],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 border-b border-ink/10 pb-3">
                <dt className="font-semibold text-ink/55">{k}</dt>
                <dd className="text-ink">
                  <Value v={v} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div data-reveal className="rounded-[22px] bg-paper p-6 sm:col-span-2">
            <p className="label text-emerald">Team</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-[0.92rem]">
              {project.students.map((s) => (
                <li key={s}>
                  <Value v={s} />
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="rounded-[22px] bg-paper p-6">
            <p className="label text-emerald">Objectives</p>
            <ul className="mt-4 space-y-2.5 text-[0.92rem] leading-relaxed text-ink/80">
              {project.objectives.map((o) => (
                <li key={o} className="flex gap-2">
                  <span className="text-emerald">→</span>
                  <Value v={o} />
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-delay="0.08" className="rounded-[22px] bg-forest p-6 text-cream">
            <p className="label text-moss">Research & campaign activities</p>
            <ul className="mt-4 space-y-2.5 text-[0.92rem] leading-relaxed">
              {project.activities.map((a) => (
                <li key={a} className="flex gap-2">
                  <span className="text-moss">✦</span>
                  <span className="text-cream/80">{a.replace("[EDIT] ", "")}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.72rem] text-cream/45">Placeholders — edit in src/data/site.ts</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  const ref = useReveal<HTMLElement>();
  const all = Object.values(refs);
  return (
    <>
      <section ref={ref} aria-label="Closing message" className="relative grid min-h-[90svh] place-items-center overflow-hidden bg-night px-5 py-28 text-center text-cream">
        <video className="absolute inset-0 size-full object-cover opacity-55" src="/media/river-loop.mp4" poster="/media/poster.jpg" autoPlay muted loop playsInline preload="none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(9,26,21,0.35),rgba(9,26,21,0.92))]" />
        <div className="relative">
          <p data-reveal className="label text-moss">Thank you for exploring</p>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,8vw,7.5rem)] leading-[0.98] font-medium uppercase">
            {project.closing.map((l, i) => (
              <span key={l} data-reveal data-delay={i * 0.12} className={`block ${i === 1 ? "accent normal-case text-moss" : ""}`}>
                {l}
              </span>
            ))}
          </h2>
          <a data-reveal href="#top" className="mt-12 inline-flex items-center gap-3 rounded-full bg-cream py-2 pr-2 pl-6 text-[0.95rem] font-semibold text-night hover:bg-moss">
            Back to the canopy
            <span className="grid size-10 place-items-center rounded-full bg-night text-cream">↑</span>
          </a>
        </div>
      </section>

      <footer className="bg-night px-5 pt-16 pb-10 text-cream/70 sm:px-8 md:px-[5vw]">
        <div className="grid gap-10 border-t border-cream/10 pt-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="font-display text-[1.6rem] text-cream">Makandawa</p>
            <p className="mt-2 max-w-sm text-[0.9rem] leading-relaxed">
              A digital rainforest guide by students of {project.university} for the Wild Escape: Discover Makandawa campaign. Not an official Forest Department website.
            </p>
            <p className="accent mt-6 text-[1.2rem] text-sand">Protect the forest today, preserve life for tomorrow.</p>
          </div>
          <div>
            <p className="label text-moss">References & credits</p>
            <ul className="mt-4 grid gap-x-8 gap-y-2 text-[0.82rem] sm:grid-cols-2">
              {all.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noreferrer" className="hover:text-cream">
                    {r.label} ↗
                  </a>
                </li>
              ))}
              <li>Placeholder species & heritage photos: Wikipedia / Wikimedia Commons (credited in the viewers).</li>
              <li>Aerial river footage: our campaign video.</li>
              <li>Field photographs: our group&apos;s visit to Makandawa. Some wildlife photos were collected online by our group — photographer credits to be added.</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 text-[0.75rem] text-cream/40 sm:flex-row sm:justify-between">
          <span>© 2026 Wild Escape · {project.university}</span>
          <span>Information compiled from the sources above — please report corrections to our group.</span>
        </div>
      </footer>
    </>
  );
}
