export default function Marque({ text }: { text: string }) {

    return (<div className="absolute top-[var(--mouse-y)] left-[var(--mouse-x)] opacity-[var(--hover,0)] transition-opacity ease-out w-28 bg-accent rounded-full overflow-hidden font-semibold tracking-wide font-schien text-xs py-1 text-white">
        <div className="flex whitespace-nowrap w-max animate-marquee-lr items-center" >
        <span className="pr-2 whitespace-nowrap">{text}</span>
        <span className="pr-2 whitespace-nowrap">{text}</span> </div>
    </div>)
}

