import type { SVGProps } from "react";

/** Hand-drawn style botanical line art. Stroke = currentColor. */

export function Leaf(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 200" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" {...props}>
      <path data-draw d="M60 196 C60 150 58 110 60 6" />
      <path data-draw d="M60 6 C96 40 112 92 96 140 C86 170 70 186 60 196 C50 186 34 170 24 140 C8 92 24 40 60 6 Z" />
      {[40, 62, 84, 106, 128, 150].map((y, i) => (
        <g key={y}>
          <path data-draw d={`M60 ${y + 14} C${72 + i} ${y + 6} ${84 + i * 1.5} ${y - 2} ${94 - i * 2} ${y - 10}`} />
          <path data-draw d={`M60 ${y + 14} C${48 - i} ${y + 6} ${36 - i * 1.5} ${y - 2} ${26 + i * 2} ${y - 10}`} />
        </g>
      ))}
    </svg>
  );
}

export function Fern(props: SVGProps<SVGSVGElement>) {
  const leaflets = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg viewBox="0 0 160 320" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true" {...props}>
      <path data-draw d="M80 316 C78 240 70 150 92 70 C100 40 96 18 84 6" />
      {leaflets.map((i) => {
        const t = i / leaflets.length;
        const y = 300 - t * 280;
        const x = 80 + Math.sin(t * 2.2) * 10 - t * 2;
        const len = 62 * (1 - t * 0.85);
        return (
          <g key={i}>
            <path data-draw d={`M${x} ${y} q ${len * 0.5} ${-len * 0.38} ${len} ${-len * 0.22}`} />
            <path data-draw d={`M${x} ${y} q ${-len * 0.5} ${-len * 0.38} ${-len} ${-len * 0.22}`} />
          </g>
        );
      })}
    </svg>
  );
}

export function Branch(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 320 140" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true" {...props}>
      <path data-draw d="M4 120 C70 110 120 80 180 70 C230 62 270 40 316 12" />
      {[
        [50, 112, -1],
        [90, 98, 1],
        [130, 84, -1],
        [170, 72, 1],
        [210, 64, -1],
        [250, 48, 1],
        [286, 30, -1],
      ].map(([x, y, s]) => (
        <path key={x} data-draw d={`M${x} ${y} c ${8} ${-22 * s} ${30} ${-30 * s} ${44} ${-26 * s} c ${-6} ${16 * s} ${-26} ${30 * s} ${-44} ${26 * s} z`} />
      ))}
    </svg>
  );
}

/** Topographic contour lines — organic, for backgrounds. */
export function Contours(props: SVGProps<SVGSVGElement>) {
  const rings = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" {...props}>
      {rings.map((i) => {
        const r = 40 + i * 30;
        const w = 1 + i * 0.03;
        return (
          <path
            key={i}
            data-draw
            d={`M ${300 - r * w} 300 C ${300 - r * w} ${300 - r * 0.9} ${300 - r * 0.3} ${300 - r * 1.08} ${300 + r * 0.2} ${300 - r * 0.96} C ${300 + r * 0.9} ${300 - r * 0.8} ${300 + r * 1.1} ${300 - r * 0.1} ${300 + r * 0.98} ${300 + r * 0.35} C ${300 + r * 0.8} ${300 + r * 0.95} ${300 + r * 0.1} ${300 + r * 1.02} ${300 - r * 0.45} ${300 + r * 0.86} C ${300 - r * 0.95} ${300 + r * 0.7} ${300 - r * w} ${300 + r * 0.4} ${300 - r * w} 300 Z`}
          />
        );
      })}
    </svg>
  );
}

/** Small decorative divider: a stem with two leaves. */
export function Sprig(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M2 12 H62" />
      <path d="M32 12 c 4 -8 12 -10 16 -8 c -2 6 -10 9 -16 8 z" />
      <path d="M32 12 c -4 8 -12 10 -16 8 c 2 -6 10 -9 16 -8 z" />
    </svg>
  );
}

/** Generic category icons. */
export function CategoryIcon({ id, className }: { id: string; className?: string }) {
  const common = { className, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 32 32", "aria-hidden": true };
  switch (id) {
    case "birds":
      return (
        <svg {...common}>
          <path d="M4 18c5 0 8-3 10-7 2 4 5 6 9 6l5-3-2 6c-2 4-6 6-11 6-6 0-10-3-11-8z" />
          <circle cx="22" cy="14" r="0.8" fill="currentColor" />
        </svg>
      );
    case "mammals":
      return (
        <svg {...common}>
          <path d="M6 22c0-6 4-10 10-10s10 4 10 10" />
          <path d="M10 13l-2-5 5 3M22 13l2-5-5 3" />
          <path d="M6 22h20M12 26v-4M20 26v-4" />
        </svg>
      );
    case "butterflies":
      return (
        <svg {...common}>
          <path d="M16 9v16" />
          <path d="M16 13c-3-6-10-7-11-3s3 8 11 6c-6 2-8 7-5 9s5-3 5-7" />
          <path d="M16 13c3-6 10-7 11-3s-3 8-11 6c6 2 8 7 5 9s-5-3-5-7" />
        </svg>
      );
    case "reptiles":
      return (
        <svg {...common}>
          <path d="M4 18c3-4 7-5 11-3s7 2 10-2c1 4-2 8-7 8H9" />
          <path d="M9 21l-2 4M15 21l1 4M25 13l3-2" />
        </svg>
      );
    case "amphibians":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="3" />
          <circle cx="21" cy="11" r="3" />
          <path d="M6 22c2-6 18-6 20 0-3 3-17 3-20 0z" />
          <path d="M6 22l-2 4M26 22l2 4" />
        </svg>
      );
    case "fish":
      return (
        <svg {...common}>
          <path d="M4 16c4-6 12-7 18-2l6-4v12l-6-4c-6 5-14 4-18-2z" />
          <circle cx="10" cy="15" r="0.9" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M16 28V12" />
          <path d="M16 16c-6 0-10-4-10-10 6 0 10 4 10 10zM16 12c0-5 3-8 9-8 0 5-3 8-9 8z" />
        </svg>
      );
  }
}
