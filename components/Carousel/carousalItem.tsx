"use client";
import Image from "next/image";
import { CarousalItemPos } from "./HeadphoneCarousal";
import { motion } from "motion/react";
import { IHeadphoneData } from "./data";
import { useCallback, useRef } from "react";
import Marque from "../Marque";

interface ICarousalItem {
    pos: CarousalItemPos;
    isActive: boolean;
    handleActive(): void;
    item: IHeadphoneData;
}

export default function CarouselItem({
    pos,
    isActive,
    handleActive,
    item,
}: ICarousalItem) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback(function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
        if (!ref.current) return;


        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;



        ref.current.style.setProperty('--hover', `1`);
        ref.current.style.setProperty('--mouse-x', `${x}px`);
        ref.current.style.setProperty('--mouse-y', `${y}px`);

    }, [])

    const handleMouseLeave = useCallback(function handleMouseLeave() {
        if (!ref.current) return;
        ref.current.style.setProperty('--hover', `0`);
    }, [])


    return (
        <motion.div
            ref={ref}
            key={item.id}
            animate={{
                x: pos.x,
                scale: pos.scale,
                opacity: pos.opacity,
                filter: `blur(${pos.blur}px)`,
            }}
            transition={{
                type: "spring",
                stiffness: 220,
                damping: 24,
            }}
            style={{ zIndex: pos.zIndex }}
            className={`absolute cursor-pointer select-none group`}
            whileHover={{
                filter: "blur(0px)",
            }}
            onClick={handleActive}
         
        >
            {/* hover gradient */}
            {isActive && (
                <div className="absolute w-full h-full opacity-0 group-hover:opacity-50 transition-opacity ease-out -z-10 bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_50%)]"></div>
            )}
            {
                isActive && <Marque text="Check this out."/>
            }
            <a href="">
                <Image
                
                    src={item.image}
                    alt={item.name}
                    width={320}
                    height={400}
                    className="object-contain"
                    draggable={false}
                      onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
                />
            </a>
            {isActive && (
                <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 text-center"
                >
                    <h2 className="text-3xl font-bold"><a href="">{item.name}</a></h2>
                </motion.div>
            )}
        </motion.div>
    );
}
