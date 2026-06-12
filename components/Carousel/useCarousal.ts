import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { HeadphoneData } from "./data";
import { CarousalItemPos } from "./HeadphoneCarousal";

export function useCarousal() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const total = HeadphoneData.length;

  const prev = () => {
    setActive((p) => (p - 1 + total) % total);
  };

  const next = () => {
    setActive((p) => (p + 1) % total);
  };

  const getPosition = (index: number): CarousalItemPos => {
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

  return {
    handleTouchEnd,
    handleTouchMove,
    handleTouchStart,
    isInView,
    active,
    setActive,
    getPosition,
    total,
    ref,
    next,
    prev,
  };
}
