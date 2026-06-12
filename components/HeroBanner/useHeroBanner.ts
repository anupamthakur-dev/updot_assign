
import { useCallback, useEffect, useRef } from "react";
const translateX = -65;
const scale = 1.4;

export function useBanner(){
    const heroImageRef = useRef<HTMLDivElement>(null);
    const heroBannerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback(function handleMouseMove(e: React.MouseEvent<HTMLElement>){
        if (!heroBannerRef.current || !heroImageRef.current) return;


        const rect = heroBannerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        heroBannerRef.current.style.setProperty('--mouse-x', `${x}px`);
        heroBannerRef.current.style.setProperty('--mouse-y', `${y}px`);

        const relativeX = (e.clientX - rect.left) / rect.width - 0.8;
        const relativeY = (e.clientY - rect.top) / rect.height - 0.8;

        const maxMovementPx = 3;
        const moveX = relativeX * maxMovementPx;
        const moveY = relativeY * maxMovementPx;
        const modMovex = moveX + translateX;

        heroImageRef.current.style.transform = `translate(${modMovex}%, ${moveY}%) scale(${scale})`;

    },[])

    const handleMouseLeave = useCallback(function handleMouseLeave(){
        if (!heroImageRef.current) return;
        heroImageRef.current.style.transform = `translate(${translateX}%, 0%) scale(${scale})`;
    },[])

  

    return {handleMouseLeave,handleMouseMove,heroBannerRef,heroImageRef,translateX,scale}
}