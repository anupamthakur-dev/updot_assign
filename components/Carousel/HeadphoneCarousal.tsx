"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { HeadphoneData } from "./data";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CarouselItem from "./carousalItem";
import { useCarousal } from "./useCarousal";

export type CarousalItemPos = {
  x: number,
  scale: number,
  blur: number,
  opacity: number,
  zIndex: number
}

export default function Headphones() {
  const { isInView, ref, handleTouchEnd, handleTouchMove, handleTouchStart, total, getPosition, prev, next, active, setActive } = useCarousal()
    ; return (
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

            return <CarouselItem pos={pos} item={item} isActive={index == active} handleActive={() => setActive(index)} />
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
