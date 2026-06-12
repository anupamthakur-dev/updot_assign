"use client"
import dynamic from "next/dynamic";
import HeroBanner from "@/components/HeroBanner";

const Carousel = dynamic(() => import("@/components/Carousel"), {
  ssr: false,
});

export default function Home() {
  return (
  <main>
  <HeroBanner/>
  <p className="font-semibold font-schien text-sm md:text-base text-foreground-muted leading-[1.3] text-center max-w-3xl mx-auto">Lorem ipsum linus Karlsson Alexandra Sjöberg i Signe Björk, Michael Jonsson.
Viktor Blom Alexander Engström. Adam Gustavsson Astrid Lindgren. Adam
Sundberg Viola Nyberg.</p>
<Carousel/>
  </main>
 );
}
