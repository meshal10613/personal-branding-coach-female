"use client";

import { useState, useEffect } from "react";
import { 
  LuCalendar, 
  LuClock, 
  LuCheck, 
  LuX, 
  LuPlus, 
  LuUser, 
  LuVideo, 
  LuChevronLeft, 
  LuChevronRight,
  LuExternalLink,
  LuSlidersHorizontal,
  LuSparkles
} from "react-icons/lu";

interface Booking {
  id: number;
  clientName: string;
  type: string;
  date: string; // YYYY-MM-DD
  time: string;
  status: "Confirmed" | "Pending" | "Cancelled";
  zoom: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("2026-07-09");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRescheduleId, setShowRescheduleId] = useState<number | null>(null);

  // Form states
  const [clientName, setClientName] = useState("");
  const [sessionType, setSessionType] = useState("1:1 Strategy Alignment");
  const [sessionTime, setSessionTime] = useState("12:00");
  const [sessionDate, setSessionDate] = useState("2026-07-09");

  // Reschedule state
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleTime, setRescheduleTime] = useState("");

  // Load and cache bookings
  useEffect(() => {
    const defaultBookings: Booking[] = [
      { id: 1, clientName: "Victoria Pierce", type: "1:1 Strategy Alignment", date: "2026-07-09", time: "14:00", status: "Confirmed", zoom: "https://zoom.us/j/mock1" },
      { id: 2, clientName: "Sophie Germain", type: "The Starter Pack Check-in", date: "2026-07-09", time: "16:00", status: "Confirmed", zoom: "https://zoom.us/j/mock2" },
      { id: 3, clientName: "Clarissa Vance", type: "Discovery Consultation Call", date: "2026-07-10", time: "10:00", status: "Pending", zoom: "https://zoom.us/j/mock3" },
      { id: 4, clientName: "Helena Rostova", type: "Align & Elevate VIP Day", date: "2026-07-12", time: "09:00", status: "Confirmed", zoom: "https://zoom.us/j/mock4" },
      { id: 5, clientName: "Elena Rostova", type: "1:1 Strategy Alignment", date: "2026-07-09", time: "11:30", status: "Confirmed", zoom: "https://zoom.us/j/mock5" },
    ];
    
    const stored = localStorage.getItem("coaching_bookings");
    if (stored) {
      setBookings(JSON.parse(stored));
    } else {
      setBookings(defaultBookings);
      localStorage.setItem("coaching_bookings", JSON.stringify(defaultBookings));
    }
  }, []);

  const saveBookings = (updated: Booking[]) => {
    setBookings(updated);
    localStorage.setItem("coaching_bookings", JSON.stringify(updated));
  };

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !sessionDate || !sessionTime) return;

    const newBooking: Booking = {
      id: Date.now(),
      clientName,
      type: sessionType,
      date: sessionDate,
      time: sessionTime,
      status: "Confirmed",
      zoom: `https://zoom.us/j/mock${Math.floor(Math.random() * 1000)}`
    };

    const updated = [newBooking, ...bookings];
    saveBookings(updated);

    // Reset Form
    setClientName("");
    setSessionTime("12:00");
    setShowAddModal(false);
  };

  const handleUpdateStatus = (id: number, status: "Confirmed" | "Cancelled") => {
    const updated = bookings.map((b) => b.id === id ? { ...b, status } : b);
    saveBookings(updated);
  };

  const handleReschedule = (id: number) => {
    if (!rescheduleDate || !rescheduleTime) return;
    const updated = bookings.map((b) => 
      b.id === id ? { ...b, date: rescheduleDate, time: rescheduleTime, status: "Confirmed" as const } : b
    );
    saveBookings(updated);
    setShowRescheduleId(null);
    setRescheduleDate("");
    setRescheduleTime("");
  };

  // Generate calendar days for July 2026 (July starts on Wednesday, 31 days)
  const calendarDays = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-07-${dayNum < 10 ? "0" + dayNum : dayNum}`;
    const calls = bookings.filter((b) => b.date === dateStr && b.status !== "Cancelled");
    return {
      day: dayNum,
      dateString: dateStr,
      calls
    };
  });

  // Filter bookings based on selected calendar date
  const filteredBookings = bookings.filter((b) => b.date === selectedDate);

  return (
    <div className="space-y-8">
      
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs text-brand-text-muted font-medium">Select calendar dates to manage client calls & availability</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold text-xs px-5.5 py-3 rounded-2xl transition-all shadow-md shadow-[#7c3aed]/10 flex items-center justify-center gap-2"
        >
          <LuPlus className="w-4 h-4" /> Schedule New Session
        </button>
      </div>

      {/* ================= DUAL PANE LAYOUT ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left calendar month panel */}
        <div className="lg:col-span-7 bg-white border border-[#7c3aed]/10 rounded-3xl p-5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.012)] space-y-5">
          <div className="flex justify-between items-center px-1">
            <div>
              <h3 className="font-serif text-base font-bold text-brand-dark">July 2026</h3>
              <span className="text-[10px] text-brand-text-muted font-bold">Dhaka (GMT+6) availability</span>
            </div>
            <div className="flex gap-2">
              <button type="button" className="p-1.5 border border-gray-100 rounded-lg hover:bg-gray-50 text-brand-text-muted"><LuChevronLeft className="w-4 h-4" /></button>
              <button type="button" className="p-1.5 border border-gray-100 rounded-lg hover:bg-gray-50 text-brand-text-muted"><LuChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Day tags */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">
            <span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span><span>Mon</span><span>Tue</span>
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((d) => {
              const isSelected = selectedDate === d.dateString;
              const hasCalls = d.calls.length > 0;
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => {
                    setSelectedDate(d.dateString);
                    setSessionDate(d.dateString);
                  }}
                  className={`h-12 border rounded-xl flex flex-col justify-between p-1.5 transition-all relative ${
                    isSelected
                      ? "border-[#7c3aed] bg-[#7c3aed]/5 text-[#7c3aed] font-bold"
                      : "border-gray-50 hover:bg-gray-50/50 text-brand-dark"
                  }`}
                >
                  <span className="text-xs">{d.day}</span>
                  {hasCalls && (
                    <div className="flex gap-0.5 justify-center w-full">
                      {d.calls.map((c) => (
                        <span 
                          key={c.id} 
                          className={`w-1.5 h-1.5 rounded-full ${
                            c.type.includes("VIP") ? "bg-[#f2994a]" : "bg-[#7c3aed]"
                          }`} 
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex gap-4 pt-3 border-t border-gray-50 text-[10px] text-brand-text-muted font-bold justify-center">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#7c3aed] rounded-full" /> 1:1 Calls & Consultation</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#f2994a] rounded-full" /> VIP Alignment Intensive</span>
          </div>
        </div>

        {/* Right active bookings for selected date */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#7c3aed]/10 p-5 rounded-3xl shadow-sm">
            <h4 className="font-serif text-sm font-bold text-brand-dark flex items-center justify-between">
              <span>Agenda: {selectedDate}</span>
              <span className="text-[10px] text-brand-text-muted font-bold">{filteredBookings.length} Calls</span>
            </h4>
          </div>

          <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1">
            {filteredBookings.length === 0 ? (
              <div className="py-16 text-center bg-white border border-dashed border-[#7c3aed]/15 rounded-3xl space-y-2">
                <LuCalendar className="w-10 h-10 text-brand-purple/20 mx-auto animate-float" />
                <h4 className="font-serif text-xs font-bold text-brand-dark">No appointments scheduled</h4>
                <p className="text-[10px] text-brand-text-muted">You are free to focus on content & brand strategy creation.</p>
              </div>
            ) : (
              filteredBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-white border border-[#7c3aed]/10 rounded-3xl p-5 shadow-sm space-y-4 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-[#7c3aed]/15 to-[#f2994a]/15 text-[#7c3aed] flex items-center justify-center font-bold text-xs shrink-0">
                          {b.clientName[0]}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-brand-dark">{b.clientName}</h4>
                          <span className="text-[9px] text-[#f2994a] font-bold block">{b.type}</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        b.status === "Confirmed" 
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                          : b.status === "Pending"
                          ? "bg-amber-50 text-amber-600 border border-amber-100"
                          : "bg-red-50 text-red-500"
                      }`}>
                        {b.status}
                      </span>
                    </div>

                    <div className="space-y-2 border-t border-gray-50 pt-3">
                      <div className="flex items-center gap-2 text-[10px] text-brand-text-muted font-semibold">
                        <LuClock className="w-3.5 h-3.5 text-[#7c3aed]" />
                        <span>{b.time} Bangladesh Time</span>
                      </div>
                      {b.status === "Confirmed" && (
                        <div className="flex items-center gap-2 text-[10px] text-brand-text-muted font-semibold">
                          <LuVideo className="w-3.5 h-3.5 text-[#7c3aed]" />
                          <a href={b.zoom} target="_blank" rel="noreferrer" className="text-[#7c3aed] hover:underline flex items-center gap-0.5 font-bold">
                            Join zoom room <LuExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions details */}
                  <div className="pt-3 border-t border-gray-50 flex justify-end gap-2 text-[10px]">
                    {showRescheduleId === b.id ? (
                      <div className="w-full space-y-3 pt-2">
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="date" 
                            value={rescheduleDate}
                            onChange={(e) => setRescheduleDate(e.target.value)}
                            className="p-2 border border-[#7c3aed]/10 rounded-xl bg-brand-cream/35 text-[10px] focus:outline-none"
                          />
                          <input 
                            type="time" 
                            value={rescheduleTime}
                            onChange={(e) => setRescheduleTime(e.target.value)}
                            className="p-2 border border-[#7c3aed]/10 rounded-xl bg-brand-cream/35 text-[10px] focus:outline-none"
                          />
                        </div>
                        <div className="flex justify-end gap-1.5">
                          <button 
                            type="button"
                            onClick={() => setShowRescheduleId(null)}
                            className="text-brand-text-muted font-bold px-2 py-1"
                          >
                            Cancel
                          </button>
                          <button 
                            type="button"
                            onClick={() => handleReschedule(b.id)}
                            className="bg-[#7c3aed] text-white px-3 py-1.5 rounded-lg font-bold"
                          >
                            Confirm
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {b.status === "Pending" && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, "Confirmed")}
                            className="text-emerald-600 border border-emerald-100 bg-emerald-50/50 font-bold px-3 py-1.5 rounded-xl hover:bg-emerald-100 transition-colors"
                          >
                            Confirm
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setShowRescheduleId(b.id);
                            setRescheduleDate(b.date);
                            setRescheduleTime(b.time);
                          }}
                          className="text-brand-text-muted border border-gray-100 font-bold px-3 py-1.5 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                          Reschedule
                        </button>
                        {b.status !== "Cancelled" && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, "Cancelled")}
                            className="text-red-500 hover:bg-red-50 font-bold px-3 py-1.5 rounded-xl transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* ================= SCHEDULER DIALOG MODAL ================= */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/45 backdrop-blur-md animate-fade-in px-4">
          <div className="w-full max-w-lg bg-white border border-[#7c3aed]/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fade-in-up">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-6 right-6 text-brand-dark hover:text-[#7c3aed] p-2 border border-gray-100 rounded-xl"
            >
              <LuX className="w-5 h-5" />
            </button>

            <form onSubmit={handleCreateBooking} className="space-y-5">
              <div className="space-y-1">
                <span className="text-[10px] bg-[#7c3aed]/5 text-[#7c3aed] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Configure Session</span>
                <h3 className="font-serif text-lg font-bold text-brand-dark mt-2">Schedule Coaching Call</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-dark">Client Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Victoria Pierce"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-brand-cream/35 focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-dark">Session Program</label>
                  <select
                    value={sessionType}
                    onChange={(e) => setSessionType(e.target.value)}
                    className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-[#FAF9FC] focus:outline-none text-brand-dark font-bold"
                  >
                    <option>1:1 Strategy Alignment</option>
                    <option>The Starter Pack Check-in</option>
                    <option>Align & Elevate VIP Day</option>
                    <option>Discovery Consultation Call</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-dark">Date</label>
                    <input
                      type="date"
                      value={sessionDate}
                      onChange={(e) => setSessionDate(e.target.value)}
                      className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-brand-cream/35 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-dark">Time</label>
                    <input
                      type="time"
                      value={sessionTime}
                      onChange={(e) => setSessionTime(e.target.value)}
                      className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-brand-cream/35 focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#7c3aed] text-white hover:bg-[#6d28d9] font-bold text-xs py-3.5 rounded-2xl transition-all w-full flex items-center justify-center gap-1.5 shadow-md shadow-[#7c3aed]/10"
              >
                Schedule Session Appointment
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
