"use client";

import type { CSSProperties } from "react";
import { bookingEmail } from "@/data/packages";
import { project, refs } from "@/data/site";
import { scrollToHash } from "@/lib/motion";
import MeadowRiseFooter from "./MeadowRiseFooter";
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
          <div data-reveal data-delay="0.08" className="rounded-[22px] bg-forest p-6 text-cream sm:col-span-2">
            <p className="label text-moss">Research & campaign activities</p>
            <ul className="mt-4 space-y-2.5 text-[0.92rem] leading-relaxed">
              {project.activities.map((a) => (
                <li key={a} className="flex gap-2">
                  <span className="text-moss">✦</span>
                  <span className="text-cream/80">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Site footer — the Meadow Rise footer, recoloured to the Makandawa palette. */
export function Closing() {
  const mark = (
    <svg className="mrf-mark" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <circle className="mrf-draw" cx="16" cy="16" r="14.6" pathLength={1} style={{ "--d": 1250 } as CSSProperties} />
      <path className="mrf-draw" d="M16 26V11" pathLength={1} style={{ "--d": 1350 } as CSSProperties} />
      <path className="mrf-draw" d="M16 18c-5.2 0-8-3-8-8 5.2 0 8 3 8 8z" pathLength={1} style={{ "--d": 1450 } as CSSProperties} />
      <path className="mrf-draw" d="M16 13.5c0-4.4 2.4-7 7.6-7 0 4.4-2.6 7-7.6 7z" pathLength={1} style={{ "--d": 1560 } as CSSProperties} />
    </svg>
  );

  return (
    <MeadowRiseFooter
      name="Makandawa"
      brandHref="#top"
      logo={mark}
      heading={"Explore nature.\n*Discover biodiversity.*\nSupport conservation."}
      subheading="Thank you for exploring Makandawa Forest with us. Come and see it for yourself — responsibly."
      cta={{ label: "See our packages", href: "#packages" }}
      tagline="A student-built digital guide to Makandawa Forest Reserve, Kitulgala — by the Wild Escape team. Not an official Forest Department website."
      placeholder="Email me package updates"
      successMessage="Your mail app is opening — send the email to join our updates list."
      onSubscribe={(email) => {
        window.location.href = `mailto:${bookingEmail}?subject=${encodeURIComponent("Keep me updated — Wild Escape: Discover Makandawa")}&body=${encodeURIComponent(`Please add ${email} to your updates list.`)}`;
      }}
      columns={[
        {
          title: "Explore",
          links: [
            { label: "Discover", href: "#discover" },
            { label: "Biodiversity", href: "#biodiversity" },
            { label: "Experiences", href: "#experiences" },
            { label: "Gallery", href: "#gallery" },
            { label: "Visit & map", href: "#visit" },
          ],
        },
        {
          title: "Packages",
          links: [
            { label: "Camping", href: "#packages" },
            { label: "Glamping", href: "#packages" },
            { label: "Yoga & meditation", href: "#packages" },
            { label: "Group travel", href: "#packages" },
            { label: "Email us", href: `mailto:${bookingEmail}` },
          ],
        },
        {
          title: "Sources",
          links: [
            { label: "Forest Department", href: refs.forestDept.url, external: true },
            { label: "Kithulgala KBA", href: refs.kba.url, external: true },
            { label: "BirdLife IBA", href: refs.iba.url, external: true },
            { label: "IUCN Red List", href: refs.iucn.url, external: true },
            { label: "Wikipedia — Kitulgala", href: refs.wikiKitulgala.url, external: true },
            { label: "OpenStreetMap", href: refs.osm.url, external: true },
          ],
        },
      ]}
      socials={[]}
      copyright={`© 2026 Wild Escape · ${project.university}. Photos: our team, campaign footage & Wikimedia Commons.`}
      legal={[{ label: "Back to the canopy ↑", href: "#top" }]}
      preset="meadow"
      palette={{
        sky: ["#f3eedf", "#e5e4cf"],
        haze: "#dfe0cb",
        glow: "#fff1cf",
        hills: [
          ["#c9cfb3", "#b3ba9c"],
          ["#a9b88e", "#879770"],
          ["#8ea56c", "#677d4b"],
          ["#6f8d55", "#4d6a3b"],
          ["#3f6a4c", "#284a35"],
          ["#1c4837", "#102d24"],
        ],
        ground: "#091a15",
        ink: "#18251e",
        sub: "#3d4a40",
        pill: "#faf9f3",
        pillInk: "#102d24",
        text: "#f3eedf",
        muted: "#a7b88a",
        line: "rgba(243, 238, 223, 0.14)",
      }}
      seed={7}
      className="mk-footer"
      height="1040px"
      heroHeight="clamp(540px, 76svh, 760px)"
      fontFamily='"Manrope Variable", "Manrope", system-ui, sans-serif'
      serifFamily='"Cormorant Garamond", Georgia, serif'
      onNavigate={scrollToHash}
    />
  );
}
