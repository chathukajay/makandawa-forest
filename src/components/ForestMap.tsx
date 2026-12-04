"use client";

import L from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { mapPoints, type MapPoint } from "@/data/site";

const COLORS: Record<MapPoint["kind"], string> = { town: "#72513b", forest: "#287653", heritage: "#e3b45a" };

function pin(kind: MapPoint["kind"], active: boolean) {
  const c = COLORS[kind];
  return L.divIcon({
    className: "mk-pin",
    iconSize: [34, 44],
    iconAnchor: [17, 42],
    popupAnchor: [0, -38],
    html: `<svg width="34" height="44" viewBox="0 0 34 44" xmlns="http://www.w3.org/2000/svg"><path d="M17 43C17 43 32 27.5 32 17A15 15 0 0 0 2 17C2 27.5 17 43 17 43Z" fill="${c}" stroke="#faf9f3" stroke-width="2.5"/><circle cx="17" cy="17" r="${active ? 6.5 : 5}" fill="#faf9f3"/></svg>`,
  });
}

function Controller({ focus, interactive }: { focus: number | null; interactive: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (focus === null) return;
    const p = mapPoints[focus];
    map.flyTo([p.lat, p.lng], 14, { duration: 1.2 });
  }, [focus, map]);
  useEffect(() => {
    if (interactive) {
      map.dragging.enable();
      map.touchZoom.enable();
    } else {
      map.dragging.disable();
      map.touchZoom.disable();
    }
  }, [interactive, map]);
  return null;
}

export default function ForestMap({ focus, onSelect }: { focus: number | null; onSelect: (i: number) => void }) {
  const touch = useMediaQuery("(pointer: coarse)");
  const [unlocked, setUnlocked] = useState(false);
  const active = !touch || unlocked;
  const bounds = useMemo(() => L.latLngBounds(mapPoints.map((p) => [p.lat, p.lng])).pad(0.6), []);

  return (
    <div className="relative size-full" data-lenis-prevent>
      <MapContainer bounds={bounds} scrollWheelZoom={false} className="size-full" attributionControl>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={18}
        />
        <Controller focus={focus} interactive={active} />
        {mapPoints.map((p, i) => (
          <Marker key={p.name} position={[p.lat, p.lng]} icon={pin(p.kind, focus === i)} eventHandlers={{ click: () => onSelect(i) }}>
            <Popup>
              <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem" }}>{p.name}</strong>
              <br />
              <span style={{ fontSize: "0.85rem" }}>{p.body}</span>
              <br />
              <a href={p.source.url} target="_blank" rel="noreferrer" style={{ fontSize: "0.75rem" }}>
                Source: {p.source.label}
              </a>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      {touch && !active && (
        <button
          onClick={() => setUnlocked(true)}
          className="absolute inset-0 z-[500] grid place-items-center bg-night/25 text-cream backdrop-blur-[1px]"
          aria-label="Activate the map to pan and zoom"
        >
          <span className="rounded-full bg-night/80 px-5 py-3 text-[0.9rem] font-semibold">Tap to explore the map</span>
        </button>
      )}
    </div>
  );
}
