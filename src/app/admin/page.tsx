"use client";

import { useState } from "react";
import Link from "next/link";
import {
    LuUsers,
    LuCalendar,
    LuTrendingUp,
    LuArrowUpRight,
    LuChevronRight,
    LuExternalLink,
    LuFileText,
    LuClock,
    LuPlus,
    LuSparkles,
    LuX,
    LuHeart,
} from "react-icons/lu";
import { CiCircleCheck } from "react-icons/ci";

export default function AdminOverview() {
    const [inquiries, setInquiries] = useState([
        {
            id: 1,
            name: "Clarissa Vance",
            service: "1:1 Coaching",
            email: "clarissa@company.com",
            status: "Unread",
            time: "10m ago",
        },
        {
            id: 2,
            name: "Helena Rostova",
            service: "Align & Elevate VIP Day",
            email: "helena.r@design.io",
            status: "Unread",
            time: "2h ago",
        },
        {
            id: 3,
            name: "Chloe Dupont",
            service: "The Starter Pack",
            email: "chloe@brandartist.fr",
            status: "Read",
            time: "1d ago",
        },
    ]);

    const [reviewApproved, setReviewApproved] = useState(false);

    const stats = [
        {
            name: "Active Clients",
            value: "14",
            change: "+3 this month",
            icon: LuUsers,
            color: "text-[#7c3aed] bg-[#7c3aed]/10 border-[#7c3aed]/20",
        },
        {
            name: "Scheduled Calls",
            value: "8",
            change: "Next call in 1.5h",
            icon: LuCalendar,
            color: "text-[#f2994a] bg-[#f2994a]/10 border-[#f2994a]/20",
        },
        {
            name: "Monthly Revenue",
            value: "$12,450",
            change: "+18.2% vs last month",
            icon: LuTrendingUp,
            color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
    ];

    const upcomingCalls = [
        {
            id: 1,
            name: "Victoria Pierce",
            type: "1:1 Strategy Alignment",
            time: "2:00 PM - 2:45 PM",
            status: "Confirmed",
            zoom: "https://zoom.us/j/mock123",
        },
        {
            id: 2,
            name: "Sophie Germain",
            type: "Starter Pack Check-in",
            time: "4:00 PM - 4:30 PM",
            status: "Confirmed",
            zoom: "https://zoom.us/j/mock456",
        },
        {
            id: 3,
            name: "Clarissa Vance",
            type: "Discovery Consultation Call",
            time: "Tomorrow, 10:00 AM",
            status: "Pending",
            zoom: "https://zoom.us/j/mock789",
        },
    ];

    return (
        <div className="space-y-8">
            {/* ================= STUNNING MESH GRADIENT BANNER ================= */}
            <div className="relative overflow-hidden bg-gradient-to-tr from-[#7c3aed] via-[#9333ea] to-[#f2994a] rounded-3xl p-6 sm:p-10 text-white shadow-xl shadow-[#7c3aed]/10 group">
                {/* Floating background details */}
                <div className="absolute top-[-30%] right-[-10%] w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-[-20%] left-[30%] w-60 h-60 rounded-full bg-white/10 blur-xl pointer-events-none" />

                {/* SVG Decorative spiral paths */}
                <div className="absolute right-10 top-6 text-white/10 pointer-events-none hidden md:block">
                    <svg
                        width="120"
                        height="120"
                        viewBox="0 0 100 100"
                        fill="none"
                    >
                        <path
                            d="M10 20C40 -5 90 25 70 60C50 95 10 70 30 95"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeDasharray="3 6"
                        />
                    </svg>
                </div>

                <div className="relative z-10 space-y-4 max-w-xl">
                    <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md text-[10px] font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full border border-white/10">
                        <LuSparkles className="w-3.5 h-3.5" /> Alignment
                        Dashboard
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-4.5xl font-bold tracking-tight leading-[1.15]">
                        Embrace your power & impact today.
                    </h2>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light">
                        Your clients are ascending and your booking pipeline is
                        aligned. Monitor your metrics and schedule coaching
                        calls from one central hub.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                        <Link
                            href="/admin/bookings"
                            className="bg-white text-[#7c3aed] hover:bg-[#FAF8FF] font-bold text-xs px-6 py-3 rounded-2xl transition-all shadow-md shadow-[#7c3aed]/10 flex items-center gap-1.5 hover:scale-103"
                        >
                            Calendar Schedule{" "}
                            <LuArrowUpRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/admin/services"
                            className="bg-white/15 hover:bg-white/25 text-white font-semibold text-xs px-6 py-3 rounded-2xl border border-white/15 transition-all flex items-center gap-1.5"
                        >
                            <LuPlus className="w-4 h-4" /> Add Program Tier
                        </Link>
                    </div>
                </div>
            </div>

            {/* ================= KPI STATS CARDS ================= */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((s, idx) => {
                    const Icon = s.icon;
                    return (
                        <div
                            key={s.name}
                            className="bg-white border border-[#7c3aed]/10 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-md hover:border-[#7c3aed]/25 transition-all duration-300 flex items-center justify-between group"
                        >
                            <div className="space-y-1.5">
                                <span className="text-xs font-bold text-brand-text-muted/80">
                                    {s.name}
                                </span>
                                <p className="font-serif text-3xl font-bold text-brand-dark">
                                    {s.value}
                                </p>
                                <span className="text-[10px] text-brand-text-muted font-bold block">
                                    {s.change}
                                </span>
                            </div>
                            <div
                                className={`p-4 rounded-2xl ${s.color} border transition-transform duration-300 group-hover:scale-110`}
                            >
                                <Icon className="w-6 h-6" />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ================= CHART & CALL LIST GRID ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* SVG Custom Revenue/Checkouts Chart */}
                <div className="lg:col-span-8 bg-white border border-[#7c3aed]/10 p-6 sm:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.015)] space-y-6">
                    <div className="flex justify-between items-center flex-wrap gap-3">
                        <div>
                            <h3 className="font-serif text-lg font-bold text-brand-dark">
                                Aligned Business Progression
                            </h3>
                            <p className="text-xs text-brand-text-muted">
                                Earnings statistics comparing projected revenue
                                & checkouts
                            </p>
                        </div>
                        <div className="flex gap-2 text-[10px] font-bold">
                            <span className="flex items-center gap-1">
                                <span className="w-2.5 h-2.5 bg-[#7c3aed] rounded-full inline-block" />{" "}
                                Projected Revenue
                            </span>
                            <span className="flex items-center gap-1">
                                <span className="w-2.5 h-2.5 bg-[#f2994a] rounded-full inline-block" />{" "}
                                Completed Checkouts
                            </span>
                        </div>
                    </div>

                    <div className="w-full h-68 bg-[#FAF9FC]/50 border border-[#7c3aed]/5 rounded-2xl p-4 relative flex flex-col justify-between overflow-hidden">
                        {/* Chart grids */}
                        <div className="relative flex-grow w-full mt-4">
                            <svg
                                className="w-full h-full overflow-visible"
                                viewBox="0 0 500 150"
                                preserveAspectRatio="none"
                            >
                                <defs>
                                    {/* Purple line gradient */}
                                    <linearGradient
                                        id="purpleGrad"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#7c3aed"
                                            stopOpacity="0.2"
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#7c3aed"
                                            stopOpacity="0"
                                        />
                                    </linearGradient>
                                    {/* Orange line gradient */}
                                    <linearGradient
                                        id="orangeGrad"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#f2994a"
                                            stopOpacity="0.15"
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#f2994a"
                                            stopOpacity="0"
                                        />
                                    </linearGradient>
                                </defs>

                                {/* Grid guidelines */}
                                <line
                                    x1="0"
                                    y1="20"
                                    x2="500"
                                    y2="20"
                                    stroke="#7c3aed"
                                    strokeWidth="0.5"
                                    strokeDasharray="4 6"
                                    opacity="0.08"
                                />
                                <line
                                    x1="0"
                                    y1="65"
                                    x2="500"
                                    y2="65"
                                    stroke="#7c3aed"
                                    strokeWidth="0.5"
                                    strokeDasharray="4 6"
                                    opacity="0.08"
                                />
                                <line
                                    x1="0"
                                    y1="110"
                                    x2="500"
                                    y2="110"
                                    stroke="#7c3aed"
                                    strokeWidth="0.5"
                                    strokeDasharray="4 6"
                                    opacity="0.08"
                                />

                                {/* AREA 1 (Purple - Projected) */}
                                <path
                                    d="M 10 135 Q 100 110, 110 95 T 210 75 T 310 50 T 410 35 T 490 15 L 490 145 L 10 145 Z"
                                    fill="url(#purpleGrad)"
                                />

                                {/* AREA 2 (Orange - Completed) */}
                                <path
                                    d="M 10 140 Q 100 120, 110 110 T 210 90 T 310 70 T 410 55 T 490 40 L 490 145 L 10 145 Z"
                                    fill="url(#orangeGrad)"
                                />

                                {/* LINE 1 (Purple) */}
                                <path
                                    d="M 10 135 Q 100 110, 110 95 T 210 75 T 310 50 T 410 35 T 490 15"
                                    fill="none"
                                    stroke="#7c3aed"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />

                                {/* LINE 2 (Orange) */}
                                <path
                                    d="M 10 140 Q 100 120, 110 110 T 210 90 T 310 70 T 410 55 T 490 40"
                                    fill="none"
                                    stroke="#f2994a"
                                    strokeWidth="2.5"
                                    strokeDasharray="1 0"
                                    strokeLinecap="round"
                                />

                                {/* Interactive highlight points */}
                                <circle
                                    cx="210"
                                    cy="75"
                                    r="4.5"
                                    fill="#7c3aed"
                                    stroke="white"
                                    strokeWidth="1.5"
                                />
                                <circle
                                    cx="210"
                                    cy="90"
                                    r="4"
                                    fill="#f2994a"
                                    stroke="white"
                                    strokeWidth="1.5"
                                />

                                <circle
                                    cx="310"
                                    cy="50"
                                    r="4.5"
                                    fill="#7c3aed"
                                    stroke="white"
                                    strokeWidth="1.5"
                                />
                                <circle
                                    cx="310"
                                    cy="70"
                                    r="4"
                                    fill="#f2994a"
                                    stroke="white"
                                    strokeWidth="1.5"
                                />

                                <circle
                                    cx="490"
                                    cy="15"
                                    r="5"
                                    fill="#7c3aed"
                                    stroke="white"
                                    strokeWidth="2"
                                />
                                <circle
                                    cx="490"
                                    cy="40"
                                    r="4.5"
                                    fill="#f2994a"
                                    stroke="white"
                                    strokeWidth="2"
                                />
                            </svg>
                        </div>

                        {/* X-axis indicators */}
                        <div className="flex justify-between text-[10px] font-bold text-brand-text-muted mt-2 border-t border-gray-100/80 pt-2 px-1">
                            <span>Jan ($4.2k)</span>
                            <span>Feb ($5.8k)</span>
                            <span>Mar ($6.9k)</span>
                            <span>Apr ($9.5k)</span>
                            <span>May ($10.8k)</span>
                            <span>Jun ($12.4k)</span>
                        </div>
                    </div>

                    {/* Program Distribution */}
                    <div className="space-y-3.5">
                        <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                            Program Enrollment Share
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="p-4 bg-brand-cream/50 border border-[#7c3aed]/10 rounded-2xl space-y-2">
                                <div className="flex justify-between text-xs font-bold">
                                    <span>1:1 Coaching</span>
                                    <span className="text-[#7c3aed]">50%</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-[#7c3aed] to-[#9333ea] rounded-full"
                                        style={{ width: "50%" }}
                                    ></div>
                                </div>
                            </div>

                            <div className="p-4 bg-brand-cream/50 border border-[#7c3aed]/10 rounded-2xl space-y-2">
                                <div className="flex justify-between text-xs font-bold">
                                    <span>The Starter Pack</span>
                                    <span className="text-[#f2994a]">30%</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-[#f2994a] rounded-full"
                                        style={{ width: "30%" }}
                                    ></div>
                                </div>
                            </div>

                            <div className="p-4 bg-brand-cream/50 border border-[#7c3aed]/10 rounded-2xl space-y-2">
                                <div className="flex justify-between text-xs font-bold">
                                    <span>VIP Alignment Day</span>
                                    <span className="text-emerald-600">
                                        20%
                                    </span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-emerald-500 rounded-full"
                                        style={{ width: "20%" }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Today's appointments panel */}
                <div className="lg:col-span-4 bg-white border border-[#7c3aed]/10 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.015)] flex flex-col justify-between h-full space-y-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="font-serif text-lg font-bold text-brand-dark">
                                Today&apos;s Sessions
                            </h3>
                            <p className="text-xs text-brand-text-muted">
                                Manage calls and check connections
                            </p>
                        </div>
                        <Link
                            href="/admin/bookings"
                            className="text-[#7c3aed] hover:underline font-bold text-xs flex items-center"
                        >
                            View all <LuChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Agenda timeline list */}
                    <div className="space-y-4 flex-grow relative pl-3.5 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#7c3aed]/10">
                        {upcomingCalls.map((call) => (
                            <div
                                key={call.id}
                                className="p-4 bg-[#FAF9FC]/30 border border-gray-100/80 rounded-2xl hover:border-[#7c3aed]/20 transition-all duration-300 space-y-3 relative group"
                            >
                                {/* Timeline node */}
                                <div className="absolute left-[-21px] top-4 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#7c3aed] flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 bg-[#7c3aed] rounded-full" />
                                </div>

                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-xs font-bold text-brand-dark">
                                            {call.name}
                                        </h4>
                                        <p className="text-[10px] text-brand-text-muted font-bold">
                                            {call.type}
                                        </p>
                                    </div>
                                    <span
                                        className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full ${
                                            call.status === "Confirmed"
                                                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                                : "bg-amber-50 text-amber-600 border border-amber-100"
                                        }`}
                                    >
                                        {call.status}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center text-[10px] text-brand-text-muted pt-1 border-t border-gray-50/50">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <LuClock className="w-3.5 h-3.5 text-[#7c3aed]" />
                                        {call.time}
                                    </span>
                                    <a
                                        href={call.zoom}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm"
                                    >
                                        Join zoom{" "}
                                        <LuExternalLink className="w-2.5 h-2.5" />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 bg-[#f2994a]/5 border border-[#f2994a]/20 rounded-2xl flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#f2994a]/10 text-[#f2994a] rounded-xl flex items-center justify-center font-bold shrink-0">
                            💡
                        </div>
                        <p className="text-[10px] text-brand-dark leading-relaxed font-semibold">
                            You have{" "}
                            <span className="font-bold text-[#f2994a]">
                                2 unread inquiries
                            </span>{" "}
                            waiting in your CRM tray. Checking them within 4
                            hours increases booking chance.
                        </p>
                    </div>
                </div>
            </div>

            {/* ================= CRM LEADS & TESTIMONIAL WIDGETS ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Recent CRM inquiries */}
                <div className="bg-white border border-[#7c3aed]/10 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.015)] space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="font-serif text-lg font-bold text-brand-dark">
                            Recent Inquiries
                        </h3>
                        <Link
                            href="/admin/inquiries"
                            className="text-[#7c3aed] hover:underline font-bold text-xs flex items-center"
                        >
                            CRM Inbox <LuChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="divide-y divide-gray-50">
                        {inquiries.map((inq) => (
                            <div
                                key={inq.id}
                                className="py-3 flex justify-between items-center first:pt-0 last:pb-0"
                            >
                                <div className="space-y-0.5">
                                    <p className="text-xs font-bold text-brand-dark">
                                        {inq.name}
                                    </p>
                                    <p className="text-[10px] text-brand-text-muted font-bold">
                                        {inq.service}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-[9px] text-brand-text-muted font-semibold">
                                        {inq.time}
                                    </span>
                                    <span
                                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                            inq.status === "Unread"
                                                ? "bg-purple-50 text-purple-600 font-bold border border-purple-100"
                                                : "bg-gray-50 text-gray-500"
                                        }`}
                                    >
                                        {inq.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Testimonials Approval */}
                <div className="bg-white border border-[#7c3aed]/10 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.015)] space-y-4 flex flex-col justify-between">
                    <div className="space-y-1">
                        <h3 className="font-serif text-lg font-bold text-brand-dark">
                            Testimonials Approval
                        </h3>
                        <p className="text-xs text-brand-text-muted">
                            Approve reviews to feature directly on your homepage
                            reviews section
                        </p>
                    </div>

                    {reviewApproved ? (
                        <div className="p-8 text-center bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-2 flex flex-col items-center justify-center animate-fade-in-up">
                            <span className="text-2xl text-emerald-500">
                                ✨
                            </span>
                            <p className="text-xs font-bold text-emerald-700">
                                Review successfully featured on homepage!
                            </p>
                            <button
                                onClick={() => setReviewApproved(false)}
                                className="text-[10px] text-[#7c3aed] font-bold hover:underline"
                            >
                                Reset widget
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="p-4 bg-brand-cream border border-[#f2994a]/10 rounded-2xl space-y-2.5 relative group">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-brand-dark">
                                        Leona Hart (Mindset Client)
                                    </span>
                                    <div className="flex items-center gap-0.5 text-brand-orange text-xs">
                                        {Array.from({ length: 5 }).map(
                                            (_, i) => (
                                                <span key={i}>★</span>
                                            ),
                                        )}
                                    </div>
                                </div>
                                <p className="text-xs text-brand-text-muted italic leading-relaxed font-semibold">
                                    &quot;Meshal helped me tap into a level of
                                    alignment I didn&apos;t know was possible.
                                    My agency sales grew by 40% in just two
                                    months!&quot;
                                </p>
                            </div>

                            <div className="flex justify-end gap-2.5">
                                <button className="text-xs font-semibold text-brand-text-muted hover:text-brand-dark px-4 py-2.5 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                                    Reject
                                </button>
                                <button
                                    onClick={() => setReviewApproved(true)}
                                    className="text-xs font-semibold bg-[#7c3aed] text-white hover:bg-[#6d28d9] px-4.5 py-2.5 rounded-xl transition-all shadow-md shadow-[#7c3aed]/10 flex items-center gap-1"
                                >
                                    <CiCircleCheck className="w-3.5 h-3.5" />{" "}
                                    Approve & Feature
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
