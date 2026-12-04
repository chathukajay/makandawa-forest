"use client";

import { useEffect, useState } from "react";

/**
 * Loads the lead image of an English Wikipedia article (hosted on Wikimedia
 * Commons) in the visitor's browser. Used only until the group adds its own
 * photographs; every image is credited with a link to its source article.
 */
export type WikiImage = { src: string; large: string; page: string; title: string };

const cache = new Map<string, Promise<WikiImage | null>>();

/** Wikimedia serves a fixed set of thumbnail widths; pick from these. */
const STEPS = [330, 500, 960, 1280];

function sized(url: string, originalWidth: number, want: number) {
  const step = STEPS.find((s) => s >= want) ?? 1280;
  if (originalWidth && originalWidth <= step) return null;
  return url.replace(/\/(\d+)px-([^/]+)$/, `/${step}px-$2`);
}

export function fetchWikiImage(title: string): Promise<WikiImage | null> {
  const key = title.trim();
  const hit = cache.get(key);
  if (hit) return hit;
  const p = fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(key.replace(/ /g, "_"))}`,
    { headers: { Accept: "application/json" } },
  )
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d?.thumbnail?.source) return null;
      const ow: number = d.originalimage?.width ?? 0;
      const original: string = d.originalimage?.source ?? d.thumbnail.source;
      const small = sized(d.thumbnail.source, ow, 500) ?? original;
      const large = sized(d.thumbnail.source, ow, 1280) ?? original;
      return {
        src: small,
        large,
        page: d.content_urls?.desktop?.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(key)}`,
        title: d.title ?? key,
      } satisfies WikiImage;
    })
    .catch(() => null);
  cache.set(key, p);
  return p;
}

export function useWikiImage(title?: string, enabled = true) {
  const [img, setImg] = useState<WikiImage | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!title || !enabled) return;
    let alive = true;
    fetchWikiImage(title).then((r) => {
      if (!alive) return;
      if (r) setImg(r);
      else setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [title, enabled]);
  return { img, failed };
}
