import logo from "@/public/logo.webp";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 mt-20 relative">
        <div className="bevel-cut"></div>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* brand */}
          <div className="flex flex-col items-start gap-4">
            <Image
              src={logo}
              alt="Model Ears"
              width={48}
              height={48}
              className="h-8 w-8 object-contain"
            />

            <div>
              <h2 className="font-bold tracking-wide text-lg text-background">
                MODEL EARS
              </h2>
              <p className="text-sm text-neutral-500">
                Crafted for pure sound.
              </p>
            </div>
          </div>

          {/* links */}
          <nav className="flex flex-wrap gap-6 text-sm text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">
              Shop
            </a>
            <a href="#" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Support
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-neutral-800 pt-4 text-xs text-neutral-500 flex flex-col md:flex-row justify-between gap-2">
          <span>© 2026 MODEL EARS</span>
          <span>Designed for immersive listening.</span>
        </div>
      </div>
    </footer>
  );
}