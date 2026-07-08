"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuMail, LuArrowRight, LuArrowLeft } from "react-icons/lu";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    // Simulate sending OTP/code
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      router.push(`/otp?email=${encodeURIComponent(email)}&flow=forgot-password`);
    }, 1200);
  };

  return (
    <div className="flex flex-col space-y-6">
      <div className="space-y-2">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text-muted hover:text-[#7c3aed] transition-colors"
        >
          <LuArrowLeft className="w-3.5 h-3.5" />
          Back to Sign In
        </Link>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1E1E2F]">
          Forgot Password
        </h2>
        <p className="text-sm text-brand-text-muted">
          No worries! Enter your email and we&apos;ll send you a verification code to reset it.
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl animate-shake">
          {error}
        </div>
      )}

      {success ? (
        <div className="p-3 bg-green-50 border border-green-200 text-green-700 text-xs rounded-xl">
          Code sent successfully! Redirecting...
        </div>
      ) : (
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
                placeholder="goddess@coach.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-[#7c3aed]/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 focus:border-[#7c3aed] transition-all"
              />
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
                Send Code
                <LuArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
