"use client";

import { useState, useEffect } from "react";
import { 
  LuPackage, 
  LuPlus, 
  LuX, 
  LuCheck, 
  LuSparkles, 
  LuDollarSign, 
  LuClock,
  LuTrash2
} from "react-icons/lu";

interface Service {
  id: number;
  name: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  published: boolean;
  premium: boolean; // True for dark luxury tier card
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [featureInputs, setFeatureInputs] = useState<string[]>(["", "", ""]);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const defaultServices: Service[] = [
      {
        id: 1,
        name: "The Starter Pack",
        price: "$599",
        duration: "4 Weeks mentoring",
        description: "Perfect for launching your brand structure. Get clarity on your voice, message, and target demographic.",
        features: [
          "4 x 1-hour coaching calls",
          "Custom brand archetype workbook",
          "Voice positioning map blueprint"
        ],
        published: true,
        premium: false
      },
      {
        id: 2,
        name: "Align & Elevate VIP Day",
        price: "$1,899",
        duration: "1 Intensive Day",
        description: "A focused VIP day designed to bypass months of planning. We construct your positioning statement, landing page architecture, and high-ticket service offer in 6 aligned hours.",
        features: [
          "6-Hour intensive session",
          "Pre-work alignment strategy deck",
          "30 days post-session support access"
        ],
        published: true,
        premium: true
      },
      {
        id: 3,
        name: "Elite Branding Retainer",
        price: "$2,500/mo",
        duration: "3 Months minimum",
        description: "Comprehensive 1:1 partnership for established coaches. Handheld execution of your media presence, booking funnels, and personal brand launch strategy.",
        features: [
          "Unlimited messaging check-ins",
          "Weekly strategy iteration sessions",
          "Copywriting audits for landing pages"
        ],
        published: false,
        premium: false
      }
    ];

