"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { org } from "@/lib/content";
import { Tibeb } from "@/components/tibeb";
import { easeOut, onIntroDone } from "@/lib/motion";

const greetings = [
  { text: "እንኳን ደህና መጡ", lang: "am", label: "Welcome, in Amharic" },
  { text: "እንቋዕ ብደሓን መጻእኩም", lang: "ti", label: "Welcome, in Tigrinya" },
  { text: "Welcome", lang: "en", label: "Welcome" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);

  useEffect(() => onIntroDone(() => setReady(true)), []);

  useEffect(() => {
    if (reduce || !ready) return;
    const t = setInterval(() => setI((n) => (n + 1) % greetings.length), 3200);

    return () => clearInterval(t);
  }, [reduce, ready]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, delay, ease: easeOut },
  });

  const g = greetings[i];

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[100dvh] max-w-[1400px] items-center gap-12 px-4 pt-24 pb-16 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p {...rise(0)} className="h-[1.4em] text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold text-accent" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.span
                key={g.text}
                lang={g.lang}
                aria-label={g.label}
                className="geez inline-block"
                initial={{ opacity: 0, y: "60%", filter: "blur(8px)" }}
                animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: "-60%", filter: "blur(8px)" }}
                transition={{ duration: 0.6, ease: easeOut }}
              >
                {g.text}
              </motion.span>
            </AnimatePresence>
          </motion.p>
          <motion.h1 {...rise(0.1)} className="display mt-5 text-[clamp(2.9rem,6.6vw,5.8rem)]">
            Our culture, shared at Harvard.
          </motion.h1>
          <motion.p {...rise(0.25)} className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted">
            The {org.name} brings Habesha students together and shares our traditions with campus and Boston.
          </motion.p>
          <motion.div {...rise(0.4)} className="mt-9 flex flex-wrap gap-3">
            <a
              href={org.join}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition-transform active:scale-[0.98]"
            >
              Join EESA
              <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a href="#calendar" className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-accent">
              Upcoming dates
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0 round 999px 999px 28px 28px)" }}
          animate={ready || reduce ? { clipPath: "inset(0% 0 0 0 round 999px 999px 28px 28px)" } : undefined}
          transition={{ duration: 1.4, delay: 0.15, ease: [0.87, 0, 0.13, 1] }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          {/* Arched frame, after the windows of Lalibela and Aksum. */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[28px]">
            <motion.div style={{ y: photoY, scale: photoScale }} className="absolute inset-0">
              <Image
                src="/img/coffee-ceremony.jpg"
                alt="A cup of buna with a green herb sprig on its saucer"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <Tibeb className="mt-3 rounded-sm" height={18} />
        </motion.div>
      </div>
    </section>
  );
}
