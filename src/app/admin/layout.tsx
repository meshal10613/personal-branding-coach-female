"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LuLayoutDashboard, 
  LuCalendar, 
  LuUsers, 
  LuPackage, 
  LuInbox, 
  LuSettings, 
  LuMenu, 
  LuX, 
  LuBell, 
  LuSearch, 
  LuLogOut, 
  LuChevronDown,
  LuSparkles,
  LuClock,
  LuCheck,
  LuUser
} from "react-icons/lu";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path navigation
  useEffect(() => {
    setIsMobileOpen(false);
    setShowNotifications(false);
    setShowProfileMenu(false);
  }, [pathname]);

  const navItems = [
    { name: "Overview", href: "/admin", icon: LuLayoutDashboard, desc: "Business metrics & statistics" },
    { name: "Bookings", href: "/admin/bookings", icon: LuCalendar, desc: "Calls calendar scheduler" },
    { name: "Clients", href: "/admin/clients", icon: LuUsers, desc: "Onboarding & notes diary" },
    { name: "Services", href: "/admin/services", icon: LuPackage, desc: "Coaching programs setup" },
    { name: "Inquiries", href: "/admin/inquiries", icon: LuInbox, desc: "Lead inbox responses" },
    { name: "Settings", href: "/admin/settings", icon: LuSettings, desc: "Hours & channel integrations" },
  ];

  const initialNotifications = [
    { id: 1, text: "Sarah Adams booked a Discovery Call", category: "Booking", time: "10m ago", read: false, color: "text-[#7c3aed] bg-[#7c3aed]/10" },
    { id: 2, text: "New inquiry from Rebecca Lint (Starter Pack)", category: "Lead", time: "2h ago", read: false, color: "text-[#f2994a] bg-[#f2994a]/10" },
    { id: 3, text: "Align & Elevate VIP Day payment received", category: "Payment", time: "1d ago", read: true, color: "text-emerald-600 bg-emerald-500/10" },
  ];

  const [notifications, setNotifications] = useState(initialNotifications);

  const getPageTitle = () => {
    const activeItem = navItems.find((item) => item.href === pathname);
    return activeItem ? activeItem.name : "Dashboard";
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const hasUnread = notifications.some(n => !n.read);

  return (
    <div className="min-h-screen bg-[#FBF9FD] text-[#1E1E2F] flex font-sans antialiased">
      
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden lg:flex flex-col w-68 border-r border-[#7c3aed]/10 bg-white/70 backdrop-blur-xl p-6 justify-between shrink-0 sticky top-0 h-screen z-50">
        <div className="space-y-8">
          
          {/* Brand Identity / Logo */}
          <Link href="/" className="flex items-center gap-3 px-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7c3aed] to-[#f2994a] shadow-lg shadow-[#7c3aed]/15 group-hover:scale-105 transition-all duration-300">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white">
                <path
                  d="M12 5.5c-1.5-1.5-4-1.5-5.5 0s-1.5 4 0 5.5L12 16.5l5.5-5.5c1.5-1.5 1.5-4 0-5.5s-4-1.5-5.5 0z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-tight text-[#1E1E2F]">
                Coach<span className="text-[#7c3aed]">Energy</span>
              </span>
              <span className="block text-[8px] tracking-[0.25em] font-sans font-bold text-brand-text-muted/70 uppercase">Management Hub</span>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl transition-all duration-300 group relative ${
                    isActive
                      ? "bg-gradient-to-r from-[#7c3aed]/10 to-[#7c3aed]/5 text-[#7c3aed] shadow-[0_10px_25px_-5px_rgba(124,58,237,0.08)] font-bold"
                      : "text-brand-text-muted hover:text-[#7c3aed] hover:bg-[#7c3aed]/5 font-semibold"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-[#7c3aed] rounded-r-full" />
                  )}
                  <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-[#7c3aed]" : "text-brand-text-muted group-hover:text-[#7c3aed]"}`} />
                  <div className="flex flex-col">
                    <span className="text-xs leading-normal">{item.name}</span>
                    <span className="text-[9px] font-normal text-brand-text-muted/60 hidden group-hover:block transition-all">{item.desc}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer User Card */}
        <div className="space-y-4 pt-4 border-t border-[#7c3aed]/10">
          <div className="p-3 bg-gradient-to-br from-[#7c3aed]/5 to-[#f2994a]/5 border border-[#7c3aed]/10 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7c3aed] to-[#f2994a] p-0.5 shadow-sm">
                <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center font-serif font-bold text-[#7c3aed] text-xs">
                  ME
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-brand-dark flex items-center gap-1">
                  Meshal <LuSparkles className="w-3 h-3 text-[#f2994a]" />
                </p>
                <p className="text-[9px] text-brand-text-muted font-bold">Brand Strategist</p>
              </div>
            </div>
            
            <Link href="/admin/settings" className="text-brand-text-muted hover:text-[#7c3aed] p-1.5 bg-white border border-gray-100 rounded-lg shadow-sm">
              <LuSettings className="w-3.5 h-3.5" />
            </Link>
          </div>
          
          <button
            onClick={() => router.push("/login")}
            className="flex items-center justify-center gap-2 w-full py-3 text-xs font-bold text-red-500 rounded-2xl hover:bg-red-50 border border-transparent hover:border-red-100 transition-all duration-300"
          >
            <LuLogOut className="w-4 h-4" />
            Sign Out Dashboard
          </button>
        </div>
      </aside>

      {/* ================= MOBILE NAVIGATION MENU DRAWER ================= */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-brand-dark/45 backdrop-blur-md animate-fade-in">
          <div className="w-72 bg-white/95 backdrop-blur-xl p-6 flex flex-col justify-between h-full shadow-2xl relative animate-slide-in-left">
            <button
              onClick={() => setIsMobileOpen(false)}
              className="absolute top-6 right-6 text-brand-dark hover:text-[#7c3aed] p-2 rounded-xl border border-gray-100 bg-white"
            >
              <LuX className="w-5 h-5" />
            </button>

            <div className="space-y-8">
              {/* Brand Logo */}
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7c3aed] to-[#f2994a] shadow-md shadow-[#7c3aed]/15">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path
                      d="M12 5.5c-1.5-1.5-4-1.5-5.5 0s-1.5 4 0 5.5L12 16.5l5.5-5.5c1.5-1.5 1.5-4 0-5.5s-4-1.5-5.5 0z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
                <span className="font-serif text-lg font-bold tracking-tight text-[#1E1E2F]">
                  Coach<span className="text-[#7c3aed]">Energy</span>
                </span>
              </div>

              {/* Navigation list */}
              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center gap-3.5 px-4 py-3 text-xs font-bold rounded-2xl transition-all duration-200 ${
                        isActive
                          ? "bg-[#7c3aed]/10 text-[#7c3aed] border-l-4 border-[#7c3aed] pl-3"
                          : "text-brand-text-muted hover:text-[#7c3aed] hover:bg-[#7c3aed]/5"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Footer User Info */}
            <div className="space-y-4 pt-4 border-t border-[#7c3aed]/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7c3aed]/10 to-[#f2994a]/10 border border-[#7c3aed]/20 flex items-center justify-center font-serif font-bold text-[#7c3aed]">
                  ME
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-dark">Coach Meshal</p>
                  <p className="text-[10px] text-brand-text-muted font-medium">Head Coach</p>
                </div>
              </div>
              <button
                onClick={() => router.push("/login")}
                className="flex items-center justify-center gap-2 w-full py-3 text-xs font-bold text-red-500 rounded-2xl hover:bg-red-50 transition-colors"
              >
                <LuLogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MAIN CONTAINER VIEWPORT ================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        
        {/* Sticky Header Nav */}
        <header className={`h-20 bg-white/80 backdrop-blur-md border-b border-[#7c3aed]/10 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "shadow-md shadow-[#7c3aed]/5 bg-white/95" : ""
        }`}>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden text-brand-dark hover:text-[#7c3aed] p-2 border border-gray-100 rounded-xl bg-white shadow-sm"
            >
              <LuMenu className="w-5 h-5" />
            </button>
            
            <div>
              <h1 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-brand-dark flex items-center gap-2">
                {getPageTitle()}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            
            {/* Search Input focusing transition */}
            <div className="relative hidden md:block group">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-text-muted group-focus-within:text-[#7c3aed] transition-colors pointer-events-none">
                <LuSearch className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search clients, logs, packages..."
                className="w-68 pl-10 pr-4 py-2.5 border border-[#7c3aed]/10 rounded-2xl text-xs bg-brand-cream/35 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/10 focus:border-[#7c3aed] transition-all focus:w-80"
              />
            </div>

            {/* Notification Bell and Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
                className={`relative p-2.5 rounded-xl border border-[#7c3aed]/10 hover:bg-[#7c3aed]/5 transition-colors ${
                  showNotifications ? "bg-[#7c3aed]/5" : "bg-white"
                }`}
              >
                <LuBell className="w-5 h-5 text-brand-dark" />
                {hasUnread && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#f2994a] border-2 border-white rounded-full animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3.5 w-84 bg-white border border-[#7c3aed]/10 rounded-3xl shadow-xl py-3.5 z-50 animate-fade-in-up">
                  <div className="px-4 pb-3 border-b border-gray-50 flex justify-between items-center">
                    <div>
                      <span className="text-xs font-bold text-brand-dark block">Aligned Updates</span>
                      <span className="text-[9px] text-brand-text-muted font-medium">Keep track of incoming requests</span>
                    </div>
                    {hasUnread && (
                      <button 
                        onClick={handleMarkAllRead} 
                        className="text-[10px] text-[#7c3aed] font-bold hover:underline flex items-center gap-0.5"
                      >
                        <LuCheck className="w-3.5 h-3.5" /> Mark all read
                      </button>
                    )}
                  </div>
                  
                  <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div 
                        key={n.id} 
                        className={`p-4 hover:bg-[#FAF8FF] transition-colors flex gap-3 relative ${
                          !n.read ? "bg-[#7c3aed]/2" : ""
                        }`}
                      >
                        {!n.read && (
                          <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#f2994a] rounded-full" />
                        )}
                        <div className={`w-8 h-8 rounded-lg ${n.color} flex items-center justify-center font-bold text-[9px] shrink-0 uppercase tracking-wider`}>
                          {n.category[0]}
                        </div>
                        <div className="space-y-1 min-w-0">
                          <p className={`text-xs leading-relaxed ${!n.read ? "font-bold text-brand-dark" : "text-brand-text-muted"}`}>
                            {n.text}
                          </p>
                          <span className="text-[9px] text-brand-text-muted/70 flex items-center gap-1 font-medium">
                            <LuClock className="w-3 h-3 text-[#7c3aed]" /> {n.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl hover:bg-[#7c3aed]/5 transition-colors border border-[#7c3aed]/10 bg-white shadow-sm"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7c3aed] to-[#f2994a] text-white flex items-center justify-center font-serif text-xs font-bold">
                  M
                </div>
                <span className="text-xs font-bold hidden sm:inline text-brand-dark">Coach Meshal</span>
                <LuChevronDown className="w-3.5 h-3.5 text-brand-text-muted transition-transform group-aria-expanded:rotate-180" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3.5 w-52 bg-white border border-[#7c3aed]/10 rounded-2xl shadow-xl py-2 z-50 animate-fade-in-up">
                  <div className="px-4 py-2 border-b border-gray-50 flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-brand-dark">Meshal Rahman</span>
                    <span className="text-[9px] text-brand-text-muted">meshal@coach.com</span>
                  </div>
                  
                  <Link
                    href="/admin/settings"
                    className="flex items-center gap-2.5 px-4 py-3 text-xs text-brand-dark hover:bg-[#7c3aed]/5 font-semibold transition-colors"
                  >
                    <LuUser className="w-4 h-4 text-brand-text-muted" />
                    Edit Coach Profile
                  </Link>
                  <Link
                    href="/admin/settings"
                    className="flex items-center gap-2.5 px-4 py-3 text-xs text-brand-dark hover:bg-[#7c3aed]/5 font-semibold transition-colors"
                  >
                    <LuSettings className="w-4 h-4 text-brand-text-muted" />
                    Account Settings
                  </Link>
                  
                  <button
                    onClick={() => router.push("/login")}
                    className="flex items-center gap-2.5 w-full px-4 py-3 text-xs text-red-500 hover:bg-red-50 font-bold transition-colors text-left border-t border-gray-50"
                  >
                    <LuLogOut className="w-4 h-4" />
                    Sign Out Hub
                  </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Scrollable Viewport */}
        <main className="flex-grow p-5 sm:p-8 z-10 relative bg-[#FAF9FC]">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>

    </div>
  );
}
