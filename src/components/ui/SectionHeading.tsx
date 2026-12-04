import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p data-reveal className={`label flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${dark ? "text-moss" : "text-emerald"}`}>
        <span className={`h-px w-8 ${dark ? "bg-moss/60" : "bg-emerald/50"}`} />
        {eyebrow}
      </p>
      <h2 id={id} data-reveal data-delay="0.08" className={`mt-5 font-display text-display text-balance ${dark ? "text-cream" : "text-ink"}`}>
        {title}
      </h2>
      {intro && (
        <p data-reveal data-delay="0.16" className={`mt-6 text-lead text-pretty ${dark ? "text-cream/70" : "text-ink/70"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
