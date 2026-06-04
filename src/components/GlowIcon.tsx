import React from "react";
import {
  UtensilsCrossed,
  ShoppingBag,
  Home,
  HeartPulse,
  GraduationCap,
  Briefcase,
  Layers,
  ChevronRight,
  Sparkles,
  Zap,
  Globe,
  ArrowRight,
  BadgeCheck,
  Search,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  MessageSquare,
  FileText,
  User,
  Building2,
  Check,
  LucideProps,
  MessageCircle,
  HelpCircle,
  Clock,
  ArrowLeft
} from "lucide-react";

interface GlowIconProps {
  name: string;
  size?: number;
  glowColor?: "cyan" | "purple" | "emerald" | "pink" | "blue" | "indigo";
}

export default function GlowIcon({ name, size = 24, glowColor = "cyan" }: GlowIconProps) {
  // Map icon name to Lucide component
  const getIcon = () => {
    switch (name) {
      case "UtensilsCrossed":
        return UtensilsCrossed;
      case "ShoppingBag":
        return ShoppingBag;
      case "Home":
        return Home;
      case "HeartPulse":
        return HeartPulse;
      case "GraduationCap":
        return GraduationCap;
      case "Briefcase":
        return Briefcase;
      case "Layers":
        return Layers;
      case "Globe":
        return Globe;
      case "Sparkles":
        return Sparkles;
      case "Zap":
        return Zap;
      case "ArrowRight":
        return ArrowRight;
      case "ArrowLeft":
        return ArrowLeft;
      case "BadgeCheck":
        return BadgeCheck;
      case "Search":
        return Search;
      case "CheckCircle2":
        return CheckCircle2;
      case "Phone":
        return Phone;
      case "Mail":
        return Mail;
      case "Send":
        return Send;
      case "MessageSquare":
        return MessageSquare;
      case "HelpCircle":
        return HelpCircle;
      case "Clock":
        return Clock;
      case "MessageCircle":
        return MessageCircle;
      default:
        return Sparkles;
    }
  };

  const IconComponent = getIcon();

  // Color classes for glow custom design matching the image
  const colorMap = {
    cyan: {
      bg: "bg-cyan-500/10 border-cyan-400/40 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]",
      glowBg: "from-cyan-500/5 to-transparent",
      ring: "group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
    },
    purple: {
      bg: "bg-purple-500/10 border-purple-400/40 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.2)]",
      glowBg: "from-purple-500/5 to-transparent",
      ring: "group-hover:border-purple-400 group-hover:shadow-[0_0_20px_rgba(192,132,252,0.4)]"
    },
    emerald: {
      bg: "bg-emerald-500/10 border-emerald-400/40 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.2)]",
      glowBg: "from-emerald-500/5 to-transparent",
      ring: "group-hover:border-emerald-400 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.4)]"
    },
    pink: {
      bg: "bg-pink-500/10 border-pink-400/40 text-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.2)]",
      glowBg: "from-pink-500/5 to-transparent",
      ring: "group-hover:border-pink-400 group-hover:shadow-[0_0_20px_rgba(244,114,182,0.4)]"
    },
    blue: {
      bg: "bg-blue-500/10 border-blue-400/40 text-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.2)]",
      glowBg: "from-blue-500/5 to-transparent",
      ring: "group-hover:border-blue-400 group-hover:shadow-[0_0_20px_rgba(96,165,250,0.4)]"
    },
    indigo: {
      bg: "bg-indigo-500/10 border-indigo-400/40 text-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.2)]",
      glowBg: "from-indigo-500/5 to-transparent",
      ring: "group-hover:border-indigo-400 group-hover:shadow-[0_0_20px_rgba(129,140,248,0.4)]"
    }
  };

  const style = colorMap[glowColor];

  return (
    <div className="relative flex items-center justify-center">
      {/* Dynamic Background Glow Halo */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-b ${style.glowBg} blur-xl`} />
      
      {/* Main Glow Icon Ring Container */}
      <div
        className={`relative flex items-center justify-center p-3.5 rounded-full border border-dashed transition-all duration-300 ${style.bg} ${style.ring}`}
      >
        <IconComponent size={size} className="relative z-10 transition-transform duration-300 group-hover:scale-110" />
      </div>
    </div>
  );
}
