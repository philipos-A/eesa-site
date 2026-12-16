"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { rounds } from "@/lib/content";
import { easeOut } from "@/lib/motion";

// The coffee ceremony's three rounds. Picking a round pours a cup whose strength matches it.
export function Buna() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const r = rounds[active];

  return (
    <section id="buna" aria-labelledby="buna-heading" className="mx-auto max-w-[1400px] scroll-mt-20 px-4 py-28 sm:px-8">
      <h2 id="buna-heading" className="display text-5xl sm:text-6xl">
        Three rounds of buna
      </h2>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
        The coffee ceremony is how we welcome people. Every meeting starts with it, so here is what to expect.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div role="tablist" aria-label="Rounds of the coffee ceremony" className="grid grid-cols-3 gap-2 rounded-full border border-line p-1.5">
            {rounds.map((round, i) => (
              <button
                key={round.am}
                role="tab"
                type="button"
                id={`tab-${round.am}`}
                aria-selected={i === active}
                aria-controls="buna-panel"
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  const next = e.key === "ArrowRight" ? (active + 1) % rounds.length : e.key === "ArrowLeft" ? (active + rounds.length - 1) % rounds.length : e.key === "Home" ? 0 : e.key === "End" ? rounds.length - 1 : null;

                  if (next === null) return;

                  e.preventDefault();
                  setActive(next);
                  document.getElementById(`tab-${rounds[next].am}`)?.focus();
                }}
                tabIndex={i === active ? 0 : -1}
                className="relative rounded-full px-3 py-2.5 text-sm font-semibold"
              >
                {i === active ? (
                  <motion.span layoutId={reduce ? undefined : "buna-pill"} className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                ) : null}
                <span className={`relative ${i === active ? "text-accent-ink" : "text-muted"}`}>{round.am}</span>
              </button>
            ))}
          </div>

          <div id="buna-panel" role="tabpanel" aria-labelledby={`tab-${r.am}`} className="mt-10 grid grid-cols-[auto_1fr] items-center gap-8">
            <Cup strength={r.strength} />
            <AnimatePresence mode="wait">
              <motion.div
                key={r.am}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: easeOut }}
              >
                <p className="geez text-4xl font-semibold text-accent">{r.geez}</p>
                <h3 className="display mt-2 text-3xl">
                  {r.am}
                  <span className="text-muted"> / {r.ti}</span>
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">Amharic / Tigrinya</p>
                <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">{r.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-bg-2">
          <AnimatePresence initial={false}>
            <motion.div
              key={r.image}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: easeOut }}
            >
              <Image src={r.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// A finjal, filled to the same level each round but lighter in color as the coffee weakens.
function Cup({ strength }: { strength: number }) {
  const reduce = useReducedMotion();
  const color = `color-mix(in oklab, #2a160c ${Math.round(strength * 100)}%, #c89a6a)`;

  return (
    <svg viewBox="0 0 120 110" className="w-28 sm:w-36" role="img" aria-label={`Coffee strength ${Math.round(strength * 100)} percent`}>
      <defs>
        <clipPath id="finjal">
          <path d="M14 30 H106 L96 88 Q60 104 24 88 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#finjal)">
        <rect x="0" y="0" width="120" height="110" fill="var(--bg-2)" />
        <motion.rect
          x="0"
          width="120"
          height="110"
          initial={false}
          animate={{ y: 40, fill: color }}
          transition={{ duration: reduce ? 0 : 0.9, ease: easeOut }}
        />
      </g>
      <path d="M14 30 H106 L96 88 Q60 104 24 88 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M8 98 Q60 112 112 98" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
