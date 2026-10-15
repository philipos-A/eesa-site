import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { board, org } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { Tibeb } from "@/components/tibeb";

const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => !w.endsWith("."))
    .map((w) => w[0])
    .join("");

// Officers named in The Crimson's 2025 coverage. Photos replace the initials once the board sends them.
export function Board() {
  return (
    <section id="board" aria-labelledby="board-heading" className="mx-auto max-w-[1400px] scroll-mt-20 px-4 py-28 sm:px-8">
      <h2 id="board-heading" className="display text-5xl sm:text-6xl">
        The board
      </h2>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {board.map((m, i) => (
          <li key={m.name}>
            <Reveal delay={i * 0.06} className="overflow-hidden rounded-[22px] border border-line bg-card">
              <div className="flex aspect-[4/3] items-center justify-center bg-bg-2">
                <span className="display text-7xl text-accent">{initials(m.name)}</span>
              </div>
              <Tibeb height={12} />
              <div className="p-5">
                <p className="font-mono text-xs text-muted">{m.role}</p>
                <p className="mt-1 text-lg font-semibold">
                  {m.name} <span className="text-muted">{m.year}</span>
                </p>
              </div>
            </Reveal>
          </li>
        ))}
        <li>
          <Reveal delay={0.2} className="flex h-full flex-col justify-end rounded-[22px] border border-dashed border-line p-6">
            <p className="font-semibold">The full board</p>
            <p className="mt-1 text-sm text-muted">Officers and contacts are listed on Harvard&apos;s student organization page.</p>
            <a href={org.soco} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-accent">
              Open SOCO page
              <ArrowUpRight weight="bold" aria-hidden />
            </a>
          </Reveal>
        </li>
      </ul>
    </section>
  );
}
