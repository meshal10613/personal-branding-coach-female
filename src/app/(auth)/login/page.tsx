"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuMail, LuLock, LuEye, LuEyeOff, LuArrowRight } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    
    // Simulate API delay, then redirect to admin dashboard
    setTimeout(() => {
      setIsLoading(false);
      router.push("/admin");
    }, 1200);
  };

  return (
    <div className="flex flex-col space-y-6">
      <div className="text-center space-y-2">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1E1E2F]">
          Welcome Back
        </h2>
        <p className="text-sm text-brand-text-muted">
          Sign in to step back into your Big Coach Energy.
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl animate-shake">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1E1E2F]/80" htmlFor="email">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-text-muted pointer-events-none">
              <LuMail className="w-4 h-4" />
            </span>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#7c3aed]/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 focus:border-[#7c3aed] transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-[#1E1E2F]/80" htmlFor="password">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs text-[#7c3aed] hover:underline font-medium"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-text-muted pointer-events-none">
              <LuLock className="w-4 h-4" />
            </span>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-white border border-[#7c3aed]/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 focus:border-[#7c3aed] transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-brand-text-muted hover:text-[#7c3aed] transition-colors"
            >
              {showPassword ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white py-3.5 gap-2 text-sm font-semibold shadow-lg shadow-[#7c3aed]/15 transition-all duration-300 active:scale-98 flex items-center justify-center disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              Sign In
              <LuArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-gray-100"></div>
        <span className="flex-shrink mx-4 text-brand-text-muted text-xs">Or continue with</span>
        <div className="flex-grow border-t border-gray-100"></div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setIsLoading(true);
            setTimeout(() => {
              setIsLoading(false);
              router.push("/admin");
            }, 800);
          }}
          className="flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-2xl text-xs font-semibold text-[#1E1E2F] hover:bg-[#FAF8FF] transition-all duration-300"
        >
          <FcGoogle className="w-4 h-4" />
          Google
        </button>
        <button
          type="button"
          onClick={() => {
            setIsLoading(true);
            setTimeout(() => {
              setIsLoading(false);
              router.push("/admin");
            }, 800);
          }}
          className="flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-2xl text-xs font-semibold text-[#1E1E2F] hover:bg-[#FAF8FF] transition-all duration-300"
        >
          <FaApple className="w-4 h-4" />
          Apple
        </button>
      </div>

      <p className="text-center text-xs text-brand-text-muted">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-[#7c3aed] font-semibold hover:underline">
          Create account
        </Link>
      </p>
    </div>
  );
}
