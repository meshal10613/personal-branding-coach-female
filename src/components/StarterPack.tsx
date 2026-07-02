import Link from "next/link";
import { LuBookOpen, LuCompass, LuMailOpen, LuArrowRight } from "react-icons/lu";

export default function StarterPack() {
  const resources = [
    {
      title: "Clarity Guide",
      description: "A simple guide to help you get clear on your goals and what matters most.",
      icon: LuBookOpen,
      iconBg: "bg-brand-purple-light text-brand-purple",
    },
    {
      title: "Goal Planner",
      description: "Map out your dreams and create a plan you'll actually take action on.",
      icon: LuCompass,
      iconBg: "bg-brand-orange-light text-brand-orange",
    },
    {
      title: "Motivation Boosters",
      description: "Daily reminders and mindset shifts to keep you inspired and focused.",
      icon: LuMailOpen,
      iconBg: "bg-brand-purple-light text-brand-purple",
    },
  ];

  return (
    <section id="resources" className="py-24 bg-[#FBF8FF] relative border-t border-[#7c3aed]/5 overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute -right-16 -bottom-16 text-brand-purple/5 pointer-events-none hidden md:block">
        <svg width="240" height="240" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-brand-purple uppercase">
            Free Starter Pack
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-brand-dark">
            Resources to help you get{" "}
            <span className="relative inline-block">
              <span className="font-script text-brand-purple text-5xl sm:text-6xl inline-block transform -rotate-1">
                started
              </span>
              {/* Cursive Spark / Underline */}
              <svg className="absolute left-0 -bottom-2.5 w-full h-3 text-brand-orange" viewBox="0 0 100 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9C20 3 40 3 60 9C80 15 90 3 97 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>{" "}
            today.
          </h2>
        </div>

        {/* Resources Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {resources.map((res, idx) => {
            const IconComponent = res.icon;
            return (
              <div
                key={idx}
                className="group flex flex-col items-center text-center p-6 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-brand-purple/5"
              >
                {/* Circular Icon container */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-sm ${res.iconBg}`}>
                  <IconComponent className="w-7 h-7" />
                </div>
                
                {/* Details */}
                <div className="space-y-3 flex-1 mb-6">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-brand-dark group-hover:text-brand-purple transition-colors duration-200">
                    {res.title}
                  </h3>
                  <p className="text-brand-text-muted text-sm sm:text-base leading-relaxed font-light">
                    {res.description}
                  </p>
                </div>

                <div>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-purple hover:text-brand-purple-hover transition-colors group-hover:translate-x-1 duration-200"
                  >
                    Download Now
                    <LuArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
