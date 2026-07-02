import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { Button } from "./ui/button";

export default function CTASection() {
  return (
    <section className="py-16 bg-[#FBF8FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* The Boxed Banner container */}
        <div className="group relative bg-[#FAF5F0] border-2 border-brand-purple/10 hover:border-brand-purple/20 hover:shadow-lg rounded-[32px] px-8 py-16 sm:py-20 text-center overflow-hidden shadow-sm transition-all duration-500">
          
          {/* Decorative Vectors */}
          {/* Wavy spiral left */}
          <div className="absolute left-6 top-8 text-brand-purple/20 pointer-events-none hidden md:block group-hover:-translate-x-2 group-hover:translate-y-2 transition-transform duration-700">
            <svg width="100" height="80" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-float">
              <path d="M10 10C30 50 70 -20 90 70" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          
          {/* Dotted Grid bottom-left */}
          <div className="absolute left-10 bottom-8 text-brand-orange pointer-events-none hidden sm:block group-hover:scale-105 transition-transform duration-500">
            <div className="grid grid-cols-4 gap-1.5 opacity-40">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
              ))}
            </div>
          </div>
          
          {/* Sun symbol right */}
          <div className="absolute right-12 top-10 text-brand-orange/30 pointer-events-none hidden sm:block group-hover:scale-110 transition-transform duration-500">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-spin" style={{ animationDuration: "16s" }}>
              <path d="M20 2V38M2 20H38" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="20" cy="20" r="8" fill="#FAF5F0" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          
          {/* Concentric circles bottom-right */}
          <div className="absolute -right-6 -bottom-6 text-brand-purple/15 pointer-events-none hidden md:block group-hover:scale-105 transition-transform duration-700">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-pulse" style={{ animationDuration: "3s" }}>
              <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="60" cy="60" r="40" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Text & Button content */}
          <div className="relative max-w-2xl mx-auto space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark leading-[1.2]">
                Your{" "}
                <span className="font-script text-brand-purple text-4.5xl sm:text-5xl md:text-6xl inline-block transform -rotate-1">
                  next chapter
                </span>{" "}
                is waiting.
              </h2>
              <p className="text-brand-text-muted text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-md mx-auto">
                Let's create a life and business that lights you up.
              </p>
            </div>

            <div className="flex justify-center">
              <Link href="#contact">
                <Button className="rounded-full bg-brand-purple hover:bg-brand-purple-hover text-white px-8 py-7 gap-3 text-base font-semibold shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:scale-102">
                  Work With Me
                  <span className="flex items-center justify-center bg-white text-brand-purple rounded-full p-0.5 w-6 h-6 shadow-sm">
                    <LuArrowUpRight className="w-4 h-4" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
