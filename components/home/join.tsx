import Image from "next/image";
import { ArrowRight, ArrowUpRight, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import { org } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { Tibeb } from "@/components/tibeb";

export function Join() {
  return (
    <section id="join" aria-labelledby="join-heading" className="mx-auto max-w-[1400px] scroll-mt-20 px-4 pb-28 sm:px-8">
      <Reveal className="relative overflow-hidden rounded-[32px] bg-[#0b2a18] text-[#f3f4ef]">
        <Image src="/img/jebena.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="relative grid gap-10 p-8 sm:p-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <h2 id="join-heading" className="display text-5xl sm:text-7xl">
              Pull up a chair.
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-[#f3f4ef]/80">
              Everyone is welcome, Habesha or not. Join the list to hear about buna, study breaks, and the next soirée.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={org.join}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-full bg-[#f5c518] px-6 py-4 font-semibold text-[#0b2a18] transition-transform active:scale-[0.98]"
            >
              Join EESA
              <ArrowRight weight="bold" aria-hidden />
            </a>
            <a href={org.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-full border border-white/25 px-6 py-4 font-semibold">
              <span className="flex items-center gap-2">
                <InstagramLogo size={20} aria-hidden />
                @harvard_eesa
              </span>
              <ArrowUpRight aria-hidden />
            </a>
            <a href={org.contact} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-full border border-white/25 px-6 py-4 font-semibold">
              Message the board
              <ArrowUpRight aria-hidden />
            </a>
          </div>
        </div>
        <Tibeb height={22} className="relative" />
      </Reveal>
    </section>
  );
}
