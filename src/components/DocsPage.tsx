import React, { useState } from "react";
import { BookOpen, ArrowRight, ShieldCheck, HelpCircle, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { FAQS, SERVICE_CATEGORIES, INTEGRATION_PLATFORMS, WORKFLOW_STEPS, POST_PAYMENT_PHASES } from "../data";
import GlowIcon from "./GlowIcon";

interface DocsPageProps {
  onContactClick: () => void;
  onRequestClick: () => void;
}

export default function DocsPage({ onContactClick, onRequestClick }: DocsPageProps) {
  const [activeSection, setActiveSection] = useState("intro");
  const [openFaq, setOpenFaq] = useState<string | null>("faq-1");

  const sidebarItems = [
    { id: "intro", label: "1. Introduction" },
    { id: "industries", label: "2. Services Documentation" },
    { id: "how-it-works", label: "3. How AIMarkaz Works" },
    { id: "post-payment", label: "4. What Happens After?" },
    { id: "platforms", label: "5. Supported Profiles" },
    { id: "faqs", label: "6. Frequently Asked FAQs" }
  ];

  const handleToggleFaq = (id: string) => {
    if (openFaq === id) {
      setOpenFaq(null);
    } else {
      setOpenFaq(id);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-10 pb-20 grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Title heading line */}
        <div className="border-b border-neutral-900 pb-6 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="text-cyan-400" size={26} />
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Knowledge Hub &amp; Technical Docs
              </h1>
              <p className="text-xs text-neutral-500 font-mono mt-1">
                Everything you need to understand integration pathways, custom setups, and support flows.
              </p>
            </div>
          </div>
          
          <button
            onClick={onRequestClick}
            className="self-start md:self-auto text-xs font-mono font-bold tracking-widest text-cyan-400 hover:text-cyan-300 flex items-center gap-1 uppercase select-none"
          >
            Request Instant Deployment <ArrowRight size={14} />
          </button>
        </div>

        {/* Responsive Grid Structure: left sidebar (4 cols) and Main Docs Screen right (8 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* LEFT INDEX COLUMN: Navigation Drawer Index Panel (4 cols) */}
          <div className="md:col-span-4 space-y-2 sticky top-24 select-none">
            <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase block px-3 mb-2">
              DOCUMENTATION INDEX
            </span>
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-4 space-y-1.5 shadow-md">
              {sidebarItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-lg text-xs font-bold font-mono tracking-wide transition-all outline-none flex items-center justify-between ${
                      isActive
                        ? "text-cyan-400 bg-cyan-950/20 border-l-2 border-cyan-400"
                        : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className={`text-[9px] font-bold ${isActive ? "text-cyan-400" : "text-neutral-600"}`}>
                      &gt;
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MAIN CONTAINER RIGHT COLUMN: Detailed Specs Content display (8 cols) */}
          <div className="md:col-span-8 bg-neutral-950/50 rounded-2xl border border-neutral-900/60 p-6 sm:p-8 space-y-12">
            
            {/* 1. INTRODUCTION SECTION */}
            {activeSection === "intro" && (
              <section className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase select-none">SECTION 01</span>
                  <h2 className="text-xl font-bold text-white tracking-tight">Introduction: What is AIMarkaz?</h2>
                </div>
                <div className="prose text-neutral-300 text-sm leading-relaxed space-y-4">
                  <p>
                    AIMarkaz is an innovative, high-performance, and lightweight **AI Agent Marketplace and Lead Generation Platform** purpose-built to help businesses find, pre-audit, and customize automated solutions for their industries.
                  </p>
                  <p>
                    We bridge the technical gap by wrapping state-of-the-art conversational LLM modules (like Gemini and GPT pipelines) with zero-code interface shells that lay neatly over WhatsApp, websites, Telegram, and story DMs.
                  </p>
                  <div className="p-4 rounded-xl border border-neutral-800 bg-black/40 flex items-start gap-3">
                    <Sparkles className="text-[#a855f7] shrink-0 mt-0.5" size={16} />
                    <p className="text-xs text-neutral-400 leading-relaxed font-mono">
                      <strong>Dual Approach:</strong> You can select a turnkey ready-made bot blueprint (like **RestaurantGenie**) or submit custom specs to integrate internal enterprise database resources.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* 2. INDUSTRIES SERVICES DOCS */}
            {activeSection === "industries" && (
              <section className="space-y-8 animate-in fade-in duration-200">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#a855f7] font-bold uppercase select-none">SECTION 02</span>
                  <h2 className="text-xl font-bold text-white tracking-tight">Services Documentation</h2>
                </div>
                
                <p className="text-xs text-neutral-400 leading-normal">
                  Our ready-made bot instances are configured with precise conversational logic patterns matching these focus fields:
                </p>

                <div className="space-y-6">
                  {SERVICE_CATEGORIES.map((cat, idx) => (
                    <div key={cat.id} className="p-5 rounded-xl border border-neutral-900 bg-black/40 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950/30 px-2 py-0.5 rounded uppercase">
                          {cat.name}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        <strong>Overview:</strong> {cat.detailedDescription}
                      </p>
                      <ul className="text-[11px] text-neutral-400 list-disc pl-4 space-y-1">
                        <li><strong>Use Case scenario:</strong> {cat.useCaseDescription}</li>
                        <li><strong>Platform integration:</strong> {cat.platforms.join(", ")}</li>
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3. HOW IT WORKS TIMELINE PROCESS */}
            {activeSection === "how-it-works" && (
              <section className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase select-none">SECTION 03</span>
                  <h2 className="text-xl font-bold text-white tracking-tight">How AIMarkaz Works</h2>
                </div>

                <p className="text-xs text-neutral-400">
                  We deploy turn-key agents in 7 streamlined visual checkpoints:
                </p>

                {/* Vertical Process Steps indicator */}
                <div className="space-y-6 pt-2">
                  {WORKFLOW_STEPS.map((step) => (
                    <div key={step.step} className="flex gap-4 items-start relative group">
                      
                      {/* Left timeline line line divider draw */}
                      {step.step < WORKFLOW_STEPS.length && (
                        <div className="absolute left-[17px] top-9 bottom-[-16px] w-[2px] bg-neutral-900 group-hover:bg-cyan-500/10 transition-colors" />
                      )}

                      <div className="flex items-center justify-center h-9 w-9 rounded-full bg-cyan-950 border border-cyan-500/20 text-cyan-400 text-xs font-bold font-mono shadow-[0_0_10px_rgba(34,211,238,0.1)] shrink-0 select-none">
                        0{step.step}
                      </div>

                      <div className="flex-1 pt-1.5">
                        <h4 className="text-xs font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                          {step.title}
                        </h4>
                        <p className="text-[11px] text-neutral-400 leading-relaxed mt-1">
                          {step.description}
                        </p>
                      </div>

                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4. POST PAYMENT EXPECTED PROCESS WORKFLOW */}
            {activeSection === "post-payment" && (
              <section className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-pink-400 font-bold uppercase select-none">SECTION 04</span>
                  <h2 className="text-xl font-bold text-white tracking-tight">After Customization Request Process</h2>
                </div>

                <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-950/10 flex items-start gap-3 mb-4">
                  <ShieldCheck className="text-amber-400 shrink-0 mt-0.5" size={16} />
                  <p className="text-[10px] text-neutral-400 leading-relaxed font-mono">
                    <strong>Note:</strong> In this prototype version, forms generate on-screen visual confirmation tokens. This diagram illustrates the business onboarding workflow used during production delivery.
                  </p>
                </div>

                {/* Horizontal flow line of steps labels */}
                <div className="space-y-3 font-mono">
                  {POST_PAYMENT_PHASES.map((ph, idx) => (
                    <div key={ph.id} className="p-3 bg-neutral-950 border border-neutral-900 rounded-lg flex items-center gap-3 text-xs">
                      <span className="text-indigo-400 font-bold">STAGE 0{ph.id}</span>
                      <span className="text-neutral-500">•</span>
                      <div className="flex-1">
                        <span className="text-neutral-100 font-semibold">{ph.label}</span>
                        <p className="text-[10px] text-neutral-500 mt-0.5 leading-tight">{ph.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 5. SUPPORT INTEGRATION PROFILE PLATS */}
            {activeSection === "platforms" && (
              <section className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-blue-400 font-bold uppercase select-none">SECTION 05</span>
                  <h2 className="text-xl font-bold text-white tracking-tight">Supported Profiles</h2>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  AIMarkaz models integrate smoothly into popular conversational APIs without custom proxy servers:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {INTEGRATION_PLATFORMS.map((plat) => (
                    <div key={plat.id} className="p-4 rounded-2xl border border-neutral-900 bg-neutral-950/60 flex items-start gap-3">
                      <div className="flex flex-col">
                        <span className={`text-[11px] font-bold font-mono tracking-wide ${plat.colorClass}`}>
                          {plat.name}
                        </span>
                        <p className="text-[11px] text-neutral-400 leading-relaxed mt-1.5">
                          {plat.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 6. EXPANDABLE FUNCTIONAL FAQ ACCORDION */}
            {activeSection === "faqs" && (
              <section className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase select-none">SECTION 06</span>
                  <h2 className="text-xl font-bold text-white tracking-tight">Frequently Asked Questions (FAQ)</h2>
                </div>

                <div className="space-y-3 select-none">
                  {FAQS.map((faq) => {
                    const isOpen = openFaq === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="rounded-lg border border-neutral-900 bg-neutral-950/80 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleFaq(faq.id)}
                          className="w-full text-left p-4 flex items-center justify-between gap-4 font-sans text-xs font-semibold text-white hover:bg-neutral-900/60 transition-all focus:outline-none"
                        >
                          <span className="leading-snug">{faq.question}</span>
                          {isOpen ? (
                            <ChevronUp size={16} className="text-cyan-400 select-none shrink-0" />
                          ) : (
                            <ChevronDown size={16} className="text-neutral-500 select-none shrink-0" />
                          )}
                        </button>
                        
                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 text-[11px] text-neutral-400 leading-relaxed border-t border-neutral-900 bg-neutral-950 animate-in fade-in duration-200">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* GENERAL CONTACT SUPPORT CTA AREA */}
            <div className="mt-14 pt-8 border-t border-neutral-900/60 text-center space-y-4 rounded-xl bg-neutral-950/35 p-6 border border-dashed select-none">
              <h3 className="text-base font-bold text-white tracking-wide">
                Need More Information?
              </h3>
              <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
                Connect directly with our onboarding specialists to review specific integration scope and timing details.
              </p>
              <div className="flex justify-center items-center gap-4">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 text-[11px] font-mono tracking-widest uppercase font-bold"
                >
                  Contact Us
                </button>
                <button
                  type="button"
                  onClick={onRequestClick}
                  className="px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black text-[11px] font-mono tracking-widest uppercase font-bold shadow-md"
                >
                  Request an AI Agent
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
