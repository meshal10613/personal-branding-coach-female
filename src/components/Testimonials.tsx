import Image from "next/image";

export default function Testimonials() {
  const reviews = [
    {
      quote: "Coach Energy helped me truly believe in myself and take action. My business—and my life—have changed in the best way possible!",
      author: "Jessica M.",
      role: "Entrepreneur",
      image: "/images/testimonial-1.jpg",
    },
    {
      quote: "The clarity I gained through coaching helped me make bold decisions and create a life that feels aligned and exciting every day.",
      author: "Sarah T.",
      role: "Marketing Strategist",
      image: "/images/testimonial-2.jpg",
    },
    {
      quote: "I feel more confident, focused and empowered than I've ever been. I couldn't recommend Coach Energy enough!",
      author: "Emily R.",
      role: "Small Business Owner",
      image: "/images/testimonial-3.jpg",
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-[#F7F2EC]/40 relative overflow-hidden">
      {/* Background swirl */}
      <div className="absolute top-20 left-10 text-brand-purple/5 pointer-events-none hidden md:block">
        <svg width="200" height="200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
        </svg>
      </div>
      {/* Background Big Quote Mark Watermark */}
      <div className="absolute right-10 bottom-10 text-brand-orange/5 pointer-events-none hidden lg:block">
        <svg width="240" height="180" viewBox="0 0 45 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 0C10 0 3 6.5 3 14.5C3 18.5 5.5 21.5 8.5 21.5C11.5 21.5 13.5 19 13.5 16C13.5 12.5 10.5 11.5 9 11.5C9.5 7.5 13 4 17 3.5L18 0ZM40 0C32 0 25 6.5 25 14.5C25 18.5 27.5 21.5 30.5 21.5C33.5 21.5 35.5 19 35.5 16C35.5 12.5 32.5 11.5 31 11.5C31.5 7.5 35 4 39 3.5L40 0Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-brand-purple uppercase">
            Kind Words
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-brand-dark">
            Real stories.{" "}
            <span className="relative inline-block">
              <span className="font-script text-brand-purple text-5xl sm:text-6xl inline-block transform -rotate-1">
                Real results.
              </span>
              {/* Double underline SVG */}
              <svg className="absolute left-0 -bottom-2.5 w-full h-3 text-brand-orange/60" viewBox="0 0 100 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 5C25 1 60 1 98 5 M6 9C30 5 65 5 92 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] p-8 border border-brand-purple/5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between items-center text-center space-y-8"
            >
              {/* Quote marks SVG icon */}
              <div className="text-brand-purple/10">
                <svg width="45" height="35" viewBox="0 0 45 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 0C10 0 3 6.5 3 14.5C3 18.5 5.5 21.5 8.5 21.5C11.5 21.5 13.5 19 13.5 16C13.5 12.5 10.5 11.5 9 11.5C9.5 7.5 13 4 17 3.5L18 0ZM40 0C32 0 25 6.5 25 14.5C25 18.5 27.5 21.5 30.5 21.5C33.5 21.5 35.5 19 35.5 16C35.5 12.5 32.5 11.5 31 11.5C31.5 7.5 35 4 39 3.5L40 0Z" />
                </svg>
              </div>

              {/* Text content */}
              <p className="text-brand-text-muted text-sm sm:text-base leading-relaxed italic font-light flex-1">
                "{review.quote}"
              </p>

              {/* Author info */}
              <div className="flex flex-col items-center gap-3">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-brand-purple/10 shadow-inner">
                  <Image
                    src={review.image}
                    alt={review.author}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-brand-dark">
                    {review.author}
                  </h4>
                  <p className="text-brand-text-muted text-xs uppercase tracking-wider font-medium mt-0.5">
                    {review.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
