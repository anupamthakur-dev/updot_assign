"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { HeadphoneData } from "./data";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CarouselItem from "./carousalItem";

export type CarousalItemPos = {
  x:number,
  scale:number,
  blur:number,
  opacity:number,
  zIndex:number
}

export default function Headphones() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true })

  const total = HeadphoneData.length;

  const prev = () => {
    setActive((p) => (p - 1 + total) % total);
  };

  const next = () => {
    setActive((p) => (p + 1) % total);
  };

  const getPosition = (index: number):CarousalItemPos => {
    const diff = (index - active + total) % total;

    switch (diff) {
      case 0:
        return {
          x: 0,
          scale: 1.2,
          blur: 0,
          opacity: 1,
          zIndex: 30,
        };
      case 1:
        return {
          x: 260,
          scale: 0.7,
          blur: 4,
          opacity: 0.6,
          zIndex: 20,
        };
      case total - 1:
        return {
          x: -260,
          scale: 0.7,
          blur: 4,
          opacity: 0.6,
          zIndex: 20,
        };
      default:
        return {
          x: 0,
          scale: 0.4,
          blur: 8,
          opacity: 0,
          zIndex: 0,
        };
    }
  };
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const SWIPE_THRESHOLD = 50;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const delta = touchStartX.current - touchEndX.current;

    if (Math.abs(delta) < SWIPE_THRESHOLD) return;

    if (delta > 0) {
      // Swipe left -> next item
      next();
    } else {
      // Swipe right -> previous item
      prev();
    }
  };

  return (
    <motion.section className="relative  overflow-hidden " ref={ref}
      initial={{ y: "40%" }}
      animate={isInView ? { y: "0%" } : {}}
      transition={{
        duration: 1,
        ease: [0.25, 1, 0.5, 1], // smooth ease-out
      }}
    >
      <div className="relative h-[450px] flex items-center justify-center  touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
      >
        {HeadphoneData.map((item, index) => {
          const pos = getPosition(index);

          return <CarouselItem pos={pos} item={item} isActive={index==active} handleActive={()=>setActive(index)}/>
        })}
      </div>

      {/* Controls */}
      <div className="mt-8 flex justify-center items-center gap-4">
        <button
          onClick={prev}
          className="h-12 w-12 rounded-full border border-accent flex items-center justify-center"
        >
          <ChevronLeft className="text-accent" />
        </button>

        <div className="flex gap-3">
          {HeadphoneData.map((_, i) => (
            <div
              key={i}
              className={`h-3 w-3 rounded-full  transition-all ${i === active ? "bg-accent scale-125" : "bg-background-soft"
                }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="h-12 w-12 rounded-full border border-accent flex items-center justify-center"
        >
          <ChevronRight className="text-accent" />
        </button>
      </div>
    </motion.section>
  );
}
