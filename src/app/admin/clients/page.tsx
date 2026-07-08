"use client";

import { useState, useEffect } from "react";
import { 
  LuSearch, 
  LuUser, 
  LuTrendingUp, 
  LuPlus, 
  LuFileText, 
  LuMessageSquare, 
  LuSave, 
  LuCalendar,
  LuSparkles,
  LuFolderOpen,
  LuCheckCircle,
  LuSettings,
  LuClock
} from "react-icons/lu";

interface Client {
  id: number;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  tier: string;
  status: "Active" | "Completed";
  progress: number;
  goals: { text: string; done: boolean }[];
  notes: string;
  nextCall: string;
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeClientIdx, setActiveClientIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"roadmap" | "journal" | "files">("roadmap");
  const [clientNotes, setClientNotes] = useState("");
  const [newGoalText, setNewGoalText] = useState("");

  // Initialize CRM data
  useEffect(() => {
    const defaultClients: Client[] = [
      {
        id: 1,
        name: "Victoria Pierce",
        avatar: "VP",
        email: "victoria@piercedesign.com",
        phone: "+1 (555) 234-5678",
        tier: "Align & Elevate VIP Day",
        status: "Active",
        progress: 80,
        goals: [
          { text: "Establish premium brand positioning strategy", done: true },
          { text: "Finalize high-ticket signature coaching package", done: true },
          { text: "Map out 3-step high-converting client funnel", done: false }
        ],
        notes: "Victoria is making incredible progress on her positioning structure. We spent our VIP intensive aligning her brand messaging. The next focus is launching her landing page template next Tuesday.",
        nextCall: "July 9, 2026 at 2:00 PM"
      },
      {
        id: 2,
        name: "Sophie Germain",
        avatar: "SG",
        email: "sophie.g@mathventures.io",
        phone: "+1 (555) 345-6789",
        tier: "The Starter Pack",
        status: "Active",
        progress: 45,
        goals: [
          { text: "Define brand pillars and ideal client avatars", done: true },
          { text: "Draft initial bio copy structure for LinkedIn", done: false },
          { text: "Optimize profile banner imagery layout", done: false }
        ],
        notes: "Needs minor alignment on her core values descriptor. She tends to describe her services too technically; working on shifting her language to highlight customer outcome and transformation.",
        nextCall: "July 9, 2026 at 4:00 PM"
      },
      {
        id: 3,
        name: "Clarissa Vance",
        avatar: "CV",
        email: "clarissa.v@legalconsulting.com",
        phone: "+1 (555) 456-7890",
        tier: "Discovery Consultation Call",
        status: "Active",
        progress: 10,
        goals: [
          { text: "Evaluate current business gaps & onboarding hurdles", done: false },
          { text: "Establish coaching program alignment options", done: false }
        ],
        notes: "Booked a consultation call to discuss transition from corporate law to private branding consulting. Interested in full 3-month mentoring.",
        nextCall: "July 10, 2026 at 10:00 AM"
      },
      {
        id: 4,
        name: "Helena Rostova",
        avatar: "HR",
        email: "helena.r@design.io",
        phone: "+1 (555) 567-8901",
        tier: "Align & Elevate VIP Day",
        status: "Active",
        progress: 95,
        goals: [
          { text: "Review brand deck & design architecture", done: true },
          { text: "Structure premium community membership framework", done: true }
        ],
        notes: "Helena's brand assets look outstanding. She completed the homework assignment on community strategy. We will run a final review on our VIP Day.",
        nextCall: "July 12, 2026 at 9:00 AM"
      }
    ];

    const stored = localStorage.getItem("coaching_clients");
    if (stored) {
      const parsed = JSON.parse(stored);
      setClients(parsed);
      if (parsed.length > 0) {
        setClientNotes(parsed[0].notes);
      }
    } else {
      setClients(defaultClients);
      setClientNotes(defaultClients[0].notes);
      localStorage.setItem("coaching_clients", JSON.stringify(defaultClients));
    }
  }, []);

  const selectClient = (idx: number) => {
    setActiveClientIdx(idx);
    setClientNotes(filteredClients[idx].notes);
    setNewGoalText("");
  };

  const handleSaveNotes = () => {
    const selectedClient = filteredClients[activeClientIdx];
    const updated = clients.map((c) => 
      c.id === selectedClient.id ? { ...c, notes: clientNotes } : c
    );
    setClients(updated);
    localStorage.setItem("coaching_clients", JSON.stringify(updated));
    alert("Coaching journal entry synced & secured!");
  };

  const handleToggleGoal = (goalIdx: number) => {
    const selectedClient = filteredClients[activeClientIdx];
    const updatedGoals = selectedClient.goals.map((g, idx) => 
      idx === goalIdx ? { ...g, done: !g.done } : g
    );

    // Calculate new progress percentage
    const completed = updatedGoals.filter(g => g.done).length;
    const progress = Math.round((completed / updatedGoals.length) * 100);

    const updated = clients.map((c) => 
      c.id === selectedClient.id ? { ...c, goals: updatedGoals, progress } : c
    );
    setClients(updated);
    localStorage.setItem("coaching_clients", JSON.stringify(updated));
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText) return;

