"use client";
import dynamic from "next/dynamic";
import {motion, useInView } from "motion/react";
import { useRef} from "react";


const Headphones = dynamic(() => import("./HeadphoneCarousal"), {
  ssr: false,
});

function Carousel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="overflow-hidden my-20">
      <div ref={ref} className="overflow-hidden">
        <motion.h1
          initial={{ y: "100%" }}
          animate={isInView ? { y: "0%" } : {}}
          transition={{
            duration: 1,
            ease: [0.25, 1, 0.5, 1], // smooth ease-out
          }}
          className="font-schien text-[clamp(4rem,15vw,14rem)] font-bold text-center whitespace-nowrap text-background-muted "
        >
          OUR RANGE
        </motion.h1>
        <Headphones/>
      </div>
    </section>
  );
}



 
export default Carousel;