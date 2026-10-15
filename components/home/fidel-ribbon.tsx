import { fidel } from "@/lib/content";

// The site's one marquee: a slow ribbon of the fidel's base letters. Decorative only.
export function FidelRibbon() {
  const letters = fidel.map((f) => String.fromCodePoint(f.base));
  const row = [...letters, ...letters];

  return (
    <div aria-hidden className="overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee-track geez flex w-max gap-10 text-6xl text-text/25 sm:text-7xl">
        {row.map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </div>
    </div>
  );
}
