import Image from "next/image";
import Link from "next/link";
import { LuCheck, LuArrowUpRight } from "react-icons/lu";
import { Button } from "./ui/button";

export default function Community() {
  const benefits = [
    "Weekly motivation & live coaching",
    "Private community support",
    "Tools, templates & tangible results",
  ];

  return (
    <section className="py-24 bg-[#F7F2EC]/60 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-12 right-12 text-brand-orange/40 pointer-events-none hidden lg:block animate-float">
        {/* Flower / Sun shape */}
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 5V55M5 30H55M12 12L48 48M12 48L48 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="30" cy="30" r="10" fill="#FAF5F0" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Text and benefits */}
          <div className="lg:col-span-6 space-y-8Order order-2 lg:order-1 space-y-8">
            <div className="space-y-4">
              <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-brand-purple uppercase">
                You're Not Alone
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-brand-dark leading-[1.2]">
                A supportive community <br />
                that{" "}
                <span className="relative inline-block">
                  <span className="font-script text-brand-purple text-5xl sm:text-6xl inline-block transform -rotate-1">
                    gets it.
                  </span>
                  {/* Mini Sparkles */}
                  <svg className="absolute -top-3 -right-6 w-5 h-5 text-brand-orange animate-pulse" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L14.5 9L22 11.5L14.5 14L12 21.3L9.5 14L2 11.5L9.5 9L12 2Z" />
                  </svg>
                </span>
              </h2>
              <p className="text-brand-text-muted text-base sm:text-lg font-light leading-relaxed">
                Join a community of like-minded women who are cheering you on, sharing wins and growing together.
              </p>
            </div>

            {/* Checklist */}
            <ul className="space-y-4">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-purple text-white flex items-center justify-center">
                    <LuCheck className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-brand-dark text-base font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="relative inline-block">
              <Link href="#contact">
                <Button className="rounded-full bg-brand-purple hover:bg-brand-purple-hover text-white px-8 py-7 gap-3 text-base font-semibold shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:scale-102">
                  Join The Community
                  <span className="flex items-center justify-center bg-white text-brand-purple rounded-full p-0.5 w-6 h-6 shadow-sm">
                    <LuArrowUpRight className="w-4 h-4" />
                  </span>
                </Button>
              </Link>
              {/* Hand-drawn arrow pointing to button */}
              <div className="absolute left-[105%] top-1/2 -translate-y-1/2 text-brand-orange hidden xl:block pointer-events-none animate-float" style={{ animationDuration: "3s" }}>
                <svg width="120" height="50" viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 10 Q 35 45 60 20 M 60 20 L 50 18 M 60 20 L 55 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="12" y="38" className="font-script text-sm fill-brand-purple font-medium" transform="rotate(-6 12 38)">Join us!</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Right Column: Community Image */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center relative">
            {/* Swirl spiral overlay on bottom-left of image */}
            <div className="absolute -left-12 bottom-12 text-brand-purple/20 hidden md:block">
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M90 10C80 50 20 10 10 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
              </svg>
            </div>

            {/* Background color shape */}
            <div className="absolute inset-0 bg-brand-orange/5 rounded-[40px] transform -rotate-2 scale-98 -z-10" />

            {/* Frame for image with distinct rounded corners matching mockup */}
            <div className="relative w-full max-w-[480px] h-[340px] sm:h-[380px] overflow-hidden border-[8px] border-white shadow-xl rounded-tl-[80px] rounded-br-[80px] rounded-tr-[24px] rounded-bl-[24px]">
              <Image
                src="/images/group-community.jpg"
                alt="Women Community Group"
                fill
                className="object-cover hover:scale-103 transition-transform duration-500"
                sizes="(max-w-768px) 100vw, 480px"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
