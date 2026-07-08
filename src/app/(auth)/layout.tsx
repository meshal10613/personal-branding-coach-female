"use client";

import Link from "next/link";
import { LuHeart } from "react-icons/lu";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FBF8FF] relative overflow-hidden font-sans select-none">
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#7c3aed]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#f2994a]/5 blur-3xl pointer-events-none" />
      
      {/* Decorative Ornaments */}
      <div className="absolute top-20 right-20 text-[#7c3aed]/10 pointer-events-none hidden md:block animate-float">
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
        </svg>
      </div>
      <div className="absolute bottom-20 left-20 text-[#f2994a]/10 pointer-events-none hidden md:block animate-float animation-delay-300">
        <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
          <path d="M10 50C30 20 70 80 90 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Header / Logo */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10 relative">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7c3aed] to-[#f2994a] shadow-md shadow-[#7c3aed]/10 group-hover:scale-105 transition-transform duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
              <path
                d="M12 5.5c-1.5-1.5-4-1.5-5.5 0s-1.5 4 0 5.5L12 16.5l5.5-5.5c1.5-1.5 1.5-4 0-5.5s-4-1.5-5.5 0z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
          <span className="font-serif text-lg font-bold tracking-tight text-[#1E1E2F]">
            Coach<span className="text-[#7c3aed]">Energy</span>
          </span>
        </Link>
        
        <Link 
          href="/" 
          className="text-xs font-semibold tracking-wider uppercase text-brand-text-muted hover:text-[#7c3aed] transition-colors duration-200"
        >
          ← Back to Website
        </Link>
      </header>

      {/* Main Form Area */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 z-10 relative">
        <div className="w-full max-w-md bg-white/70 backdrop-blur-xl border border-[#7c3aed]/10 shadow-2xl rounded-3xl p-8 sm:p-10 animate-fade-in-up">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center text-xs text-brand-text-muted/60 z-10 relative">
        <p>© 2026 Big Coach Energy. All Rights Reserved. Designed for alignment.</p>
      </footer>
    </div>
  );
}
