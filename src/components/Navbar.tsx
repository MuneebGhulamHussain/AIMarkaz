import React, { useState } from "react";
import { MessageSquareCode, Menu, X, ArrowRight, Sparkles, LogOut, User } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onRequestClick: () => void;
  currentUser: { email: string; role: "user" | "admin" } | null;
  onLogout: () => void;
}

export default function Navbar({ 
  currentPage, 
  setCurrentPage, 
  onRequestClick, 
  currentUser, 
  onLogout 
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "pricing", label: "Pricing" },
    { id: "docs", label: "Docs" },
    { id: "contact", label: "Contact" }
  ];

  // If active session is Admin, mount the admin control link directly in the navigation
  const activeNavItems = [...navItems];
  if (currentUser?.role === "admin") {
    activeNavItems.push({ id: "admin", label: "Admin Portal" });
  }

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#020308]/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title with Glow Circle & Text */}
          <div
            onClick={() => setCurrentPage("home")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/30 shadow-[0_0_15px_rgba(6,182,212,0.2)] group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
              <MessageSquareCode size={22} className="text-cyan-400" />
              <div className="absolute inset-0 rounded-lg bg-cyan-400/5 blur-sm" />
            </div>
            
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white flex items-center">
                AI<span className="text-cyan-400 font-bold">Markaz</span>
                <span className="ml-1 text-[8px] tracking-widest text-cyan-400/80 px-1 py-0.5 rounded border border-cyan-300/20 bg-cyan-950/30 uppercase font-mono font-bold">
                  v1.0
                </span>
              </span>
              <span className="text-[10px] text-neutral-500 tracking-wider font-mono">AGENT PLATFORM</span>
            </div>
          </div>

          {/* Large Screen Nav Menu */}
          <div className="hidden md:flex items-center gap-x-1">
            {activeNavItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "text-cyan-400 bg-cyan-950/20 border border-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900/60"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Action Call for Requesting AI Agents & Authentication states */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* User Session Badges */}
            {currentUser ? (
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full pl-3.5 pr-2 py-1 select-none">
                <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                  <User size={11} className="text-cyan-400" />
                  <span className="max-w-[110px] truncate text-slate-300 font-bold">
                    {currentUser.email.split("@")[0]}
                  </span>
                  {currentUser.role === "admin" && (
                    <span className="text-[8px] bg-rose-500/15 border border-rose-500/30 text-rose-400 rounded px-1 font-bold">ADMIN</span>
                  )}
                </span>
                
                <button
                  onClick={onLogout}
                  className="p-1.5 rounded-full bg-black/40 hover:bg-rose-950/30 border border-white/5 hover:border-rose-500/30 text-neutral-400 hover:text-rose-400 transition-all cursor-pointer"
                  title="Logout Session"
                >
                  <LogOut size={11} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentPage("login")}
                className="px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-widest uppercase border border-white/10 hover:border-cyan-400/30 bg-black/45 hover:bg-cyan-950/15 text-neutral-300 hover:text-cyan-400 transition-all cursor-pointer"
              >
                Sign In
              </button>
            )}

            <button
              onClick={onRequestClick}
              className="px-5 py-2.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold hover:bg-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all flex items-center gap-1.5 font-mono uppercase tracking-wider cursor-pointer"
            >
              Request Bot &rarr;
            </button>
          </div>

          {/* Mobile responsive toggle button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden border-t border-neutral-900 bg-neutral-950 px-4 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1.5">
            {activeNavItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold tracking-wide transition-all ${
                    isActive
                      ? "text-cyan-400 bg-cyan-950/30 border-l-2 border-cyan-400"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-neutral-900 flex flex-col gap-3">
            
            {/* Mobile Auth button status */}
            {currentUser ? (
              <div className="flex items-center justify-between p-3.5 bg-white/5 border border-white/10 rounded-xl">
                <span className="text-xs uppercase font-mono tracking-wider text-slate-300 flex items-center gap-1.5">
                  <User size={13} className="text-cyan-400 animate-pulse" />
                  <span className="truncate max-w-[150px]">{currentUser.email}</span>
                </span>
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="px-3 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg text-xs font-mono font-bold tracking-wider uppercase border border-rose-500/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setCurrentPage("login");
                  setIsOpen(false);
                }}
                className="w-full py-3 rounded-xl text-center bg-white/5 text-neutral-300 hover:text-white hover:bg-white/10 border border-white/10 font-bold uppercase transition-all font-mono text-xs"
              >
                Sign In
              </button>
            )}

            <button
              onClick={() => {
                onRequestClick();
                setIsOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-center bg-cyan-400 text-black font-semibold uppercase font-mono tracking-wider text-xs shadow-[0_0_15px_rgba(34,211,238,0.3)] cursor-pointer"
            >
              Request an AI Agent
              <Sparkles size={14} className="text-black" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
