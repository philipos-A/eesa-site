"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { geezNumeral, months, toEthiopian, upcoming } from "@/lib/ethiopian-calendar";
import { Reveal } from "@/components/reveal";

// The page is static, so "today" has to be read in the browser. The server renders a skeleton.
const subscribe = () => () => {};
const todayKey = () => new Date().toDateString();
const serverKey = () => null;

const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" });

export function Calendar() {
  const key = useSyncExternalStore(subscribe, todayKey, serverKey);

  return (
    <section id="calendar" aria-labelledby="calendar-heading" className="scroll-mt-20 bg-bg-2 py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <h2 id="calendar-heading" className="display text-5xl sm:text-6xl">
          On our calendar
        </h2>
        {key ? <CalendarBody today={new Date(key)} /> : <CalendarSkeleton />}
      </div>
    </section>
  );
}

function CalendarBody({ today }: { today: Date }) {
  const eth = toEthiopian(today);
  const month = months[eth.month - 1];
  const [next, ...rest] = upcoming(today);

  return (
    <>
      <Reveal className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">
        Today is <strong className="font-semibold text-text">{fmt.format(today)}</strong>, which is{" "}
        <strong className="font-semibold text-text">
          {month.en} {eth.day}, {eth.year}
        </strong>{" "}
        in the Ethiopian calendar (
        <span className="geez" lang="am">
          {month.am} {geezNumeral(eth.day)} {geezNumeral(eth.year)}
        </span>
        ). The Ethiopian year runs about seven years behind and starts in September.
      </Reveal>

      <div className="mt-12 grid gap-3 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[28px] p-8 text-[#f3f4ef] sm:p-10">
          <Image src={next.image} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
          <div className="relative">
            <p className="font-mono text-sm text-[#f3f4ef]/80">{next.days === 0 ? "Today" : `Next up, in ${next.days} days`}</p>
            <h3 className="display mt-3 text-5xl sm:text-6xl">
              {next.name} <span className="geez text-4xl font-normal sm:text-5xl">{next.local}</span>
            </h3>
            <p className="mt-3 max-w-[44ch] text-lg text-[#f3f4ef]/85">{next.about}</p>
            <p className="mt-5 font-semibold">{fmt.format(next.next)}</p>
          </div>
        </Reveal>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {rest.map((h, i) => (
            <li key={h.name}>
              <Reveal delay={i * 0.05} className="flex h-full items-center gap-5 rounded-[22px] border border-line bg-card p-5">
                <div className="w-16 shrink-0 text-center">
                  <p className="display text-3xl text-accent tabular-nums">{h.days}</p>
                  <p className="text-xs text-muted">days</p>
                </div>
                <div>
                  <p className="font-semibold">
                    {h.name} <span className="geez font-normal text-muted">{h.local}</span>
                  </p>
                  <p className="text-sm text-muted">{fmt.format(h.next)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function CalendarSkeleton() {
  return (
    <div aria-hidden className="mt-12 grid gap-3 lg:grid-cols-[1.25fr_1fr]">
      <div className="min-h-[420px] animate-pulse rounded-[28px] bg-card" />
      <div className="grid gap-3">
        {[0, 1, 2, 3, 4].map((n) => (
          <div key={n} className="h-20 animate-pulse rounded-[22px] bg-card" />
        ))}
      </div>
    </div>
  );
}
