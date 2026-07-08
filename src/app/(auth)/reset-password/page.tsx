"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LuLock, LuArrowRight, LuArrowLeft } from "react-icons/lu";
import { CiCircleCheck } from "react-icons/ci";

function ResetPasswordForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email") || "your email";

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!password || !confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setIsLoading(true);

        // Mock API request
        setTimeout(() => {
            setIsLoading(false);
            setSuccess(true);
            setTimeout(() => {
                router.push("/login");
            }, 1500);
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
                    Cancel & Exit
                </Link>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1E1E2F]">
                    Reset Password
                </h2>
                <p className="text-sm text-brand-text-muted">
                    Set a new password for{" "}
                    <span className="font-semibold text-brand-dark">
                        {email}
                    </span>
                    .
                </p>
            </div>

            {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl animate-shake">
                    {error}
                </div>
            )}

            {success ? (
                <div className="flex flex-col items-center justify-center py-6 space-y-3">
                    <CiCircleCheck className="w-16 h-16 text-green-500 animate-bounce" />
                    <h3 className="text-lg font-semibold text-[#1E1E2F]">
                        Password Updated
                    </h3>
                    <p className="text-xs text-brand-text-muted">
                        Your password has been changed successfully. Redirecting
                        to login...
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <label
                            className="text-xs font-semibold text-[#1E1E2F]/80"
                            htmlFor="password"
                        >
                            New Password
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

                    <div className="space-y-1.5">
                        <label
                            className="text-xs font-semibold text-[#1E1E2F]/80"
                            htmlFor="confirmPassword"
                        >
                            Confirm New Password
                        </label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-text-muted pointer-events-none">
                                <LuLock className="w-4 h-4" />
                            </span>
                            <input
                                id="confirmPassword"
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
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
                                Reset Password
                                <LuArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>
            )}
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense
            fallback={
                <div className="flex flex-col items-center justify-center py-10 space-y-4">
                    <div className="w-10 h-10 border-4 border-[#7c3aed]/10 border-t-[#7c3aed] rounded-full animate-spin" />
                    <p className="text-xs text-brand-text-muted">
                        Loading reset interface...
                    </p>
                </div>
            }
        >
            <ResetPasswordForm />
        </Suspense>
    );
}
