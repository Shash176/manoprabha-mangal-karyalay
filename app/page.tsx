import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Highlights } from "@/components/home/Highlights";
import { SpacesTeaser } from "@/components/home/SpacesTeaser";
import { CtaBand } from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Highlights />
      <SpacesTeaser />
      <CtaBand />
    </>
  );
}
