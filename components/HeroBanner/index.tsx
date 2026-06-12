'use client';
import Image from "next/image";
import heroImage from "@/public/hero-headphone.webp";
import logo from "@/public/logo.webp";
import { useBanner } from "./useHeroBanner";
import CtaButton from "../btn/CtaButton";

function HeroBanner() {
    const { handleMouseLeave, handleMouseMove, heroBannerRef, heroImageRef, translateX, scale } = useBanner();


    return (
        <section

            className="w-full aspect-16/9 p-2 md:p-5 lg:px-9 lg:py-4 relative overflow-hidden "
            aria-labelledby="banner-heading"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="absolute top-0 md:top-12 left-[50%] z-20  transition-transform duration-200 ease-out will-change-transform " ref={heroImageRef} style={{ transform: `translate(${translateX}%, 0%) scale(${scale})` }} >
                <Image src={heroImage} alt="Model XRS Headphone" priority />
            </div>
            <h1 id="banner-heading" className="text-white absolute top-[18%] left-[50%] translate-x-[-75%] z-10 flex flex-col items-center font-semibold font-schien text-[clamp(2rem,10vw,8rem)] leading-[0.85]">
                <span>MODEL</span>
                <span>XRS</span>
            </h1>
            <div id="banner-heading" className="text-white opacity-20 absolute top-[18%] left-[50%] translate-x-[-75%] z-30 flex flex-col items-center font-semibold font-schien text-[clamp(2rem,10vw,8rem)] leading-[0.85]">
                <span>MODEL</span>
                <span>XRS</span>
            </div>

            {/* banner text content */}
            <div
                className="bg-black h-[min(65vw,63%)] banner-content-box relative rounded-2xl p-4 md:p-8 gap-2 md:gap-6"
                ref={heroBannerRef}
            >
                <div id="header" className="absolute top-[5%] flex gap-2 items-center mb-auto self-center">
                    <Image src={logo} alt="logo" className="w-[8px] md:w-[16px]" />
                    <div className="text-[8px] md:text-sm lg:text-base font-bold font-space-grotesk">MODEL EARS</div>
                </div>

                <p className="line-clamp-2 md:line-clamp-none max-w-[248px] w-[30%] text-right text-xs md:text-base text-foreground-muted ">
                    Lorem ipsum linus Karlsson Alexandra Sjöberg i Signe Björk, Michael
                    Jonsson. Viktor Blom Alexander Engström. Adam Gustavsson Astrid
                    Lindgren. Adam Sundberg Viola Nyberg.
                </p>
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 lg:gap-6">
                    <div aria-label="Model XRS Price" className="text-lg md:text-xl lg:text-2xl font-medium tracking-tight font-saira">$169.99</div>
                    <CtaButton label="BUY NOW" link="#" />
                </div>
            </div>
        </section>
    );
}

export default HeroBanner;
