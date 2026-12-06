import { About, Closing } from "@/components/About";
import { Biodiversity } from "@/components/Biodiversity";
import { Conservation } from "@/components/Conservation";
import { DidYouKnow } from "@/components/DidYouKnow";
import { Discover, StatsBand } from "@/components/Discover";
import { Experiences } from "@/components/Experiences";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Packages } from "@/components/Packages";
import { HeroLiving } from "@/components/HeroLiving";
import { Preloader } from "@/components/Preloader";
import { Quiz } from "@/components/Quiz";
import { Research } from "@/components/Research";
import { ScrollVine } from "@/components/ScrollVine";
import { Visit } from "@/components/Visit";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <Header />
      <ScrollVine />
      <main>
        <HeroLiving />
        <StatsBand />
        <Discover />
        <Biodiversity />
        <Experiences />
        <Packages />
        <Research />
        <Conservation />
        <DidYouKnow />
        <Quiz />
        <Gallery />
        <Visit />
        <About />
      </main>
      <Closing />
    </SmoothScroll>
  );
}
