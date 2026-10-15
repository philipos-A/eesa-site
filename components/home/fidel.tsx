"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { fidel, vowels } from "@/lib/content";
import { easeOut } from "@/lib/motion";

// Pick a consonant to see its seven vowel orders. Ge'ez script is shared by Amharic and Tigrinya.
export function Fidel() {
  const [pick, setPick] = useState(1);
  const row = fidel[pick];
  const forms = vowels.map((v, i) => ({ glyph: String.fromCodePoint(row.base + i), sound: `${row.sound === "ʾ" ? "" : row.sound}${v}` }));

  return (
    <section aria-labelledby="fidel-heading" className="mx-auto max-w-[1400px] px-4 py-28 sm:px-8">
      <h2 id="fidel-heading" className="display text-5xl sm:text-6xl">
        Read a little Ge&apos;ez
      </h2>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
        Amharic and Tigrinya share the fidel. Each letter is a consonant, and its shape shifts to show the vowel. Pick one.
      </p>

      <div className="mt-10 flex flex-wrap gap-2" role="radiogroup" aria-label="Consonant">
        {fidel.map((f, i) => (
          <button
            key={f.base}
            type="button"
            role="radio"
            aria-checked={i === pick}
            aria-label={`${String.fromCodePoint(f.base)}, ${f.sound}`}
            onClick={() => setPick(i)}
            className={`geez size-12 rounded-xl border text-2xl transition-colors sm:size-14 sm:text-3xl ${
              i === pick ? "border-accent bg-accent text-accent-ink" : "border-line bg-card hover:border-accent"
            }`}
          >
            {String.fromCodePoint(f.base)}
          </button>
        ))}
      </div>

      <ol className="mt-10 grid grid-cols-4 gap-3 sm:grid-cols-7" aria-live="polite">
        {forms.map((f, i) => (
          <motion.li
            key={f.glyph}
            initial={{ opacity: 0, y: 20, rotateX: -50 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.5, delay: i * 0.04, ease: easeOut }}
            className="flex aspect-[4/5] flex-col items-center justify-center rounded-[22px] border border-line bg-card"
          >
            <span className="geez text-5xl sm:text-6xl" lang="am">
              {f.glyph}
            </span>
            <span className="mt-3 font-mono text-sm text-muted">{f.sound}</span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
