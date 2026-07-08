"use client";

import { useState, useEffect } from "react";
import { 
  LuUser, 
  LuCalendar, 
  LuCreditCard, 
  LuVideo, 
  LuSave, 
  LuSparkles, 
  LuGlobe,
  LuLink,
  LuClock
} from "react-icons/lu";

interface ProfileSettings {
  coachName: string;
  bio: string;
  email: string;
  timezone: string;
}

export default function SettingsPage() {
  const [profile, setProfile] = useState<ProfileSettings>({
    coachName: "Coach Meshal",
    bio: "Helping women build confidence, clarity and aligned action so they can create a life and business that feels good on the inside and out.",
    email: "meshal@bigcoachenergy.com",
    timezone: "GMT+06:00 (Bangladesh Time)"
  });

  const [availability, setAvailability] = useState({
    monday: true,
    tuesday: true,
    wednesday: true,
    thursday: true,
    friday: true,
    saturday: false,
    sunday: false,
    startTime: "10:00",
    endTime: "16:00"
  });

  const [integrations, setIntegrations] = useState({
    zoom: true,
    googleCalendar: true,
    stripe: false
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedProfile = localStorage.getItem("settings_profile");
    const storedAvailability = localStorage.getItem("settings_availability");
    const storedIntegrations = localStorage.getItem("settings_integrations");

    if (storedProfile) setProfile(JSON.parse(storedProfile));
    if (storedAvailability) setAvailability(JSON.parse(storedAvailability));
    if (storedIntegrations) setIntegrations(JSON.parse(storedIntegrations));
  }, []);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem("settings_profile", JSON.stringify(profile));
      localStorage.setItem("settings_availability", JSON.stringify(availability));
      localStorage.setItem("settings_integrations", JSON.stringify(integrations));
      alert("Settings updated and aligned successfully!");
    }, 1000);
  };

  const toggleDay = (day: string) => {
    setAvailability({
      ...availability,
      [day]: !availability[day as keyof typeof availability]
    });
  };

  const toggleIntegration = (key: string) => {
    setIntegrations({
      ...integrations,
      [key]: !integrations[key as keyof typeof integrations]
    });
  };

  return (
    <form onSubmit={handleSaveSettings} className="space-y-8">
      
      {/* Save Button Header */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-4 flex-wrap gap-4">
        <div>
          <p className="text-xs text-brand-text-muted font-medium">Configure profile settings, availability hours, and connected channels</p>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#7c3aed] text-white hover:bg-[#6d28d9] font-bold text-xs px-6 py-3 rounded-2xl transition-all shadow-md shadow-[#7c3aed]/10 flex items-center gap-1.5 disabled:opacity-50 hover:scale-102"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <LuSave className="w-4 h-4" /> Save Configuration
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LEFT COLUMN: PROFILE & AVAILABILITY ================= */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Profile Card */}
          <div className="bg-white border border-[#7c3aed]/10 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <h3 className="font-serif text-base font-bold text-brand-dark flex items-center gap-2">
              <LuUser className="w-5 h-5 text-[#7c3aed]" /> Profile Settings
            </h3>
            
            <div className="flex items-center gap-4 border-b border-gray-50 pb-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#7c3aed] to-[#f2994a] p-0.5 shadow-md shadow-[#7c3aed]/10">
                <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center font-serif text-2xl font-bold text-[#7c3aed]">
                  M
                </div>
              </div>
              <div>
                <button type="button" className="text-xs font-bold text-[#7c3aed] hover:underline">Upload Custom Avatar</button>
                <p className="text-[9px] text-brand-text-muted font-semibold mt-1">PNG or JPG formats up to 2MB allowed</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark">Coaching Brand Name</label>
                <input
                  type="text"
                  value={profile.coachName}
                  onChange={(e) => setProfile({ ...profile, coachName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-[#FAF9FC]/30 focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark">Business Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-[#FAF9FC]/30 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-dark">Coaching Statement Biography</label>
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full p-4 border border-[#7c3aed]/10 rounded-2xl text-xs bg-[#FAF9FC]/30 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/15"
                required
              />
            </div>
          </div>

          {/* Availability Card */}
          <div className="bg-white border border-[#7c3aed]/10 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <h3 className="font-serif text-base font-bold text-brand-dark flex items-center gap-2">
              <LuCalendar className="w-5 h-5 text-[#f2994a]" /> Office Booking Hours
            </h3>

            <div className="space-y-3">
              <label className="text-xs font-bold text-brand-dark block">Availability Workdays</label>
              <div className="flex flex-wrap gap-2">
                {["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"].map((day) => {
                  const active = availability[day as keyof typeof availability];
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        active 
                          ? "border-[#7c3aed] bg-[#7c3aed]/5 text-[#7c3aed] shadow-sm shadow-[#7c3aed]/5"
                          : "border-gray-100 bg-[#FAF9FC] text-brand-text-muted hover:bg-gray-50"
                      }`}
                    >
                      {day.substring(0, 3).toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-sm">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark">Start Shift</label>
                <input
                  type="time"
                  value={availability.startTime}
                  onChange={(e) => setAvailability({ ...availability, startTime: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-[#FAF9FC]/30 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark">End Shift</label>
                <input
                  type="time"
                  value={availability.endTime}
                  onChange={(e) => setAvailability({ ...availability, endTime: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[#7c3aed]/10 rounded-xl text-xs bg-[#FAF9FC]/30 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-gray-50 pt-4 text-[10px] text-brand-text-muted font-bold">
              <LuGlobe className="w-4.5 h-4.5 text-[#7c3aed]" />
              <span>Current Timezone:</span>
              <span className="text-brand-dark">{profile.timezone}</span>
            </div>
          </div>

        </div>

        {/* ================= RIGHT COLUMN: INTEGRATIONS ================= */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#7c3aed]/10 p-6 rounded-3xl shadow-sm space-y-6">
            <h3 className="font-serif text-base font-bold text-brand-dark flex items-center gap-2">
              <LuLink className="w-5 h-5 text-brand-purple" /> Integrations
            </h3>

            <div className="space-y-4">
              
              {/* Zoom */}
              <div className="p-4 border border-gray-50 rounded-2xl flex justify-between items-center bg-[#FAF9FC]/50 hover:border-[#7c3aed]/15 transition-all">
                <div className="flex items-center gap-3">
                  <LuVideo className="w-5 h-5 text-blue-500 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark">Zoom Meetings</h4>
                    <span className="text-[9px] text-brand-text-muted font-semibold">Auto-generate Zoom call URLs</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleIntegration("zoom")}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-all shrink-0 ${
                    integrations.zoom ? "bg-blue-500 justify-end" : "bg-gray-200 justify-start"
                  } flex items-center`}
                >
                  <div className="w-4.5 h-4.5 bg-white rounded-full shadow" />
                </button>
              </div>

              {/* Google Calendar */}
              <div className="p-4 border border-gray-50 rounded-2xl flex justify-between items-center bg-[#FAF9FC]/50 hover:border-[#7c3aed]/15 transition-all">
                <div className="flex items-center gap-3">
                  <LuCalendar className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark">Google Calendar</h4>
                    <span className="text-[9px] text-brand-text-muted font-semibold">Sync scheduler bookings</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleIntegration("googleCalendar")}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-all shrink-0 ${
                    integrations.googleCalendar ? "bg-emerald-500 justify-end" : "bg-gray-200 justify-start"
                  } flex items-center`}
                >
                  <div className="w-4.5 h-4.5 bg-white rounded-full shadow" />
                </button>
              </div>

              {/* Stripe */}
              <div className="p-4 border border-gray-50 rounded-2xl flex justify-between items-center bg-[#FAF9FC]/50 hover:border-[#7c3aed]/15 transition-all">
                <div className="flex items-center gap-3">
                  <LuCreditCard className="w-5 h-5 text-indigo-500 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark">Stripe Payments</h4>
                    <span className="text-[9px] text-brand-text-muted font-semibold">Connect program checkout buttons</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleIntegration("stripe")}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-all shrink-0 ${
                    integrations.stripe ? "bg-indigo-500 justify-end" : "bg-gray-200 justify-start"
                  } flex items-center`}
                >
                  <div className="w-4.5 h-4.5 bg-white rounded-full shadow" />
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>

    </form>
  );
}
