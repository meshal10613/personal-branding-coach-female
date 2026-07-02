export default function AsSeenIn() {
  const brands = [
    { name: "her world", font: "font-serif italic font-medium lowercase" },
    { name: "INSPIRE", font: "font-sans font-black uppercase tracking-[0.2em]" },
    { name: "WOMEN TODAY", font: "font-serif font-semibold uppercase tracking-wider text-xs" },
    { name: "THRIVE MAGAZINE", font: "font-sans font-bold uppercase tracking-tighter" },
    { name: "MINDSET COLLECTIVE", font: "font-serif tracking-widest text-[11px] uppercase font-light" },
    { name: "DREAMER JOURNAL", font: "font-sans font-semibold tracking-wide uppercase text-xs" },
  ];

  return (
    <section className="bg-[#FAF5F0] py-12 border-y border-[#7c3aed]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section label */}
        <span className="block text-[10px] sm:text-xs font-bold tracking-[0.25em] text-brand-purple uppercase mb-8">
          As Seen In
        </span>

        {/* Logos container */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-65 hover:opacity-85 transition-opacity duration-300">
          {brands.map((brand, index) => (
            <div
              key={index}
              className={`text-[#2d2d3f]/70 text-base sm:text-lg select-none hover:text-[#7c3aed] transition-colors duration-200 ${brand.font}`}
            >
              {brand.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
