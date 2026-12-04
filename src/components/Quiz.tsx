"use client";

import { animate } from "animejs";
import { useEffect, useRef, useState } from "react";
import { quiz } from "@/data/site";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { useReveal } from "@/lib/useReveal";
import { Contours } from "./ui/Botanical";

const LETTERS = ["A", "B", "C", "D"];

function message(score: number, total: number) {
  const r = score / total;
  if (r === 1) return { title: "Forest guardian!", body: "A perfect score — you know Makandawa like a local naturalist." };
  if (r >= 0.75) return { title: "Rainforest ranger", body: "Excellent! You're ready to explore Makandawa responsibly." };
  if (r >= 0.5) return { title: "Trail explorer", body: "Good effort — scroll back through the site and try again for a higher score." };
  return { title: "Seedling", body: "Every expert starts somewhere. Explore the biodiversity section and give it another go!" };
}

export function Quiz() {
  const ref = useReveal<HTMLElement>();
  const cardRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const done = i >= quiz.length;
  const q = quiz[Math.min(i, quiz.length - 1)];

  useEffect(() => {
    if (!cardRef.current || prefersReducedMotion()) return;
    gsap.fromTo(cardRef.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" });
  }, [i]);

  // Leaf burst on completion (anime.js).
  useEffect(() => {
    if (!done || !burstRef.current || prefersReducedMotion() || score / quiz.length < 0.5) return;
    const leaves = burstRef.current.querySelectorAll<HTMLElement>("span");
    animate(leaves, {
      x: () => (Math.random() - 0.5) * 520,
      y: () => -120 - Math.random() * 260,
      rotate: () => (Math.random() - 0.5) * 720,
      opacity: [{ to: 1, duration: 120 }, { to: 0, delay: 900, duration: 700 }],
      scale: [0.4, 1.1],
      duration: 1800,
      ease: "outCubic",
    });
  }, [done, score]);

  const choose = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const ok = k === q.answer;
    if (ok) setScore((s) => s + 1);
    setAnswers((a) => [...a, ok]);
  };
  const next = () => {
    setPicked(null);
    setI((n) => n + 1);
  };
  const restart = () => {
    setI(0);
    setPicked(null);
    setScore(0);
    setAnswers([]);
  };

  const m = message(score, quiz.length);

  return (
    <section ref={ref} id="quiz" aria-labelledby="quiz-title" className="relative overflow-hidden bg-canopy px-5 py-24 text-cream sm:px-8 md:px-[5vw] md:py-32">
      <Contours className="pointer-events-none absolute -top-40 -right-52 size-[46rem] text-moss/15" />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p data-reveal className="label flex items-center gap-3 text-moss">
            <span className="h-px w-8 bg-moss/60" />
            07 — Wildlife quiz
          </p>
          <h2 id="quiz-title" data-reveal className="mt-5 font-display text-display text-balance">
            How well do you know the <em className="accent text-moss">forest?</em>
          </h2>
          <p data-reveal className="mt-6 text-lead text-cream/70">
            {quiz.length} quick questions about Makandawa, Sri Lankan wildlife and conservation. Show your score at our stall!
          </p>
          <div className="mt-8 flex gap-1.5" aria-hidden="true">
            {quiz.map((_, k) => (
              <span
                key={k}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                  k < answers.length ? (answers[k] ? "bg-moss" : "bg-amber") : k === i ? "bg-cream/60" : "bg-cream/15"
                }`}
              />
            ))}
          </div>
        </div>

        <div ref={cardRef} className="relative rounded-[28px] bg-paper p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] md:p-10" aria-live="polite">
          {!done ? (
            <>
              <p className="label text-emerald">
                Question {i + 1} of {quiz.length}
              </p>
              <h3 className="mt-4 font-display text-[1.6rem] leading-snug md:text-[2rem]">{q.q}</h3>
              <ul className="mt-6 grid gap-2.5">
                {q.options.map((o, k) => {
                  const isAnswer = k === q.answer;
                  const isPicked = k === picked;
                  const state =
                    picked === null
                      ? "border-ink/12 hover:border-emerald hover:bg-cream"
                      : isAnswer
                        ? "border-emerald bg-emerald text-cream"
                        : isPicked
                          ? "border-amber bg-amber/25"
                          : "border-ink/8 opacity-55";
                  return (
                    <li key={o}>
                      <button
                        onClick={() => choose(k)}
                        disabled={picked !== null}
                        className={`flex min-h-14 w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left text-[1rem] font-medium transition-all duration-300 ${state}`}
                      >
                        <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[0.8rem] font-bold ${picked !== null && isAnswer ? "bg-cream text-emerald" : "bg-ink/6"}`}>
                          {picked !== null && isAnswer ? "✓" : picked !== null && isPicked ? "✕" : LETTERS[k]}
                        </span>
                        {o}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {picked !== null && (
                <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-cream p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.94rem] text-ink/80">
                    <strong className={picked === q.answer ? "text-emerald" : "text-earth"}>{picked === q.answer ? "Correct! " : "Not quite. "}</strong>
                    {q.explain}
                  </p>
                  <button onClick={next} className="shrink-0 rounded-full bg-forest px-6 py-3 text-[0.9rem] font-semibold text-cream hover:bg-emerald">
                    {i + 1 === quiz.length ? "See my score" : "Next →"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="relative py-4 text-center">
              <div ref={burstRef} className="pointer-events-none absolute top-1/2 left-1/2" aria-hidden="true">
                {Array.from({ length: 22 }, (_, k) => (
                  <span key={k} className="absolute block h-4 w-2.5 rounded-[50%_0] opacity-0" style={{ background: ["#287653", "#a7b88a", "#e3b45a", "#174c38"][k % 4] }} />
                ))}
              </div>
              <p className="label text-emerald">Your score</p>
              <p className="mt-3 font-display text-[4.5rem] leading-none text-forest">
                {score}
                <span className="text-[2rem] text-ink/40">/{quiz.length}</span>
              </p>
              <p className="mt-4 font-display text-[1.8rem]">{m.title}</p>
              <p className="mx-auto mt-2 max-w-md text-[1rem] text-ink/70">{m.body}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button onClick={restart} className="rounded-full bg-forest px-6 py-3 text-[0.9rem] font-semibold text-cream hover:bg-emerald">
                  Play again
                </button>
                <a href="#biodiversity" className="rounded-full border border-ink/20 px-6 py-3 text-[0.9rem] font-semibold hover:bg-ink hover:text-cream">
                  Explore species
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
