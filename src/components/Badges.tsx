import { LuAward, LuGraduationCap, LuStar } from "react-icons/lu";

export default function Badges() {
  return (
    <section className="bg-[#FAF5F0] py-16 border-b border-[#7c3aed]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center justify-items-center">
          
          {/* Badge 1 */}
          <div className="flex items-center gap-4 text-left">
            <div className="w-16 h-16 rounded-full border border-brand-dark/10 flex items-center justify-center bg-[#FBF8FF] text-brand-dark shadow-sm">
              <LuAward className="w-8 h-8 stroke-[1.25]" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-[0.15em] text-brand-dark">
                Certified Life Coach
              </h4>
              <p className="text-brand-text-muted text-xs font-light mt-0.5">
                accredited training
              </p>
            </div>
          </div>

          {/* Badge 2 */}
          <div className="flex items-center gap-4 text-left">
            <div className="w-16 h-16 rounded-full border border-brand-dark/10 flex items-center justify-center bg-[#FBF8FF] text-brand-dark shadow-sm">
              <LuGraduationCap className="w-8 h-8 stroke-[1.25]" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-[0.15em] text-brand-dark">
                Continuing Education
              </h4>
              <p className="text-brand-text-muted text-xs font-light mt-0.5">
                ongoing growth
              </p>
            </div>
          </div>

          {/* Badge 3: Mini certificate frame */}
          <div className="relative w-full max-w-[280px] bg-white border border-[#7c3aed]/20 rounded-md p-4 shadow-md flex flex-col justify-between items-center text-center font-serif text-[10px] select-none hover:shadow-lg transition-shadow duration-300">
            <div className="w-full border-2 border-double border-[#7c3aed]/30 p-2.5 flex flex-col items-center">
              <span className="font-sans text-[8px] uppercase tracking-widest text-[#7c3aed] font-semibold mb-1">
                Certificate of Excellence
              </span>
              
              <div className="h-[1px] w-12 bg-[#7c3aed]/20 my-1" />
              
              <h5 className="font-sans font-bold text-xs text-brand-dark uppercase tracking-wider my-0.5">
                COACH ENERGY
              </h5>
              
              <p className="text-[#6b7280] italic my-0.5 font-sans text-[8px]">
                Certified Life & Business Coach
              </p>
              
              <div className="w-full flex justify-between items-center mt-3 pt-2 border-t border-[#7c3aed]/10 font-sans text-[7px] text-[#9ca3af]">
                <span>Accreditation Board</span>
                {/* Purple ribbon seal */}
                <div className="absolute bottom-3 right-5 flex items-center justify-center bg-brand-purple text-white w-6 h-6 rounded-full shadow-sm">
                  <LuStar className="w-3.5 h-3.5 fill-white" />
                </div>
                <span className="italic pr-6">Coach Energy</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
