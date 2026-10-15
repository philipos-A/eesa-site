import { scroller } from "@/components/smooth-scroll";

// Smooth-scroll to a section id, through Lenis when it is running.
export function scrollToSection(id: string) {
  const el = document.getElementById(id);

  if (!el) return;

  if (scroller.lenis) scroller.lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
}
