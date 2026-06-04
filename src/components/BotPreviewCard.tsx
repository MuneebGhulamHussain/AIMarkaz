import React, { useState } from "react";
import { Star, Heart, ArrowUpRight, ShieldCheck, HelpCircle } from "lucide-react";
import { BotPackage } from "../types";
import GlowIcon from "./GlowIcon";

interface BotPreviewCardProps {
  bot: BotPackage;
  onViewDetails: () => void;
  index: number;
}

export default function BotPreviewCard({ bot, onViewDetails, index }: BotPreviewCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Ratings generation to mimic the reference image values
  const ratings = [
    { score: 4.8, count: 124 },
    { score: 4.7, count: 2118 },
    { score: 4.9, count: 1465 }
  ];
  const { score, count } = ratings[index % ratings.length];

  // Specific glow settings matching index
  const selectGlowMap = (idx: number) => {
    switch (idx % 3) {
      case 0:
        return { color: "purple" as const, borderGlow: "group-hover:border-purple-500/40 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]" };
      case 1:
        return { color: "pink" as const, borderGlow: "group-hover:border-pink-500/40 group-hover:shadow-[0_0_20px_rgba(244,114,182,0.15)]" };
      default:
        return { color: "cyan" as const, borderGlow: "group-hover:border-cyan-500/40 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]" };
    }
  };

  const glowStyle = selectGlowMap(index);

  const overlayMap = {
    purple: "from-purple-500/5",
    pink: "from-pink-500/5",
    cyan: "from-cyan-500/5"
  };
  const overlayGrad = overlayMap[glowStyle.color] || "from-cyan-500/5";

  return (
    <div className={`group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 flex flex-col justify-between h-full transition-all duration-300 hover:bg-white/10 overflow-hidden ${glowStyle.borderGlow}`}>
      {/* Decorative colored ambient highlight on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${overlayGrad} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl`} />
      
      {/* Favorite Heart Button top right */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsFavorite(!isFavorite);
        }}
        className="absolute top-5 right-5 z-20 p-2 rounded-full border border-white/10 bg-[#020308]/60 backdrop-blur-md text-neutral-500 hover:text-rose-500 hover:border-rose-500/40 transition-all select-none"
        aria-label="Add to favorites"
      >
        <Heart size={14} className={isFavorite ? "fill-rose-500 text-rose-500" : "transition-transform group-hover:scale-110"} />
      </button>

      <div>
        {/* GlowIcon ring top-centered icon */}
        <div className="flex justify-center pt-2 pb-6 border-b border-dashed border-neutral-900/60">
          <GlowIcon name={bot.iconName} size={22} glowColor={glowStyle.color} />
        </div>

        {/* Badge segment matching sub-tag structure in visual */}
        <div className="mt-5">
          <span className="inline-block text-[9px] font-mono font-bold tracking-widest text-[#a855f7] bg-purple-950/20 border border-purple-500/20 px-2 py-0.5 rounded uppercase select-none">
            {bot.badge}
          </span>
        </div>

        {/* Bot Title & Short Summary */}
        <h3 className="text-xl font-extrabold text-white tracking-tight mt-3 group-hover:text-cyan-400 transition-colors">
          {bot.name}
        </h3>
        
        <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed line-clamp-3">
          {bot.description}
        </p>

        {/* Platforms Indicator Icons tags */}
        <div className="mt-4 pt-4 border-t border-neutral-900/40">
          <span className="text-[10px] text-neutral-500 font-mono block mb-2 select-none">PROFILES SUPPORTED</span>
          <div className="flex flex-wrap gap-1.5 select-none">
            {bot.supportedPlatforms.map((plat, idx) => (
              <span
                key={idx}
                className="text-[9px] font-mono text-neutral-300 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-md"
              >
                {plat}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        {/* Horizontal ratings row dividing details */}
        <div className="mt-6 pt-4 border-t border-neutral-900/60 flex items-center justify-between font-mono select-none">
          {/* Star segment */}
          <div className="flex items-center gap-1.5">
            <Star size={13} className="text-amber-400 fill-amber-400 animate-pulse" />
            <span className="text-white text-xs font-bold leading-none">{score}</span>
            <span className="text-neutral-500 text-[10px]">({count})</span>
          </div>

          {/* Pricing Segments detail */}
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] text-neutral-500">From</span>
            <span className="text-[#c084fc] font-bold text-sm leading-none">${bot.prices.basic}</span>
            <span className="text-[10px] text-neutral-500">/mo</span>
          </div>
        </div>

        {/* Deploy button mirroring UI design precisely */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails();
          }}
          className="w-full mt-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-white font-mono font-bold tracking-wider text-xs uppercase hover:opacity-90 transform hover:-translate-y-0.5 transition-all outline-none"
        >
          Deploy / View Details
        </button>
      </div>

    </div>
  );
}
