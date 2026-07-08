"use client";

import { useState, useEffect } from "react";
import {
    LuInbox,
    LuMail,
    LuMessageSquare,
    LuTrash2,
    LuSend,
    LuSparkles,
    LuClock,
    LuGlobe,
    LuCornerUpLeft,
} from "react-icons/lu";
import { CiCircleCheck } from "react-icons/ci";

interface Inquiry {
    id: number;
    name: string;
    email: string;
    business: string;
    message: string;
    status: "Unread" | "Read" | "Replied";
    time: string;
    replyText?: string;
    replyTime?: string;
}

export default function InquiriesPage() {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [selectedIdx, setSelectedIdx] = useState<number>(0);
    const [replyInput, setReplyInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const defaultInquiries: Inquiry[] = [
            {
                id: 1,
                name: "Clarissa Vance",
                email: "clarissa@company.com",
                business: "Corporate Transition Strategy",
                message:
                    "Hi Meshal, I've been working as a corporate lawyer for 8 years but I want to transition to offering brand consultation privately. I love your 'Big Coach Energy' concept. Would love to speak about the Align & Elevate VIP Day program.",
                status: "Unread",
                time: "10m ago",
            },
            {
                id: 2,
                name: "Helena Rostova",
                email: "helena.r@design.io",
                business: "UX/UI Design Agency Boutique",
                message:
                    "Hello Coach, I want to step into high-ticket clients. I'm struggle with packaging. I want to build confidence in pitching $10k+ retaining fees. Looking forward to our call next Sunday.",
                status: "Unread",
                time: "2h ago",
            },
            {
                id: 3,
                name: "Chloe Dupont",
                email: "chloe@brandartist.fr",
                business: "French Patisserie & Styling",
                message:
                    "I completed the Starter Pack workbook alignment check. Looking for feedback on my brand pillars description layout.",
                status: "Read",
                time: "1d ago",
            },
            {
                id: 4,
                name: "Rebecca Lint",
                email: "rebecca@lintmedia.com",
                business: "Social Media Agency",
                message:
                    "I am ready to upgrade from my current Starter Pack program to your full 1:1 strategy retainer. Let's arrange a booking to transition.",
                status: "Replied",
                time: "3d ago",
                replyText:
                    "Hi Rebecca! I would be absolutely thrilled to transition you to our monthly alignment retainer partnership. I have updated your account parameters. Let's map out our execution steps on Tuesday.",
                replyTime: "3d ago",
            },
        ];

        const stored = localStorage.getItem("coaching_inquiries");
        if (stored) {
            setInquiries(JSON.parse(stored));
        } else {
            setInquiries(defaultInquiries);
            localStorage.setItem(
                "coaching_inquiries",
                JSON.stringify(defaultInquiries),
            );
        }
    }, []);

    const saveInquiries = (updated: Inquiry[]) => {
        setInquiries(updated);
        localStorage.setItem("coaching_inquiries", JSON.stringify(updated));
    };

    const activeInquiry = inquiries[selectedIdx] || null;

    // Auto-mark unread as read when viewed
    useEffect(() => {
        if (activeInquiry && activeInquiry.status === "Unread") {
            const updated = inquiries.map((inq, idx) =>
                idx === selectedIdx ? { ...inq, status: "Read" as const } : inq,
            );
            saveInquiries(updated);
        }
    }, [selectedIdx, activeInquiry]);

    const handleSendReply = (e: React.FormEvent) => {
        e.preventDefault();
        if (!replyInput || !activeInquiry) return;

        setIsLoading(true);

        setTimeout(() => {
            setIsLoading(false);
            const updated = inquiries.map((inq, idx) =>
                idx === selectedIdx
                    ? {
                          ...inq,
                          status: "Replied" as const,
                          replyText: replyInput,
                          replyTime: "Just now",
                      }
                    : inq,
            );
            saveInquiries(updated);
            setReplyInput("");
        }, 1000);
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this CRM lead inquiry?")) {
            const updated = inquiries.filter((inq) => inq.id !== id);
            saveInquiries(updated);
            setSelectedIdx(0);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* ================= LEFT COLUMN: CRM LIST ================= */}
            <div className="lg:col-span-5 bg-white border border-[#7c3aed]/10 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.012)] space-y-4">
                <div className="flex justify-between items-center px-1">
                    <h3 className="font-serif text-base font-bold text-brand-dark flex items-center gap-2">
                        <LuInbox className="w-5 h-5 text-[#7c3aed]" />
                        Leads Mailbox
                    </h3>
                    <span className="text-[10px] bg-brand-cream/80 border border-brand-purple/10 text-brand-text-muted font-bold px-2 py-0.5 rounded-lg">
                        {inquiries.filter((i) => i.status === "Unread").length}{" "}
                        unread
                    </span>
                </div>

                <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                    {inquiries.length === 0 ? (
                        <div className="py-16 text-center text-brand-text-muted space-y-2">
                            <LuMail className="w-10 h-10 text-brand-purple/20 mx-auto" />
                            <p className="text-xs font-bold">
                                Your mailbox is empty
                            </p>
                        </div>
                    ) : (
                        inquiries.map((inq, idx) => (
                            <button
                                key={inq.id}
                                onClick={() => setSelectedIdx(idx)}
                                className={`w-full text-left p-4 rounded-2xl border transition-all flex flex-col gap-2 relative group ${
                                    idx === selectedIdx
                                        ? "border-[#7c3aed] bg-[#7c3aed]/5 shadow-sm shadow-[#7c3aed]/5"
                                        : "border-transparent hover:bg-gray-50 text-brand-dark"
                                }`}
                            >
                                {/* Active indicator dot */}
                                {inq.status === "Unread" && (
                                    <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#f2994a] rounded-full" />
                                )}

                                <div className="flex justify-between items-start w-full">
                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-xs font-bold truncate pr-2 text-brand-dark">
                                            {inq.name}
                                        </h4>
                                        <span className="text-[9px] text-[#f2994a] font-bold truncate block mt-0.5">
                                            {inq.business}
                                        </span>
                                    </div>
                                    <span
                                        className={`text-[8px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                            inq.status === "Unread"
                                                ? "bg-purple-50 text-purple-600 border border-purple-100"
                                                : inq.status === "Replied"
                                                  ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                                  : "bg-gray-50 text-gray-500 border border-gray-100"
                                        }`}
                                    >
                                        {inq.status}
                                    </span>
                                </div>

                                <p
                                    className={`text-[10px] leading-relaxed line-clamp-1 ${
                                        inq.status === "Unread"
                                            ? "text-brand-dark font-bold"
                                            : "text-brand-text-muted"
                                    }`}
                                >
                                    {inq.message}
                                </p>

                                <span className="text-[9px] text-brand-text-muted/70 flex items-center gap-1 font-semibold">
                                    <LuClock className="w-3 h-3 text-[#7c3aed]" />{" "}
                                    {inq.time}
                                </span>
                            </button>
                        ))
                    )}
                </div>
            </div>

            {/* ================= RIGHT COLUMN: EMAIL VIEW ================= */}
            <div className="lg:col-span-7">
                {activeInquiry ? (
                    <div className="bg-white border border-[#7c3aed]/10 rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.012)] space-y-6 animate-fade-in-up">
                        {/* Thread header */}
                        <div className="flex justify-between items-start gap-4 border-b border-gray-50 pb-5">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#7c3aed]/15 to-[#f2994a]/15 text-[#7c3aed] flex items-center justify-center font-bold text-sm shadow-sm">
                                    {activeInquiry.name[0]}
                                </div>
                                <div>
                                    <h3 className="font-serif text-base font-bold text-brand-dark leading-snug">
                                        {activeInquiry.name}
                                    </h3>
                                    <p className="text-[11px] text-brand-text-muted font-bold mt-0.5">
                                        {activeInquiry.email}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="text-[9px] bg-[#f2994a]/10 text-[#f2994a] border border-[#f2994a]/15 font-bold px-2.5 py-1 rounded-xl hidden sm:inline-block">
                                    {activeInquiry.business}
                                </span>
                                <button
                                    onClick={() =>
                                        handleDelete(activeInquiry.id)
                                    }
                                    className="text-red-500 hover:bg-red-50 p-2.5 border border-red-100 rounded-xl transition-colors"
                                    title="Archive Inquiry"
                                >
                                    <LuTrash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Email message body */}
                        <div className="space-y-2.5">
                            <span className="text-[9px] font-bold text-brand-dark uppercase tracking-wider block">
                                Inquiry Content
                            </span>
                            <div className="bg-[#FAF9FC]/40 border border-[#7c3aed]/5 p-5 rounded-2xl relative">
                                <span className="absolute top-2 left-2 text-[#7c3aed]/15 font-serif text-3xl leading-none">
                                    “
                                </span>
                                <p className="text-xs text-brand-dark/95 leading-relaxed whitespace-pre-wrap font-medium pl-3 pr-2">
                                    {activeInquiry.message}
                                </p>
                            </div>
                        </div>

                        {/* Replied text log OR reply text-box form */}
                        {activeInquiry.status === "Replied" ? (
                            <div className="space-y-3 pt-5 border-t border-gray-50 animate-fade-in">
                                <div className="flex justify-between items-center text-[9px] font-bold text-emerald-600 uppercase tracking-wider">
                                    <span className="flex items-center gap-1">
                                        <CiCircleCheck className="w-4 h-4" />{" "}
                                        Dispatched response
                                    </span>
                                    <span className="text-brand-text-muted/75 font-semibold">
                                        Sent {activeInquiry.replyTime}
                                    </span>
                                </div>
                                <div className="bg-emerald-50/20 border border-emerald-100 p-5 rounded-2xl relative">
                                    <span className="absolute top-2 left-2 text-emerald-600/10 font-serif text-3xl leading-none">
                                        “
                                    </span>
                                    <p className="text-xs text-emerald-800 leading-relaxed font-semibold italic pl-3">
                                        {activeInquiry.replyText}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSendReply}
                                className="space-y-4 pt-5 border-t border-gray-50"
                            >
                                <div className="space-y-2">
                                    <label className="text-[9px] font-bold text-brand-dark uppercase tracking-wider flex items-center gap-1">
                                        <LuCornerUpLeft className="w-4 h-4 text-[#7c3aed]" />{" "}
                                        Write Alignment Response
                                    </label>
                                    <textarea
                                        rows={4}
                                        placeholder={`Compose alignment response to ${activeInquiry.name}...`}
                                        value={replyInput}
                                        onChange={(e) =>
                                            setReplyInput(e.target.value)
                                        }
                                        className="w-full p-4 border border-[#7c3aed]/10 rounded-2xl text-xs bg-brand-cream/25 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/15"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="bg-[#7c3aed] text-white hover:bg-[#6d28d9] font-bold text-xs px-5.5 py-3 rounded-xl transition-all shadow-md shadow-[#7c3aed]/15 flex items-center justify-center gap-1.5 w-full sm:w-auto disabled:opacity-50"
                                >
                                    {isLoading ? (
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <LuSend className="w-4 h-4" />
                                            Send Alignment Mail
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                ) : (
                    <div className="bg-white border border-[#7c3aed]/10 rounded-3xl p-16 text-center shadow-sm space-y-3">
                        <LuMail className="w-12 h-12 text-[#7c3aed]/20 mx-auto" />
                        <h4 className="font-serif text-sm font-bold text-brand-dark">
                            No Lead Selected
                        </h4>
                        <p className="text-xs text-brand-text-muted">
                            Select an inquiry thread from the left menu panel.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
