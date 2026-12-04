"use client";

import { useState } from "react";
import { useWikiImage } from "@/lib/wiki";
import { CategoryIcon } from "./ui/Botanical";

/**
 * Shows the group's own photo when set; otherwise the Wikipedia article's lead
 * image (Wikimedia Commons) with a credit link; otherwise an illustrated tile.
 */
export function SpeciesPhoto({
  photo,
  wiki,
  alt,
  category,
  large = false,
  className = "",
  showCredit = true,
}: {
  photo?: string;
  wiki?: string;
  alt: string;
  category: string;
  large?: boolean;
  className?: string;
  showCredit?: boolean;
}) {
  const { img, failed } = useWikiImage(photo ? undefined : wiki);
  const [broken, setBroken] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const src = photo ?? (img ? (large ? img.large : img.src) : undefined);

  return (
    <div className={`relative overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#287653,#102d24_70%)] ${className}`}>
      {(!src || broken) && (
        <div className="absolute inset-0 grid place-items-center text-moss/60">
          <CategoryIcon id={category} className={large ? "size-24" : "size-14"} />
          {(failed || broken || (!wiki && !photo)) && (
            <span className="label absolute bottom-3 text-[0.58rem] text-cream/50">Photo to be added</span>
          )}
        </div>
      )}
      {src && !broken && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setBroken(true)}
          className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {showCredit && img && !photo && !broken && (
        <a
          href={img.page}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="absolute right-2 bottom-2 z-10 rounded-full bg-night/60 px-2 py-0.5 text-[0.6rem] text-cream/80 backdrop-blur hover:text-cream"
        >
          Photo: Wikimedia
        </a>
      )}
    </div>
  );
}
