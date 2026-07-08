"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LuArrowLeft } from "react-icons/lu";
import Link from "next/link";
import { CiCircleCheck } from "react-icons/ci";

function OTPForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email") || "your email";
    const flow = searchParams.get("flow") || "register";

    const [otp, setOtp] = useState(["", "", "", ""]);
    const [timer, setTimer] = useState(59);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [verified, setVerified] = useState(false);

    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

    // Count down resend timer
    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => setTimer((t) => t - 1), 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    const handleChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return; // numbers only
        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 3) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (
        index: number,
        e: React.KeyboardEvent<HTMLInputElement>,
    ) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            const newOtp = [...otp];
            newOtp[index - 1] = "";
            setOtp(newOtp);
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const code = otp.join("");

        if (code.length < 4) {
            setError("Please enter the full 4-digit verification code.");
            return;
        }

        setIsLoading(true);

        // Mock validation
        setTimeout(() => {
            setIsLoading(false);
            if (code === "1234") {
                setVerified(true);
                setTimeout(() => {
                    if (flow === "forgot-password") {
                        router.push(
                            `/reset-password?email=${encodeURIComponent(email)}`,
                        );
                    } else {
                        router.push("/admin");
                    }
                }, 1000);
            } else {
                setError(
                    "Invalid verification code. Try '1234' for the mockup.",
                );
            }
        }, 1200);
    };

    const handleResend = () => {
        if (timer === 0) {
            setTimer(59);
            setError("");
            setOtp(["", "", "", ""]);
            inputsRef.current[0]?.focus();
        }
    };

    return (
        <div className="flex flex-col space-y-6">
            <div className="space-y-2">
                <Link
                    href={
                        flow === "forgot-password"
                            ? "/forgot-password"
                            : "/register"
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text-muted hover:text-[#7c3aed] transition-colors"
                >
                    <LuArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1E1E2F]">
                    Verify Email
                </h2>
                <p className="text-sm text-brand-text-muted">
                    We sent a verification code to{" "}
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

            {verified ? (
                <div className="flex flex-col items-center justify-center py-6 space-y-3">
                    <CiCircleCheck  className="w-16 h-16 text-green-500 animate-bounce" />
                    <h3 className="text-lg font-semibold text-[#1E1E2F]">
                        Verification Successful
                    </h3>
                    <p className="text-xs text-brand-text-muted">
                        Redirecting you to the next step...
                    </p>
                </div>
            ) : (
                <form onSubmit={handleVerify} className="space-y-6">
                    <div className="flex justify-center gap-3.5">
                        {otp.map((digit, idx) => (
                            <input
                                key={idx}
                                type="text"
                                maxLength={1}
                                value={digit}
                                ref={(el) => {
                                    inputsRef.current[idx] = el;
                                }}
                                onChange={(e) =>
                                    handleChange(idx, e.target.value)
                                }
                                onKeyDown={(e) => handleKeyDown(idx, e)}
                                className="w-14 h-16 text-center text-2xl font-bold bg-white border border-[#7c3aed]/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 focus:border-[#7c3aed] transition-all"
                            />
                        ))}
                    </div>

                    <div className="text-center text-xs text-brand-text-muted">
                        Code matches standard mockup code{" "}
                        <span className="font-semibold text-[#7c3aed]">
                            &apos;1234&apos;
                        </span>
                        .
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white py-3.5 gap-2 text-sm font-semibold shadow-lg shadow-[#7c3aed]/15 transition-all duration-300 active:scale-98 flex items-center justify-center disabled:opacity-50"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            "Verify & Continue"
                        )}
                    </button>

                    <div className="text-center text-xs text-brand-text-muted">
                        Didn&apos;t receive code?{" "}
                        {timer > 0 ? (
                            <span className="text-[#7c3aed] font-semibold">
                                Resend in {timer}s
                            </span>
                        ) : (
                            <button
                                type="button"
                                onClick={handleResend}
                                className="text-[#7c3aed] font-semibold hover:underline"
                            >
                                Resend Code
                            </button>
                        )}
                    </div>
                </form>
            )}
        </div>
    );
}

export default function OTPPage() {
    return (
        <Suspense
            fallback={
                <div className="flex flex-col items-center justify-center py-10 space-y-4">
                    <div className="w-10 h-10 border-4 border-[#7c3aed]/10 border-t-[#7c3aed] rounded-full animate-spin" />
                    <p className="text-xs text-brand-text-muted">
                        Loading verification...
                    </p>
                </div>
            }
        >
            <OTPForm />
        </Suspense>
    );
}
