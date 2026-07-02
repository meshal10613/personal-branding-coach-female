import Image from "next/image";
import Link from "next/link";
import { LuUser, LuUsers, LuDownload, LuArrowRight } from "react-icons/lu";
import { Card, CardContent } from "./ui/card";

export default function Services() {
    const offerings = [
        {
            title: "1:1 Coaching",
            description:
                "Personalized coaching to help you break through, build confidence and create your dream life.",
            image: "/images/coaching-1on1.jpg",
            icon: LuUser,
            iconBg: "bg-brand-purple-light text-brand-purple",
            iconBorder: "border-brand-purple-light",
            link: "#contact",
            colorClass: "text-brand-purple hover:text-brand-purple-hover",
            badge: "Exclusive 1-on-1",
        },
        {
            title: "Group Coaching",
            description:
                "Join a powerful group experience with support, accountability and expert guidance.",
            image: "/images/coaching-group.jpg",
            icon: LuUsers,
            iconBg: "bg-brand-orange-light text-brand-orange",
            iconBorder: "border-brand-orange-light",
            link: "#contact",
            colorClass: "text-brand-orange hover:text-[#d97706]",
            badge: "Community Group",
        },
        {
            title: "Digital Resources",
            description:
                "Courses, workbooks and tools designed to help you grow at your own pace.",
            image: "/images/coaching-digital.jpg",
            icon: LuDownload,
            iconBg: "bg-brand-purple-light text-brand-purple",
            iconBorder: "border-brand-purple-light",
            link: "#resources",
            colorClass: "text-brand-purple hover:text-brand-purple-hover",
            badge: "Self-Paced Resources",
        },
    ];

    return (
        <section
            id="coaching"
            className="py-24 bg-[#FBF8FF] relative overflow-hidden"
        >
            {/* Decorative Grid Background Pattern */}
            <div className="absolute left-10 top-20 text-brand-purple/5 pointer-events-none hidden md:block">
                <svg
                    width="200"
                    height="200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <pattern
                            id="services-grid"
                            width="20"
                            height="20"
                            patternUnits="userSpaceOnUse"
                        >
                            <circle cx="2" cy="2" r="1.5" fill="currentColor" />
                        </pattern>
                    </defs>
                    <rect width="200" height="200" fill="url(#services-grid)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section Header */}
                <div className="text-center mb-16 space-y-4 animate-fade-in-up">
                    <div className="flex items-center justify-center gap-2 text-brand-orange">
                        {/* Left sparkles */}
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"
                                fill="currentColor"
                            />
                        </svg>
                        <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-brand-purple uppercase">
                            Ways We Can Work Together
                        </span>
                        {/* Right sparkles */}
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"
                                fill="currentColor"
                            />
                        </svg>
                    </div>
                    {/* Wavy Underline Separator */}
                    <div className="flex justify-center">
                        <svg
                            className="w-48 h-3 text-brand-purple/30"
                            viewBox="0 0 200 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M2 10C35 3.5 70 1.5 105 10C140 10.5 170 1.5 198 10"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                </div>

                {/* Offerings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {offerings.map((item, idx) => {
                        const IconComponent = item.icon;
                        const isOrange =
                            item.colorClass.includes("brand-orange");
                        const btnStyles = isOrange
                            ? "border-brand-orange/20 text-brand-orange hover:bg-brand-orange hover:border-brand-orange hover:shadow-lg hover:shadow-brand-orange/15"
                            : "border-brand-purple/20 text-brand-purple hover:bg-brand-purple hover:border-brand-purple hover:shadow-lg hover:shadow-brand-purple/15";
                        const delayClass =
                            idx === 0
                                ? "animation-delay-100"
                                : idx === 1
                                  ? "animation-delay-200"
                                  : "animation-delay-300";

                        return (
                            <Card
                                key={idx}
                                className={`group overflow-hidden rounded-[32px] border border-white/50 bg-white/70 backdrop-blur-md shadow-sm hover:shadow-2xl hover:shadow-brand-purple/5 hover:-translate-y-3 transition-all duration-500 flex flex-col h-full animate-fade-in-up ${delayClass}`}
                            >
                                {/* Image container */}
                                <div className="relative w-full h-[250px] overflow-hidden">
                                    {/* Floating Pill Badge */}
                                    <span
                                        className={`absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest text-white shadow-md backdrop-blur-md ${isOrange ? "bg-brand-orange/95" : "bg-brand-purple/95"}`}
                                    >
                                        {item.badge}
                                    </span>

                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out"
                                        sizes="(max-w-768px) 100vw, 33vw"
                                    />
                                </div>

                                {/* Card details */}
                                <CardContent className="pt-10 pb-8 px-6 flex flex-col flex-1 justify-between space-y-6 relative overflow-hidden">
                                    {/* Premium Translucent Watermark Index */}
                                    <span className="absolute right-6 bottom-20 text-7xl font-extrabold font-serif text-brand-purple/5 group-hover:text-brand-purple/8 transition-colors duration-500 pointer-events-none select-none">
                                        {`0${idx + 1}`}
                                    </span>

                                    <div className="space-y-3 relative z-10">
                                        <h3 className="font-serif text-2xl font-bold text-brand-dark group-hover:text-brand-purple transition-colors duration-200">
                                            {item.title}
                                        </h3>
                                        <p className="text-brand-text-muted text-sm sm:text-base leading-relaxed font-light">
                                            {item.description}
                                        </p>
                                    </div>

                                    <div className="pt-2 relative z-10">
                                        <Link
                                            href={item.link}
                                            className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border text-xs font-extrabold uppercase tracking-wider transition-all duration-300 hover:text-white ${btnStyles}`}
                                        >
                                            Learn More
                                            <LuArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
