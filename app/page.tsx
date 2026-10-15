import { Hero } from "@/components/home/hero";
import { FidelRibbon } from "@/components/home/fidel-ribbon";
import { About } from "@/components/home/about";
import { Soiree } from "@/components/home/soiree";
import { Buna } from "@/components/home/buna";
import { Calendar } from "@/components/home/calendar";
import { Fidel } from "@/components/home/fidel";
import { Board } from "@/components/home/board";
import { Join } from "@/components/home/join";

export default function Home() {
  return (
    <>
      <Hero />
      <FidelRibbon />
      <About />
      <Soiree />
      <Buna />
      <Calendar />
      <Fidel />
      <Board />
      <Join />
    </>
  );
}
