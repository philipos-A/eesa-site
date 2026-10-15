import Image from "next/image";
import { org, stats } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/home/count-up";

// Two countries, one table: Lalibela and Asmara side by side, with the mission between them.
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-[1400px] scroll-mt-20 px-4 py-28 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <Reveal>
          <h2 id="about-heading" className="display text-5xl sm:text-6xl">
            Two countries, one table.
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">{org.mission}</p>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="display text-5xl text-accent tabular-nums">
                  <CountUp to={s.value} />
                </dd>
                <dd className="mt-2 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="grid grid-cols-2 gap-3">
          <Reveal className="relative aspect-[3/4] overflow-hidden rounded-[22px]">
            <Image src="/img/lalibela.jpg" alt="Bete Giyorgis, the rock-hewn Church of Saint George in Lalibela, Ethiopia" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.12} className="relative mt-16 aspect-[3/4] overflow-hidden rounded-[22px]">
            <Image src="/img/asmara.jpg" alt="Sunset over the rooftops and palms of Asmara, Eritrea" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
          </Reveal>
          <p className="text-sm text-muted">Lalibela, Ethiopia</p>
          <p className="mt-0 text-sm text-muted">Asmara, Eritrea</p>
        </div>
      </div>
    </section>
  );
}
