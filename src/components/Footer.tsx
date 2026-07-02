"use client";

import { useState } from "react";
import Link from "next/link";
import {
    LuInstagram,
    LuFacebook,
    LuYoutube,
    LuHeart,
    LuArrowUpRight,
} from "react-icons/lu";
import { Button } from "./ui/button";

export default function Footer() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail("");
        }
    };

    const quickLinks = [
        { name: "About Me", href: "#about" },
        { name: "Coaching", href: "#coaching" },
        { name: "Resources", href: "#resources" },
        { name: "Reviews", href: "#reviews" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <footer
            id="contact"
            className="bg-[#FAF5F0] pt-24 pb-8 border-t border-brand-purple/10"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Footer Top Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-brand-purple/10">
                    {/* Left Column: Stay Connected Newsletter */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="space-y-3">
                            <h3 className="font-script text-brand-purple text-4xl sm:text-5xl transform -rotate-1 origin-left">
                                Let&apos;s stay connected!
                            </h3>
                            <p className="text-brand-text-muted text-sm sm:text-base font-light leading-relaxed max-w-sm">
                                Get inspiration, coaching tips and updates
                                straight to your inbox.
                            </p>
                        </div>

                        {/* Newsletter form */}
                        {!subscribed ? (
                            <form
                                onSubmit={handleSubscribe}
                                className="flex flex-col sm:flex-row gap-3 max-w-md"
                            >
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    className="flex-1 bg-white border border-brand-purple/10 rounded-full px-6 py-4 text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple placeholder-[#9ca3af] transition-all"
                                />
                                <Button
                                    type="submit"
                                    className="h-auto rounded-full bg-brand-purple hover:bg-brand-purple-hover text-white px-6 py-4 gap-2 text-sm font-semibold shadow-md shadow-brand-purple/15 transition-all"
                                >
                                    Subscribe
                                    <LuArrowUpRight className="w-4 h-4" />
                                </Button>
                            </form>
                        ) : (
                            <div className="p-4 bg-brand-purple/5 text-brand-purple border border-brand-purple/10 rounded-2xl max-w-md text-sm font-medium animate-fade-in-up">
                                Thank you! You&apos;ve been subscribed to our
                                newsletter. ✨
                            </div>
                        )}
                    </div>

                    {/* Spacer */}
                    <div className="hidden lg:block lg:col-span-1" />

                    {/* Middle Column: Quick Links */}
                    <div className="lg:col-span-3 space-y-4">
                        <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-brand-dark">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-brand-text-muted hover:text-brand-purple text-sm font-light transition-colors duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Column: Connect Socials & Circular Badge */}
                    <div className="lg:col-span-3 flex flex-col justify-between gap-8 sm:flex-row lg:flex-col items-start lg:items-end">
                        <div className="space-y-4 lg:text-right">
                            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-brand-dark lg:text-right">
                                Connect
                            </h4>

                            {/* Social icons row */}
                            <div className="flex gap-4">
                                <Link
                                    href="#"
                                    className="w-10 h-10 rounded-full border border-brand-dark/10 flex items-center justify-center text-brand-dark hover:text-brand-purple hover:border-brand-purple/35 transition-all"
                                >
                                    <LuInstagram className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="#"
                                    className="w-10 h-10 rounded-full border border-brand-dark/10 flex items-center justify-center text-brand-dark hover:text-brand-purple hover:border-brand-purple/35 transition-all"
                                >
                                    <LuFacebook className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="#"
                                    className="w-10 h-10 rounded-full border border-brand-dark/10 flex items-center justify-center text-brand-dark hover:text-brand-purple hover:border-brand-purple/35 transition-all"
                                >
                                    <LuYoutube className="w-4 h-4" />
                                </Link>
                            </div>

                            <div className="pt-2">
                                <a
                                    href="mailto:hello@coachenergy.com"
                                    className="text-brand-dark hover:text-brand-purple text-sm font-medium transition-colors"
                                >
                                    hello@coachenergy.com
                                </a>
                            </div>
                        </div>

                        {/* Circular badge in footer */}
                        <div className="relative w-24 h-24 bg-white rounded-full shadow-md border border-brand-purple/10 flex items-center justify-center p-1">
                            <div className="relative w-full h-full flex items-center justify-center">
                                <svg
                                    className="w-full h-full animate-spin"
                                    style={{ animationDuration: "25s" }}
                                    viewBox="0 0 100 100"
                                >
                                    <path
                                        id="footerBadgePath"
                                        d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                                        fill="none"
                                    />
                                    <text className="font-sans text-[7.5px] uppercase font-bold tracking-[0.14em] fill-brand-dark">
                                        <textPath
                                            href="#footerBadgePath"
                                            startOffset="0%"
                                        >
                                            Coach Energy • Confidence • Purpose
                                            •
                                        </textPath>
                                    </text>
                                </svg>
                                <div className="absolute flex items-center justify-center w-8 h-8 bg-brand-purple-light rounded-full text-brand-purple">
                                    <LuHeart className="w-3.5 h-3.5 fill-brand-purple" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom Rights */}
                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs text-brand-text-muted font-light">
                    <span>
                        &copy; {new Date().getFullYear()} Coach Energy. All
                        Rights Reserved.
                    </span>
                    <div className="flex gap-6">
                        <Link
                            href="#"
                            className="hover:text-brand-purple transition-colors"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="#"
                            className="hover:text-brand-purple transition-colors"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
