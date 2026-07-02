import Image from "next/image";
import { LuHeart, LuTarget, LuZap } from "react-icons/lu";

export default function Biography() {
  const pillars = [
    {
      title: "Build Unshakeable Confidence",
      description: "Stop second-guessing and start believing in yourself.",
      icon: LuHeart,
      iconBg: "bg-pink-100 text-pink-500",
    },
    {
      title: "Find Clarity & Purpose",
      description: "Get clear on what matters most and where you're headed.",
      icon: LuTarget,
      iconBg: "bg-orange-100 text-brand-orange",
    },
    {
      title: "Take Aligned Action",
      description: "Create a plan that feels good and gets real results.",
      icon: LuZap,
      iconBg: "bg-brand-purple-light text-brand-purple",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FBF8FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left Column: Image with Accent Elements */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Organic SVG Background Blob */}
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute -left-16 -top-16 w-64 h-64 text-[#FAF5F0] -z-10 fill-currentColor opacity-90 animate-float" style={{ animationDuration: "8s" }}>
              <path d="M44.7,-74C57.4,-67.2,66.8,-53.4,73.5,-38.7C80.2,-24,84.1,-8.3,81.4,6.5C78.7,21.3,69.3,35.1,59.3,47.2C49.3,59.4,38.7,69.9,25.6,74.5C12.5,79.1,-3.2,77.7,-18.2,72.7C-33.2,67.7,-47.5,59.1,-58.5,47.2C-69.5,35.3,-77.2,20.1,-80.1,3.8C-83.1,-12.5,-81.4,-29.9,-72.6,-42.6C-63.7,-55.3,-47.7,-63.3,-33.1,-69.1C-18.5,-74.9,-5.3,-78.5,8.8,-79.8C22.9,-81.2,32,-70.7,44.7,-74Z" transform="translate(100 100)" />
            </svg>

            {/* Background elements */}
            <div className="absolute -left-8 -top-8 w-44 h-44 rounded-full bg-brand-orange/5 -z-10" />
            {/* Decorative dots */}
            <div className="absolute bottom-4 -left-8 text-brand-purple/20 hidden sm:block">
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-purple/50" />
                ))}
              </div>
            </div>

            {/* Profile image with organic borders */}
            <div className="relative w-[320px] sm:w-[380px] h-[320px] sm:h-[380px] overflow-hidden rounded-[40px] shadow-lg border-[6px] border-white">
              <Image
                src="/images/coach-bio.jpg"
                alt="Coach Energy Bio Profile"
                fill
                className="object-cover hover:scale-103 transition-transform duration-500"
                sizes="(max-w-768px) 320px, 380px"
              />
            </div>
            
            {/* Decorative yellow semi-circle accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full border-[16px] border-brand-orange/10 border-t-transparent border-l-transparent -z-10" />
          </div>

          {/* Right Column: Bio details */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-brand-purple uppercase">
                Hi, I'm Coach Energy
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-brand-dark leading-[1.2]">
                Helping you create a life <br className="hidden sm:block" />
                and business you{" "}
                <span className="relative inline-block">
                  <span className="font-script text-brand-purple text-5xl sm:text-6xl inline-block transform -rotate-2">
                    love.
                  </span>
                  {/* Underline SVG */}
                  <svg className="absolute left-0 -bottom-2.5 w-full h-3 text-brand-orange" viewBox="0 0 100 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 8.5C25 3.5 60 1.5 98 8.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
              <p className="text-brand-text-muted text-base sm:text-lg font-light leading-relaxed max-w-2xl">
                I'm a certified life and business coach with a passion for helping women reconnect with who they are and what they truly want.
              </p>
            </div>

            {/* Checklist pillars */}
            <div className="space-y-6">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-brand-purple/5"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${pillar.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-brand-dark text-base sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="text-brand-text-muted text-sm leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
