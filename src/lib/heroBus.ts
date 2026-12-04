"use client";

/** Tiny shared state between the hero's frame loader and the preloader. */
type Listener = (loaded: number, total: number) => void;

const listeners = new Set<Listener>();
let state = { loaded: 0, total: 1 };

export const heroBus = {
  report(loaded: number, total: number) {
    state = { loaded, total };
    listeners.forEach((l) => l(loaded, total));
  },
  get: () => state,
  subscribe(l: Listener) {
    listeners.add(l);
    l(state.loaded, state.total);
    return () => {
      listeners.delete(l);
    };
  },
};

/** Fired once the preloader has left, so the hero can play its intro. */
export const INTRO_EVENT = "mk:intro";
