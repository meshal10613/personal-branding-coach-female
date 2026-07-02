"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LuMenu, LuX, LuArrowUpRight, LuChevronRight, LuInstagram, LuFacebook, LuYoutube } from "react-icons/lu";
import { Button } from "./ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Coaching", href: "#coaching" },
    { name: "Resources", href: "#resources" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FBF8FF]/80 backdrop-blur-md border-b border-[#7c3aed]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Professional Logo (Icon + Text) */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-orange shadow-md shadow-brand-purple/10 group-hover:scale-105 transition-transform duration-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    {/* Stylized Heart Outline orbiting a Lightning Bolt */}
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3" />
                    <path
                      d="M12 5.5c-1.5-1.5-4-1.5-5.5 0s-1.5 4 0 5.5L12 16.5l5.5-5.5c1.5-1.5 1.5-4 0-5.5s-4-1.5-5.5 0z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M12 7.5L10 12.5h3L11 17.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-dark">
                  Coach <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-orange font-extrabold">Energy</span>
                </span>
              </Link>
            </div>

            {/* Desktop Nav Links - Styled as a Pill-shaped Menu from mockup */}
            <nav className="hidden md:flex items-center bg-[#FAF7F5] border border-brand-purple/10 px-1 py-1 rounded-full shadow-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-5 py-2 rounded-full text-sm font-medium text-brand-dark hover:text-brand-purple hover:bg-brand-purple/5 transition-all duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center">
              <Link href="#contact">
                <Button className="rounded-full bg-brand-purple hover:bg-brand-purple-hover text-white px-6 py-5 gap-2 text-sm font-medium shadow-md shadow-brand-purple/20 transition-all duration-300 hover:scale-102">
                  Work With Me
                  <span className="flex items-center justify-center bg-white text-brand-purple rounded-full p-0.5 w-5 h-5">
                    <LuArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Button>
              </Link>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(true)}
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-full text-brand-dark hover:text-brand-purple hover:bg-brand-purple/5 focus:outline-none transition-colors"
                aria-label="Open main menu"
              >
                <LuMenu className="block h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Redesigned Premium Mobile Menu Drawer (Slides from right, with backdrop blur) */}
      <div className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ease-in-out ${isOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"}`}>
        
        {/* Dark Backdrop Blur overlay */}
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-brand-dark/45 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
        />

        {/* Drawer Content */}
        <div className={`absolute top-0 right-0 w-[85%] max-w-sm h-full bg-[#FBF8FF] shadow-2xl p-6 flex flex-col justify-between transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
          
          {/* Header row in drawer */}
          <div className="flex items-center justify-between pb-6 border-b border-brand-purple/10">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-orange shadow-md shadow-brand-purple/10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3" />
                  <path
                    d="M12 5.5c-1.5-1.5-4-1.5-5.5 0s-1.5 4 0 5.5L12 16.5l5.5-5.5c1.5-1.5 1.5-4 0-5.5s-4-1.5-5.5 0z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M12 7.5L10 12.5h3L11 17.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-brand-dark">
                Coach <span className="text-brand-purple font-extrabold">Energy</span>
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full text-brand-dark hover:text-brand-purple hover:bg-brand-purple/5 transition-colors"
              aria-label="Close menu"
            >
              <LuX className="h-6 w-6" />
            </button>
          </div>

          {/* Tagline/Brand highlight in menu */}
          <div className="py-4 text-center">
            <p className="font-script text-brand-purple text-3xl transform -rotate-1">
              Step into your Big Coach Energy.
            </p>
          </div>

          {/* Navigation Links list */}
          <nav className="flex-grow py-6 overflow-y-auto space-y-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-semibold text-brand-dark hover:text-brand-purple hover:bg-brand-purple/5 transition-all duration-300 transform translate-x-0 active:scale-98"
                style={{
                  transitionDelay: `${index * 50}ms`,
                }}
              >
                <span>{link.name}</span>
                <LuChevronRight className="w-4 h-4 text-brand-text-muted group-hover:text-brand-purple" />
              </Link>
            ))}
          </nav>

          {/* Bottom actions & socials */}
          <div className="pt-6 border-t border-brand-purple/10 space-y-6">
            <Link href="#contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full rounded-full bg-brand-purple hover:bg-brand-purple-hover text-white py-6 gap-2 text-base font-medium shadow-md transition-all justify-center">
                Work With Me
                <span className="flex items-center justify-center bg-white text-brand-purple rounded-full p-0.5 w-5 h-5">
                  <LuArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Button>
            </Link>

            {/* Social Links */}
            <div className="flex justify-center gap-6 pt-2">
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
            
            <div className="text-center text-[10px] text-brand-text-muted">
              hello@coachenergy.com
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
