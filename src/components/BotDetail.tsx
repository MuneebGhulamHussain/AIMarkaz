import React, { useState } from "react";
import { ChevronLeft, Star, Heart, Check, HelpCircle, ShieldAlert, Sparkles, Send } from "lucide-react";
import { BotPackage } from "../types";
import GlowIcon from "./GlowIcon";

interface BotDetailProps {
  bot: BotPackage;
  onBack: () => void;
  onRequestThisBot: (botName: string) => void;
}

export default function BotDetail({ bot, onBack, onRequestThisBot }: BotDetailProps) {
  const [selectedPlan, setSelectedPlan] = useState<"basic" | "standard" | "premium">("standard");

  const plans = [
    {
      id: "basic" as const,
      name: "Basic Blueprint",
      price: bot.prices.basic,
      desc: "Perfect wrapper for simple single-channel FAQs and initial routing.",
      includes: [
        "1 Supported Integration Profile",
        "Up to 1,500 active matches / month",
        "Single PDF (up to 10MB) knowledge base",
        "Standard conversational UI styling",
        "E-Mail client integration support"
      ]
    },
    {
      id: "standard" as const,
      name: "Standard Flow",
      price: bot.prices.standard,
      desc: "Excellent choice for scaling multi-platform workflows with automated schedules.",
      includes: [
        "3 Supported Integration Profiles",
        "Up to 6,000 active matches / month",
        "Multi-PDF vector embedding directories",
        "Custom themed conversational styling",
        "Direct handoff trigger hook webhooks",
        "Priority WhatsApp business guidelines"
      ]
    },
    {
      id: "premium" as const,
      name: "Premium Pipeline",
      price: bot.prices.premium,
      desc: "Custom high-concurrence package matching enterprise dataset syncs.",
      includes: [
        "All Supported Integration Profiles",
        "Unlimited active matches / month",
        "Full database / API secure queries",
        "Custom LLM voice tone fine-tuning",
        "Real-time analytics event dispatch",
        "24/7 designated engineers standby"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-neutral-400 hover:text-cyan-400 uppercase mb-8 transition-colors select-none group"
        >
          <ChevronLeft size={16} className="transform transition-transform group-hover:-translate-x-1" />
          Back to list
        </button>

        {/* Header Summary block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Logo segment with Glow ring center */}
          <div className="lg:col-span-4 flex flex-col items-center text-center p-8 rounded-2xl border border-neutral-900 bg-neutral-950/80 w-full relative">
            <div className="absolute top-0 right-0 w-2 h-2 bg-cyan-400 rounded-bl-lg" />
            
            <GlowIcon name={bot.iconName} size={40} glowColor="cyan" />
            
            <span className="mt-5 text-[9px] font-mono tracking-widest text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded uppercase select-none">
              READY-MADE INSTANCE
            </span>

            <h1 className="text-2xl font-black text-white mt-3 tracking-tight">
              {bot.name}
            </h1>

            <p className="text-[11px] text-cyan-400 font-mono tracking-wide font-bold mt-1 uppercase select-none">
              {bot.badge}
            </p>

            <div className="mt-4 flex items-center gap-1 font-mono text-xs text-amber-400 select-none">
              <Star size={13} className="fill-amber-400" />
              <span>4.9 / 5.0 (Customer Evaluation)</span>
            </div>

            <div className="mt-6 pt-5 w-full border-t border-neutral-900/60 flex items-center justify-around select-none">
              <div className="text-center">
                <span className="text-[10px] text-neutral-500 font-mono block uppercase">Base</span>
                <span className="text-sm font-bold text-white">${bot.prices.basic}/mo</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-neutral-500 font-mono block uppercase">Scale</span>
                <span className="text-sm font-bold text-white">${bot.prices.standard}/mo</span>
              </div>
            </div>
          </div>

          {/* Details segment right info details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-900 bg-neutral-950/40">
              <h2 className="text-xl font-bold text-white tracking-tight">
                Solution Specifications
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                {bot.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bot.features.map((feat, idx) => (
                  <div key={idx} className="flex gap-2.5 text-xs text-neutral-300 items-start">
                    <span className="flex items-center justify-center h-4 w-4 rounded bg-cyan-950 text-cyan-400 font-bold shrink-0 font-mono text-[9px] mt-0.5">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Example Use Cases segments */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white tracking-wide border-b border-neutral-900 pb-2 select-none">
                Interactive Mock Scenarios
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {bot.exampleUseCases.map((useCase, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-neutral-900 bg-neutral-950 text-xs">
                    <span className="text-[9px] font-mono text-cyan-400 font-bold block mb-2 select-none">
                      SCENARIO 0{idx + (1)}
                    </span>
                    <p className="text-neutral-400 leading-relaxed">
                      {useCase}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Supported platforms list details */}
            <div>
              <h3 className="text-xs font-bold font-mono tracking-widest text-neutral-500 uppercase mb-3 select-none">
                VERIFIED PLATFORM HOOKS FOR THIS BOT
              </h3>
              <div className="flex flex-wrap gap-2 select-none">
                {bot.supportedPlatforms.map((plat, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono text-neutral-300 bg-neutral-900 border border-neutral-800 px-3.5 py-1.5 rounded-lg"
                  >
                    {plat}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Detailed packages pricing grids display block */}
        <div className="pt-8 border-t border-neutral-900/40 select-none">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Package Configurations
            </h2>
            <p className="text-xs text-neutral-500">
              Choose the implementation stage tailored to your client volume. Pricing represents model wrapper maintenance support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            {plans.map((pl) => {
              const isActivePlanSelection = selectedPlan === pl.id;
              return (
                <div
                  key={pl.id}
                  onClick={() => setSelectedPlan(pl.id)}
                  className={`group cursor-pointer rounded-2xl border p-6 flex flex-col justify-between h-full transition-all duration-300 ${
                    isActivePlanSelection
                      ? "bg-cyan-950/15 border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.15)]"
                      : "bg-neutral-950/80 border-neutral-900 hover:border-neutral-800 hover:bg-neutral-950"
                  }`}
                >
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-baseline mb-4">
                      <h4 className={`text-base font-bold transition-colors ${isActivePlanSelection ? "text-cyan-400" : "text-white group-hover:text-cyan-400"}`}>
                        {pl.name}
                      </h4>
                      {isActivePlanSelection && (
                        <span className="text-[9px] font-mono font-bold tracking-widest text-[#a855f7] bg-purple-950/20 border border-purple-500/20 px-2 py-0.5 rounded">
                          SELECTED
                        </span>
                      )}
                    </div>

                    {/* Price Tag */}
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-2xl font-black text-white">${pl.price}</span>
                      <span className="text-neutral-500 text-xs">/month</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                      {pl.desc}
                    </p>

                    {/* List of features */}
                    <div className="space-y-2 text-xs text-neutral-300 border-t border-neutral-900/60 pt-4">
                      {pl.includes.map((incl, idx) => (
                        <div key={idx} className="flex gap-2 items-start">
                          <Check size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{incl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing trigger matching action button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestThisBot(`${bot.name} (${pl.name})`);
                    }}
                    className={`w-full mt-8 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all select-none ${
                      isActivePlanSelection
                        ? "bg-cyan-400 text-black shadow-[0_0_15px_rgba(34,211,238,0.25)] hover:bg-cyan-300"
                        : "bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white"
                    }`}
                  >
                    Request This Bot
                  </button>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
