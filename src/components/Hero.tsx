import React, { useState } from "react";
import { Search, BadgeCheck, Sparkles, Terminal, Activity, ArrowRight } from "lucide-react";

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onExploreClick: () => void;
  onBrowseCategoriesClick: () => void;
  onSearchSubmitPreset: (val: string) => void;
}

export default function Hero({
  searchQuery,
  setSearchQuery,
  onExploreClick,
  onBrowseCategoriesClick,
  onSearchSubmitPreset
}: HeroProps) {
  const [internalSearch, setInternalSearch] = useState(searchQuery);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmitPreset(internalSearch);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalSearch(e.target.value);
    setSearchQuery(e.target.value); // Realtime filtering of components below
  };

  return (
    <div className="relative pt-12 pb-20 md:py-24 overflow-hidden grid-bg">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Top Micro Bracket Badge */}
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[11px] font-mono tracking-widest text-cyan-400 font-bold uppercase uppercase-badge select-none shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              NEXUS COMPONENT PROTOCOL
            </div>

            {/* Main Headlines */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              AI Agent Marketplace – Find the Perfect <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 font-bold">AI Bot</span> for Your Business
            </h1>

            {/* Description Paragraph */}
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Discover, review, and integrate high-performance pre-engineered templates into your 
              custom business flow. Connect standard conversational pipelines, PDF knowledge search, 
              and omnichannel handlers without starting from scratch.
            </p>

            {/* Live Search Input Box */}
            <form onSubmit={handleFormSubmit} className="mt-2 w-full max-w-lg">
              <div className="relative flex items-center p-1.5 bg-white/5 border border-white/10 rounded-2xl focus-within:border-cyan-500/50 backdrop-blur-sm transition-all shadow-2xl">
                <div className="pl-4 text-neutral-400">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  value={internalSearch}
                  onChange={handleInputChange}
                  placeholder="Find industry bots, features (e.g. Booking, Table, Real Estate)..."
                  className="w-full bg-transparent border-0 ring-0 focus:ring-0 text-white placeholder-neutral-500 text-sm px-3 py-2.5 outline-none selection:bg-cyan-500/30"
                />
                
                {/* Search Catalog Button */}
                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-2.5 rounded-xl text-xs font-extrabold tracking-wider whitespace-nowrap transition-all uppercase shadow-lg shadow-cyan-500/20 select-none border-none font-sans"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Glow Checkmarks List matching the image bottom checks */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3 font-mono text-xs text-neutral-400 select-none">
              <div className="flex items-center gap-2">
                <BadgeCheck size={16} className="text-cyan-400" />
                <span>Full Source Code Packages</span>
              </div>
              <div className="flex items-center gap-2">
                <BadgeCheck size={16} className="text-cyan-400" />
                <span>Interactive Blueprints</span>
              </div>
              <div className="flex items-center gap-2">
                <BadgeCheck size={16} className="text-cyan-400" />
                <span>Setup Checklists Integrated</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreClick}
                className="px-6 py-3 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold text-xs uppercase tracking-wider hover:bg-cyan-500/20 leading-none transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
              >
                Explore Hot Bots
                <ArrowRight size={14} />
              </button>
              <button
                onClick={onBrowseCategoriesClick}
                className="px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-neutral-200 font-bold text-xs uppercase tracking-wider transition-all"
              >
                Browse Focus Areas
              </button>
            </div>

          </div>

          {/* Hero Digital Terminal Widget Right (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[400px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl overflow-hidden group">
              {/* Corner Tech Decorators */}
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
              <div className="absolute top-0 left-0 w-12 h-1 bg-gradient-to-r from-cyan-500 to-transparent" />

              {/* Node State Active Box */}
              <div className="flex flex-col items-center justify-center py-6 border-b border-white/5">
                <div className="relative p-3.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] mb-4">
                  <Activity size={24} className="text-cyan-400 animate-pulse" />
                </div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                  NODE STATE: ACTIVE
                </h3>
                <span className="text-[10px] text-neutral-400 font-mono tracking-wider mt-1">
                  SYSTEM DISPATCH READY
                </span>
              </div>

              {/* Console Mock Log Screen */}
              <div className="mt-5 bg-black/40 backdrop-blur-md rounded-xl border border-white/5 p-4 font-mono text-[10px] space-y-2 leading-relaxed text-neutral-400">
                <div className="flex justify-between border-b border-white/5 pb-2 text-[9px] text-neutral-400">
                  <span>METRIC LATENCY</span>
                  <span className="text-emerald-400">0.02ms</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400">[$]</span>
                  <span>init aimarkaz_hub... OK</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-neutral-400">[-]</span>
                  <span>cache mapped: 6 major industries</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">[✔]</span>
                  <span>verification protocol complete</span>
                </div>
                <div className="pt-2 text-cyan-500/80 animate-pulse">
                  &gt; listening on platform webhook pipelines...
                </div>
              </div>

              {/* Small statistics ticker */}
              <div className="mt-5 grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-black/30 rounded-lg border border-white/5">
                  <span className="text-[10px] text-neutral-400 font-mono block">LIVE AGENTS</span>
                  <span className="text-sm font-bold text-white tracking-tight">100% SECURE</span>
                </div>
                <div className="p-3 bg-black/30 rounded-lg border border-white/5">
                  <span className="text-[10px] text-neutral-400 font-mono block">COMPRESS RATIO</span>
                  <span className="text-sm font-bold text-cyan-400 tracking-tight">25-50x SPEED</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
