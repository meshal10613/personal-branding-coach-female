import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuHeart } from "react-icons/lu";
import { Button } from "./ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:py-32 bg-[#FBF8FF]">
      {/* Decorative Vector Elements */}
      <div className="absolute top-20 left-10 text-brand-purple/20 pointer-events-none hidden md:block">
        {/* Swirl spiral */}
        <svg width="100" height="120" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-float">
          <path d="M10 20C30 5 80 15 60 50C40 85 5 60 25 95C45 130 90 90 90 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
        </svg>
      </div>

      <div className="absolute bottom-10 left-1/3 text-brand-orange/20 pointer-events-none hidden md:block">
        {/* Small stars / flower symbol */}
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-spin" style={{ animationDuration: "12s" }}>
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M20 10V30M10 20H30" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="absolute right-10 bottom-20 text-brand-orange/30 pointer-events-none hidden lg:block">
        {/* Dotted Grid */}
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-brand-orange/60" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 animate-fade-in-up">
            
            {/* Header Curl Graphic */}
            <div className="relative w-full max-w-lg lg:max-w-none">
              {/* Curly arrow icon above title */}
              <div className="absolute -left-12 -top-6 text-brand-purple hidden xl:block">
                <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 10C25 0 45 15 35 30C25 45 5 25 15 45" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M10 40L15 45L20 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-brand-dark leading-[1.1]">
                Are you ready to <br />
                step into your <br />
                <span className="font-script text-brand-purple text-6xl sm:text-7xl md:text-8xl block mt-2 transform -rotate-1 origin-center drop-shadow-sm font-normal">
                  Big Coach Energy?
                </span>
              </h1>
            </div>

            <p className="max-w-xl text-lg text-brand-text-muted leading-relaxed font-sans font-light">
              I help women build confidence, clarity and aligned action so they can create a life and business that feels good on the inside and out.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="#contact">
                <Button className="w-full sm:w-auto rounded-full bg-brand-purple hover:bg-brand-purple-hover text-white px-8 py-7 gap-3 text-base font-semibold shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:scale-102">
                  Let's Work Together
                  <span className="flex items-center justify-center bg-white text-brand-purple rounded-full p-0.5 w-6 h-6 shadow-sm">
                    <LuArrowUpRight className="w-4 h-4" />
                  </span>
                </Button>
              </Link>
            </div>
            
            {/* Subtle spiral ornament below button */}
            <div className="w-16 h-16 text-brand-purple/20 self-center lg:self-start">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="30" r="25" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="30" cy="30" r="18" stroke="currentColor" strokeWidth="1" />
                <circle cx="30" cy="30" r="10" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* Right Image Content with Arch & Badge */}
          <div className="lg:col-span-6 flex justify-center relative animate-fade-in-up animation-delay-200">
            {/* Background Blob/Circle */}
            <div className="absolute inset-0 bg-brand-purple/5 rounded-[40px] transform rotate-3 scale-95 -z-10" />
            
            {/* The Arch Framed Image */}
            <div className="relative w-[340px] sm:w-[400px] h-[500px] sm:h-[580px] overflow-hidden border-[8px] border-white shadow-xl rounded-t-[200px] rounded-b-[24px]">
              <Image
                src="/images/coach-hero.jpg"
                alt="Coach Energy Professional Portrait"
                fill
                priority
                className="object-cover object-top hover:scale-105 transition-transform duration-700"
                sizes="(max-w-768px) 340px, 400px"
              />
            </div>

            {/* Rotating Circular Badge overlay */}
            <div className="absolute top-12 left-2 sm:left-6 w-28 h-28 sm:w-36 sm:h-36 bg-white rounded-full shadow-lg border border-brand-purple/10 flex items-center justify-center p-1 animate-float">
              {/* Spinning text container */}
              <div className="relative w-full h-full flex items-center justify-center">
                {/* SVG Text Path for circular text */}
                <svg className="w-full h-full animate-spin" style={{ animationDuration: "20s" }} viewBox="0 0 100 100">
                  <path
                    id="badgePath"
                    d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    fill="none"
                  />
                  <text className="font-sans text-[8.5px] uppercase font-bold tracking-[0.14em] fill-brand-dark">
                    <textPath href="#badgePath" startOffset="0%">
                      Confidence • Brand Artist • Business •
                    </textPath>
                  </text>
                </svg>
                {/* Center Icon */}
                <div className="absolute flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-brand-purple-light rounded-full text-brand-purple">
                  <LuHeart className="w-4 h-4 sm:w-5 sm:h-5 fill-brand-purple" />
                </div>
              </div>
            </div>

            {/* Accent Yellow Dots Grid in corner */}
            <div className="absolute -bottom-4 right-2 sm:right-10 text-brand-orange pointer-events-none hidden sm:block">
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-brand-orange" />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
