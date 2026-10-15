"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";
import { org, sections } from "@/lib/content";
import { useQuickFind } from "@/components/quick-find";
import { scroller } from "@/components/smooth-scroll";
import { scrollToSection } from "@/lib/scroll-to";
import { easeOut } from "@/lib/motion";

export function SiteNav() {
  const { open } = useQuickFind();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState("");

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));

  // Scrollspy: highlight the section that fills the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const s of sections) {
      const el = document.getElementById(s.id);

      if (el) io.observe(el);
    }

    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (menu) scroller.lenis?.stop();
    else scroller.lenis?.start();
  }, [menu]);

  const go = (id: string) => {
    setMenu(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-4 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();

              if (scroller.lenis) scroller.lenis.scrollTo(0);
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-baseline gap-2"
            aria-label="EESA, back to top"
          >
            <span className="display text-2xl">EESA</span>
            <span className="geez hidden text-sm text-muted sm:inline">ሰላም</span>
          </a>
          <ul className="ml-auto hidden items-center gap-1 md:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(s.id);
                  }}
                  aria-current={current === s.id ? "true" : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${current === s.id ? "text-text" : "text-muted hover:text-text"}`}
                >
                  {current === s.id ? (
                    <motion.span layoutId={reduce ? undefined : "nav-pill"} className="absolute inset-0 -z-10 rounded-full bg-bg-2" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  ) : null}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={open}
            className="ml-auto flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-text md:ml-0"
          >
            <MagnifyingGlass size={16} aria-hidden />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden font-mono text-xs sm:inline">⌘K</kbd>
          </button>
          <a
            href={org.join}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-transform active:scale-[0.98] sm:block"
          >
            Join EESA
          </a>
          <button
            type="button"
            className="rounded-full p-2 md:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? <X size={22} /> : <List size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menu ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-bg px-6 pt-24 pb-10 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: easeOut }}
          >
            <ul className="flex flex-col gap-2">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.04, duration: 0.5, ease: easeOut }}
                >
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(s.id);
                    }}
                    className="display block py-1 text-5xl"
                  >
                    {s.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={org.join} target="_blank" rel="noopener noreferrer" className="mt-auto rounded-full bg-accent py-3 text-center font-semibold text-accent-ink">
              Join EESA
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
