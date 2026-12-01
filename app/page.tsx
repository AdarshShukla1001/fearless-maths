import { Book } from "@/components/sections/Book";
import { FreeClass } from "@/components/sections/FreeClass";
import { Help } from "@/components/sections/Help";
import { Hero } from "@/components/sections/Hero";
import { Moods } from "@/components/sections/Moods";
import { Playground } from "@/components/sections/Playground";
import { Progress } from "@/components/sections/Progress";
import { Teacher } from "@/components/sections/Teacher";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyCta } from "@/components/StickyCta";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Moods />
        <Help />
        <Playground />
        <Teacher />
        <Progress />
        <FreeClass />
        <Book />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
