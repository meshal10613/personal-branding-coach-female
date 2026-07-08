"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuUser, LuMail, LuLock, LuArrowRight, LuSparkles, LuGraduationCap } from "react-icons/lu";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"client" | "coach">("client");
  const [agree, setAgree] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (!agree) {
      setError("Please accept the terms and conditions.");
      return;
    }

    setIsLoading(true);

    // Simulate sending OTP, then navigate to OTP verification screen
    setTimeout(() => {
      setIsLoading(false);
      router.push(`/otp?email=${encodeURIComponent(email)}&flow=register`);
    }, 1200);
  };

  return (
    <div className="flex flex-col space-y-6">
      <div className="text-center space-y-2">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1E1E2F]">
          Create Account
        </h2>
        <p className="text-sm text-brand-text-muted">
          Join Big Coach Energy and align your goals.
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl animate-shake">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Choice Cards */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1E1E2F]/80">
            I want to join as a:
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("client")}
              className={`p-3.5 border rounded-2xl flex flex-col items-center gap-1 text-center transition-all ${
                role === "client"
                  ? "border-[#7c3aed] bg-[#7c3aed]/5 text-[#7c3aed]"
                  : "border-gray-100 hover:bg-[#FAF8FF] text-brand-text-muted"
              }`}
            >
              <LuSparkles className="w-5 h-5" />
              <span className="text-xs font-bold">Coaching Client</span>
            </button>
            <button
              type="button"
              onClick={() => setRole("coach")}
              className={`p-3.5 border rounded-2xl flex flex-col items-center gap-1 text-center transition-all ${
                role === "coach"
                  ? "border-[#7c3aed] bg-[#7c3aed]/5 text-[#7c3aed]"
                  : "border-gray-100 hover:bg-[#FAF8FF] text-brand-text-muted"
              }`}
            >
              <LuGraduationCap className="w-5 h-5" />
              <span className="text-xs font-bold">Brand Coach</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1E1E2F]/80" htmlFor="name">
            Full Name
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-text-muted pointer-events-none">
              <LuUser className="w-4 h-4" />
            </span>
            <input
              id="name"
              type="text"
              placeholder="Goddess Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#7c3aed]/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 focus:border-[#7c3aed] transition-all"
            />
          </div>
        </div>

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
              placeholder="goddess@coach.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#7c3aed]/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 focus:border-[#7c3aed] transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1E1E2F]/80" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-text-muted pointer-events-none">
              <LuLock className="w-4 h-4" />
            </span>
            <input
              id="password"
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#7c3aed]/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 focus:border-[#7c3aed] transition-all"
            />
          </div>
        </div>

        <div className="flex items-start py-1">
          <input
            id="terms"
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded-md border-[#7c3aed]/20 text-[#7c3aed] focus:ring-[#7c3aed]"
          />
          <label htmlFor="terms" className="ml-2 text-xs text-brand-text-muted leading-relaxed">
            I agree to the{" "}
            <Link href="#" className="text-[#7c3aed] font-medium hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="text-[#7c3aed] font-medium hover:underline">
              Privacy Policy
            </Link>
            .
          </label>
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
              Register
              <LuArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-xs text-brand-text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-[#7c3aed] font-semibold hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
