"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Tibeb } from "@/components/tibeb";

gsap.registerPlugin(useGSAP);

// Opening sequence, first visit per session only: two tibeb bands weave in, ሰላም ("selam",
// hello in both Amharic and Tigrinya) appears letter by letter, then the bands part like a curtain.
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;

      if (!html.classList.contains("intro")) return;

      try {
        sessionStorage.setItem("eesa-intro", "1");
      } catch {
        // Storage blocked: the intro simply plays again next time.
      }

      const finish = () => {
        html.classList.remove("intro");
        window.dispatchEvent(new Event("intro:done"));
      };

      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });
      tl.from(".intro-band-top", { xPercent: -100, duration: 1 })
        .from(".intro-band-bottom", { xPercent: 100, duration: 1 }, "<")
        .from(".intro-letter", { yPercent: 60, opacity: 0, filter: "blur(10px)", duration: 0.8, stagger: 0.14 }, "-=0.5")
        .from(".intro-sub", { opacity: 0, y: 10, duration: 0.6 }, "-=0.3")
        .to(".intro-half-top", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "+=0.55")
        .to(".intro-half-bottom", { yPercent: 100, duration: 0.9, ease: "expo.inOut" }, "<");

      const skip = () => tl.progress(1);
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
      root.current?.querySelector("button")?.addEventListener("click", skip);
      window.addEventListener("keydown", onKey);

      return () => window.removeEventListener("keydown", onKey);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="intro-curtain fixed inset-0 z-[80] hidden">
      <div className="intro-half-top absolute inset-x-0 top-0 flex h-1/2 items-end justify-center bg-bg pb-10">
        <p aria-hidden className="geez flex text-[clamp(4.5rem,16vw,11rem)] leading-none font-bold">
          {["ሰ", "ላ", "ም"].map((l) => (
            <span key={l} className="intro-letter inline-block">
              {l}
            </span>
          ))}
        </p>
        <div className="intro-band-top absolute inset-x-0 bottom-0">
          <Tibeb height={22} />
        </div>
      </div>
      <div className="intro-half-bottom absolute inset-x-0 bottom-0 flex h-1/2 justify-center bg-bg pt-10">
        <p className="intro-sub font-mono text-sm text-muted">selam, hello in Amharic and Tigrinya</p>
        <div className="intro-band-bottom absolute inset-x-0 top-0">
          <Tibeb height={22} />
        </div>
      </div>
      <button type="button" className="absolute right-6 bottom-6 rounded-full border border-line bg-bg px-4 py-2 text-sm text-muted hover:text-text">
        Skip intro
      </button>
    </div>
  );
}