    const stored = localStorage.getItem("coaching_services");
    if (stored) {
      setServices(JSON.parse(stored));
    } else {
      setServices(defaultServices);
      localStorage.setItem("coaching_services", JSON.stringify(defaultServices));
    }
  }, []);

  const saveServices = (updated: Service[]) => {
    setServices(updated);
    localStorage.setItem("coaching_services", JSON.stringify(updated));
  };

  const handleTogglePublish = (id: number) => {
    const updated = services.map((s) => 
      s.id === id ? { ...s, published: !s.published } : s
    );
    saveServices(updated);
  };

  const handleAddFeatureField = () => {
    setFeatureInputs([...featureInputs, ""]);
  };

  const handleFeatureInputChange = (idx: number, val: string) => {
    const next = [...featureInputs];
    next[idx] = val;
    setFeatureInputs(next);
  };

  const handleCreateService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !duration || !description) return;

    const validFeatures = featureInputs.filter((f) => f.trim() !== "");

    const newService: Service = {
      id: Date.now(),
      name,
      price: price.startsWith("$") ? price : `$${price}`,
      duration,
      description,
      features: validFeatures.length > 0 ? validFeatures : ["Unlimited call access", "Custom action workbook"],
      published: true,
      premium: isPremium
    };

    const updated = [...services, newService];
    saveServices(updated);

    // Reset Form
    setName("");
    setPrice("");
    setDuration("");
    setDescription("");
    setFeatureInputs(["", "", ""]);
    setIsPremium(false);
    setShowAddModal(false);
  };

  const handleDeleteService = (id: number) => {
    if (confirm("Are you sure you want to delete this coaching program package?")) {
      const updated = services.filter((s) => s.id !== id);
      saveServices(updated);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Services Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs text-brand-text-muted font-medium">Manage pricing tiers, program visibility, and service structures</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold text-xs px-5.5 py-3 rounded-2xl transition-all shadow-md shadow-[#7c3aed]/10 flex items-center justify-center gap-2"
        >
          <LuPlus className="w-4 h-4" /> Create Coaching Package
        </button>
      </div>

      {/* ================= SERVICES SAAS STYLE CARD GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {services.map((s) => (
          <div
            key={s.id}
            className={`rounded-3xl p-6.5 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-500 relative group overflow-hidden border ${
              s.premium
                ? "bg-gradient-to-b from-[#1e1e2f] to-[#12121c] border-brand-purple/10 text-white"
                : "bg-white border-[#7c3aed]/10 text-brand-dark"
            } ${!s.published ? "opacity-75" : ""}`}
          >
            {/* Ambient glows for premium cards */}
            {s.premium && (
              <>
                <div className="absolute top-[-20%] right-[-20%] w-40 h-40 rounded-full bg-[#7c3aed]/15 blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
                <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 rounded-full bg-[#f2994a]/10 blur-xl pointer-events-none" />
              </>
            )}

            <div className="space-y-5 z-10 relative">
              <div className="flex justify-between items-start">
                <span className={`text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                  s.premium
                    ? "bg-white/10 text-[#f2994a] border border-[#f2994a]/20"
                    : "bg-[#7c3aed]/5 text-[#7c3aed] border border-[#7c3aed]/15"
                }`}>
                  {s.duration}
                </span>
                
                <div className="flex items-center gap-1.5">
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${
                    s.published 
                      ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" 
                      : s.premium 
                      ? "bg-white/5 text-white/50" 
                      : "bg-gray-100 text-gray-500"
                  }`}>
                    {s.published ? "Active" : "Draft"}
                  </span>
                  
                  <button 
                    onClick={() => handleDeleteService(s.id)}
                    className={`p-1.5 rounded-xl border transition-colors ${
                      s.premium
                        ? "border-white/5 text-white/60 hover:bg-white/5 hover:text-white"
                        : "border-gray-50 text-brand-text-muted hover:bg-gray-50 hover:text-red-500"
                    }`}
                  >
                    <LuTrash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                {s.premium && (
                  <span className="text-[9px] font-bold text-[#f2994a] tracking-widest uppercase flex items-center gap-1">
                    <LuSparkles className="w-3.5 h-3.5" /> Premium Experience
                  </span>
                )}
                <h4 className="font-serif text-lg sm:text-xl font-bold leading-tight">{s.name}</h4>
                <div className="pt-2 flex items-baseline">
                  <span className={`text-3xl font-extrabold tracking-tight ${s.premium ? "text-[#f2994a]" : "text-[#7c3aed]"}`}>
                    {s.price}
                  </span>
                </div>
              </div>

              <p className={`text-xs leading-relaxed font-semibold ${s.premium ? "text-white/70" : "text-brand-text-muted"}`}>
                {s.description}
              </p>

              {/* Deliverables checklist */}
              <div className={`space-y-3 pt-4 border-t ${s.premium ? "border-white/10" : "border-gray-100"}`}>
                <span className="text-[9px] font-bold uppercase tracking-wider block">Deliverables</span>
                <ul className="space-y-2">
                  {s.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs">
                      <span className={`shrink-0 font-bold ${s.premium ? "text-[#f2994a]" : "text-[#7c3aed]"}`}>✔</span>
                      <span className={s.premium ? "text-white/80" : "text-brand-text-muted/90"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Site toggling */}
            <div className={`pt-4 mt-6 border-t flex justify-between items-center z-10 relative ${
              s.premium ? "border-white/10" : "border-gray-100"
            }`}>
              <span className={`text-[9px] font-bold ${s.premium ? "text-white/60" : "text-brand-text-muted"}`}>Site Visibility:</span>
              <button
                onClick={() => handleTogglePublish(s.id)}
                className={`w-11 h-5.5 rounded-full p-0.5 transition-all duration-300 ${
                  s.published 
                    ? s.premium 
                      ? "bg-[#f2994a] justify-end" 
                      : "bg-[#7c3aed] justify-end" 
                    : "bg-gray-200 justify-start"
                } flex items-center`}
              >
                <div className="w-4.5 h-4.5 bg-white rounded-full shadow-md" />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* ================= PROGRAM CREATION MODAL ================= */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/45 backdrop-blur-md animate-fade-in px-4">
          <div className="w-full max-w-xl bg-white border border-[#7c3aed]/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fade-in-up">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-6 right-6 text-brand-dark hover:text-[#7c3aed] p-2 border border-gray-100 rounded-xl"
            >
              <LuX className="w-5 h-5" />
            </button>

            <form onSubmit={handleCreateService} className="space-y-5">
              <div className="space-y-1">
                <span className="text-[10px] bg-[#7c3aed]/5 text-[#7c3aed] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Configuration</span>
                <h3 className="font-serif text-lg font-bold text-brand-dark mt-2">Create Coaching Tier</h3>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-dark">Program Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Aligned Brand Mentorship"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-brand-cream/35 focus:outline-none"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-dark">Price ($)</label>
                      <input
                        type="text"
                        placeholder="999"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-3 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-brand-cream/35 focus:outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-dark">Duration</label>
                      <input
                        type="text"
                        placeholder="e.g. 6 Weeks"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full px-3 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-brand-cream/35 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-dark">Short Description</label>
                  <textarea
                    rows={3}
                    placeholder="Highlight core alignment outcomes & transformative values..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-4 border border-[#7c3aed]/10 rounded-2xl text-xs bg-brand-cream/35 focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-brand-dark">Feature Deliverables</label>
                    <button
                      type="button"
                      onClick={handleAddFeatureField}
                      className="text-[#7c3aed] text-xs font-bold hover:underline"
                    >
                      + Add Row
                    </button>
                  </div>
                  <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                    {featureInputs.map((val, idx) => (
                      <input
                        key={idx}
                        type="text"
                        placeholder={`Coaching deliverable item #${idx + 1}`}
                        value={val}
                        onChange={(e) => handleFeatureInputChange(idx, e.target.value)}
                        className="w-full px-3 py-2 border border-[#7c3aed]/5 rounded-xl text-xs focus:outline-none bg-[#FAF9FC]"
                      />
                    ))}
                  </div>
                </div>

                {/* Premium toggle */}
                <div className="flex items-center justify-between p-3.5 bg-brand-cream/35 border border-brand-purple/5 rounded-2xl">
                  <div>
                    <span className="text-xs font-bold text-brand-dark block">Luxury Brand Styling</span>
                    <span className="text-[9px] text-brand-text-muted">Displays this program in high-end dark theme card</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPremium(!isPremium)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-all ${
                      isPremium ? "bg-[#7c3aed] justify-end" : "bg-gray-200 justify-start"
                    } flex items-center`}
                  >
                    <div className="w-4.5 h-4.5 bg-white rounded-full shadow-md" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#7c3aed] text-white hover:bg-[#6d28d9] font-bold text-xs py-3.5 rounded-2xl transition-all w-full flex items-center justify-center gap-1.5 shadow-md shadow-[#7c3aed]/10"
              >
                Create Program Tier
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