    const selectedClient = filteredClients[activeClientIdx];
    const updatedGoals = [...selectedClient.goals, { text: newGoalText, done: false }];
    const progress = Math.round((updatedGoals.filter(g => g.done).length / updatedGoals.length) * 100);

    const updated = clients.map((c) => 
      c.id === selectedClient.id ? { ...c, goals: updatedGoals, progress } : c
    );
    setClients(updated);
    localStorage.setItem("coaching_clients", JSON.stringify(updated));
    setNewGoalText("");
  };

  const filteredClients = clients.filter((c) => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.tier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeClient = filteredClients[activeClientIdx] || null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* ================= LEFT SIDEBAR CLIENTS DIRECTORY ================= */}
      <div className="lg:col-span-4 bg-white border border-[#7c3aed]/10 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.012)] space-y-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-text-muted pointer-events-none">
            <LuSearch className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search active clients..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveClientIdx(0);
            }}
            className="w-full pl-9 pr-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-brand-cream/35 focus:outline-none"
          />
        </div>

        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
          {filteredClients.length === 0 ? (
            <p className="text-xs text-brand-text-muted text-center py-8">No matching records found</p>
          ) : (
            filteredClients.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => selectClient(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex flex-col gap-2.5 ${
                  idx === activeClientIdx
                    ? "border-[#7c3aed] bg-[#7c3aed]/5 shadow-sm shadow-[#7c3aed]/5 text-[#7c3aed]"
                    : "border-transparent hover:bg-gray-50 text-brand-dark"
                }`}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7c3aed]/15 to-[#f2994a]/15 text-[#7c3aed] flex items-center justify-center font-bold text-xs shrink-0">
                    {c.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold truncate text-brand-dark">{c.name}</h4>
                    <span className="text-[9px] text-brand-text-muted truncate block font-bold mt-0.5">{c.tier}</span>
                  </div>
                </div>

                {/* Progress bar directly in sidebar */}
                <div className="space-y-1 w-full">
                  <div className="flex justify-between text-[8px] font-bold text-brand-text-muted">
                    <span>Roadmap Progress</span>
                    <span>{c.progress}%</span>
                  </div>
                  <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#7c3aed] to-[#f2994a] rounded-full" style={{ width: `${c.progress}%` }}></div>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* ================= RIGHT DOSSIER SHEET PANEL ================= */}
      <div className="lg:col-span-8 space-y-6">
        {activeClient ? (
          <div className="bg-white border border-[#7c3aed]/10 rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.012)] space-y-8 animate-fade-in-up">
            
            {/* Header / Meta card */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-50 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#7c3aed] to-[#f2994a] text-white flex items-center justify-center font-serif text-xl font-bold shadow-md shadow-[#7c3aed]/10">
                  {activeClient.avatar}
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-dark">{activeClient.name}</h3>
                  <p className="text-xs text-brand-text-muted font-bold mt-0.5">{activeClient.email} • {activeClient.phone}</p>
                </div>
              </div>

              <div className="bg-[#7c3aed]/5 text-[#7c3aed] border border-[#7c3aed]/10 px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1">
                <LuSparkles className="w-3.5 h-3.5" /> {activeClient.tier}
              </div>
            </div>

            {/* Next session card indicator */}
            <div className="p-4 bg-brand-orange-light border border-[#f2994a]/25 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div className="flex items-center gap-2">
                <LuCalendar className="w-4.5 h-4.5 text-[#f2994a]" />
                <span className="text-xs font-semibold text-brand-dark">Next Scheduled Call:</span>
                <span className="text-xs text-[#f2994a] font-bold">{activeClient.nextCall}</span>
              </div>
              <button className="text-[10px] bg-white border border-[#f2994a]/30 text-[#f2994a] font-bold px-3 py-1.5 rounded-lg hover:bg-white/80 transition-all">
                Reschedule Call
              </button>
            </div>

            {/* Dossier Tabs Navigation */}
            <div className="flex gap-2 border-b border-gray-100 pb-2">
              {[
                { id: "roadmap", label: "Roadmap Tracker", icon: LuTrendingUp },
                { id: "journal", label: "Coaching Journal", icon: LuMessageSquare },
                { id: "files", label: "Shared Resources", icon: LuFolderOpen }
              ].map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                      active
                        ? "bg-[#7c3aed] text-white"
                        : "text-brand-text-muted hover:bg-gray-50 hover:text-brand-dark"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENT: ROADMAP */}
            {activeTab === "roadmap" && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Goal Alignment Roadmap</h4>
                  <span className="text-xs font-bold text-[#7c3aed]">{activeClient.progress}% Completed</span>
                </div>

                {/* Progress bar detail */}
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#7c3aed] to-[#f2994a] rounded-full" style={{ width: `${activeClient.progress}%` }}></div>
                </div>

                {/* Structured vertical timeline */}
                <div className="space-y-4 pl-3.5 relative before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#7c3aed]/10">
                  {activeClient.goals.map((g, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => handleToggleGoal(idx)}
                      className={`flex items-start gap-4 p-4 border rounded-2xl cursor-pointer transition-all ${
                        g.done
                          ? "border-emerald-500/10 bg-emerald-50/20 text-brand-text-muted/65"
                          : "border-gray-100 bg-[#FAF9FC]/30 hover:border-[#7c3aed]/20 text-brand-dark"
                      }`}
                    >
                      {/* Timeline status node */}
                      <div className={`absolute left-[-21px] mt-1 w-3.5 h-3.5 rounded-full border-2 bg-white flex items-center justify-center transition-all ${
                        g.done ? "border-emerald-500 bg-emerald-500 text-white" : "border-[#7c3aed]"
                      }`}>
                        {g.done && <span className="text-[8px] font-bold">✔</span>}
                      </div>

                      <div className="flex-1 space-y-1">
                        <p className={`text-xs font-semibold ${g.done ? "line-through" : ""}`}>{g.text}</p>
                        <span className="text-[9px] text-brand-text-muted font-bold">
                          {g.done ? "Completed Step" : "Active Stage"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Goal Submission Form */}
                <form onSubmit={handleAddGoal} className="flex gap-2 max-w-md pt-2 border-t border-gray-50">
                  <input
                    type="text"
                    placeholder="Enter next strategic objective roadmap goal..."
                    value={newGoalText}
                    onChange={(e) => setNewGoalText(e.target.value)}
                    className="flex-grow px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-[#7c3aed] text-white hover:bg-[#6d28d9] font-bold text-xs px-5 py-2.5 rounded-xl transition-all"
                  >
                    Add Stage
                  </button>
                </form>
              </div>
            )}

            {/* TAB CONTENT: JOURNAL */}
            {activeTab === "journal" && (
              <div className="space-y-5 animate-fade-in">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                    <LuFileText className="w-4 h-4 text-[#7c3aed]" /> Private Coaching Journal
                  </h4>
                  <button
                    onClick={handleSaveNotes}
                    className="bg-brand-dark text-white hover:bg-brand-dark/90 font-bold text-[10px] px-4 py-2.5 rounded-xl flex items-center gap-1 transition-all"
                  >
                    <LuSave className="w-3.5 h-3.5" /> Sync Notes
                  </button>
                </div>
                
                <textarea
                  rows={6}
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  placeholder="Record coaching breakthroughs, core value mapping, program details, and actionable feedback goals..."
                  className="w-full p-4 border border-[#7c3aed]/10 rounded-2xl text-xs bg-brand-cream/25 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/15"
                />

                <div className="flex items-center gap-2 p-3 bg-brand-cream/50 border border-brand-purple/5 rounded-xl text-[10px] text-brand-text-muted font-semibold">
                  <LuClock className="w-3.5 h-3.5 text-[#7c3aed]" />
                  <span>Journal changes are stored in localized sandbox. Click &quot;Sync Notes&quot; to cache updates.</span>
                </div>
              </div>
            )}

            {/* TAB CONTENT: FILES */}
            {activeTab === "files" && (
              <div className="space-y-4 animate-fade-in">
                <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                  <LuFolderOpen className="w-4 h-4 text-[#f2994a]" /> Shared Coaching Deliverables
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 border border-gray-100 rounded-2xl flex justify-between items-center hover:bg-[#FAF8FF] hover:border-[#7c3aed]/10 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <LuFileText className="w-5 h-5 text-brand-purple" />
                      <div>
                        <p className="text-[11px] font-bold text-brand-dark">brand-archetype-map.pdf</p>
                        <span className="text-[9px] text-brand-text-muted font-semibold">PDF Workbook • 2.4MB</span>
                      </div>
                    </div>
                    <button type="button" className="text-[10px] font-bold text-[#7c3aed] hover:underline">Download</button>
                  </div>

                  <div className="p-4 border border-gray-100 rounded-2xl flex justify-between items-center hover:bg-[#FAF8FF] hover:border-[#7c3aed]/10 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <LuFileText className="w-5 h-5 text-brand-purple" />
                      <div>
                        <p className="text-[11px] font-bold text-brand-dark">positioning-statement.docx</p>
                        <span className="text-[9px] text-brand-text-muted font-semibold">Word Document • 450KB</span>
                      </div>
                    </div>
                    <button type="button" className="text-[10px] font-bold text-[#7c3aed] hover:underline">Download</button>
                  </div>
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="bg-white border border-[#7c3aed]/10 rounded-3xl p-10 text-center shadow-sm">
            <p className="text-xs text-brand-text-muted">No client records found.</p>
          </div>
        )}
      </div>

    </div>
  );
}
