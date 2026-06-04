import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { ServiceCategory } from "../types";
import GlowIcon from "./GlowIcon";

interface ServiceCardProps {
  category: ServiceCategory;
  onClick: () => void;
  index: number;
}

export default function ServiceCard({ category, onClick, index }: ServiceCardProps) {
  // Cycle glow colors for aesthetic separation
  const glowColors: Array<"cyan" | "purple" | "emerald" | "pink" | "blue" | "indigo"> = [
    "cyan",
    "purple",
    "emerald",
    "pink",
    "blue",
    "indigo"
  ];
  const color = glowColors[index % glowColors.length];

  // Map glowing hover gradients
  const hoverGradients = {
    cyan: "from-cyan-500/5",
    purple: "from-purple-500/5",
    emerald: "from-emerald-500/5",
    pink: "from-pink-500/5",
    blue: "from-blue-500/5",
    indigo: "from-indigo-500/5"
  };
  const hoverGrad = hoverGradients[color] || "from-cyan-500/5";

  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 p-6 flex flex-col justify-between h-full focus:outline-none overflow-hidden"
    >
      {/* Decorative inner glow hover element matching theme color */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${hoverGrad} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

      <div>
        {/* GlowIcon placement */}
        <div className="flex justify-between items-start mb-6">
          <GlowIcon name={category.iconName} size={20} glowColor={color} />
          
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded uppercase select-none">
            TAXONOMY 0{index + 1}
          </span>
        </div>

        {/* Name and Description */}
        <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
          {category.name}
        </h3>
        
        <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed">
          {category.description}
        </p>

        {/* Render dynamic bullet pills as preview tag context */}
        <div className="mt-4 flex flex-wrap gap-1.5 select-none">
          {category.features.slice(0, 2).map((feat, fIdx) => (
            <span
              key={fIdx}
              className="text-[9px] font-mono whitespace-nowrap text-cyan-400/80 bg-cyan-950/20 border border-cyan-400/10 px-2 py-0.5 rounded-full"
            >
              {feat}
            </span>
          ))}
          {category.platforms.slice(0, 1).map((plat, pIdx) => (
            <span
              key={pIdx}
              className="text-[9px] font-mono whitespace-nowrap text-purple-400/80 bg-purple-950/20 border border-purple-400/10 px-2 py-0.5 rounded-full"
            >
              {plat}
            </span>
          ))}
        </div>
      </div>

      {/* Learn More Button Anchor indicator */}
      <div className="mt-6 pt-4 border-t border-neutral-900/40 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-cyan-400 group-hover:text-cyan-300 transition-all font-mono">
        <span>Learn More Details</span>
        <ArrowRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </div>
  );
}
