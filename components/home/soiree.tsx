"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { soiree } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Sticky stack: each scene of the night pins, then shrinks back as the next one slides over it.
export function Soiree() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card.firstElementChild, {
          scale: 0.9,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="events" aria-labelledby="events-heading" className="scroll-mt-20 px-4 pt-16 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <h2 id="events-heading" className="display text-5xl sm:text-6xl">
          {soiree.title}
        </h2>
        <a href={soiree.source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-muted hover:text-accent">
          Read The Crimson&apos;s coverage
          <ArrowUpRight aria-hidden />
        </a>
      </div>
      <div className="mx-auto mt-10 max-w-[1400px]">
        {soiree.scenes.map((s, i) => (
          <div key={s.title} className="stack-card sticky top-0 flex min-h-[100dvh] items-center py-10">
            <article className="grid w-full origin-top overflow-hidden rounded-[32px] border border-line bg-card shadow-[0_30px_80px_rgb(0_0_0/0.12)] md:grid-cols-2">
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
                <span className="geez text-7xl text-accent sm:text-8xl">{["፩", "፪", "፫"][i]}</span>
                <div>
                  <p className="font-mono text-sm text-muted">{s.kicker}</p>
                  <h3 className="display mt-3 text-4xl sm:text-5xl">{s.title}</h3>
                  <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-muted">{s.body}</p>
                </div>
              </div>
              <div className="relative min-h-72 md:min-h-[60vh]">
                <Image src={s.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
