// Shared motion settings so every reveal on the site moves the same way.
export const easeOut = [0.16, 1, 0.3, 1] as const;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// The opening sequence sets `html.intro` before first paint and removes it when done.
// Hero animations wait for it so the two never overlap.
export function onIntroDone(run: () => void) {
  if (!document.documentElement.classList.contains("intro")) {
    run();

    return () => {};
  }

  window.addEventListener("intro:done", run, { once: true });

  return () => window.removeEventListener("intro:done", run);
}
