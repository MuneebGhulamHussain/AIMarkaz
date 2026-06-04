import React, { useState, useEffect } from "react";
import { CheckCircle2, ChevronLeft, Calendar, Sparkles, Send } from "lucide-react";
import { ServiceCategory } from "../types";
import GlowIcon from "./GlowIcon";

interface ServiceDetailProps {
  category: ServiceCategory;
  allCategories: ServiceCategory[];
  onBack: () => void;
  onSubmitRequest: (formData: any) => void;
}

export default function ServiceDetail({ category, allCategories, onBack, onSubmitRequest }: ServiceDetailProps) {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [botCategory, setBotCategory] = useState(category.id);
  const [platform, setPlatform] = useState("Website Widget");
  const [plan, setPlan] = useState("Standard");
  const [requirements, setRequirements] = useState("");
  const [notes, setNotes] = useState("");

  // Sync category state when props change
  useEffect(() => {
    setBotCategory(category.id);
  }, [category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim() && email.trim()) {
      onSubmitRequest({
        fullName: fullName.trim(),
        businessName: businessName.trim(),
        email: email.trim(),
        category: botCategory,
        platform,
        plan,
        requirements: requirements.trim(),
        notes: notes.trim()
      });
      // Clear forms
      setFullName("");
      setBusinessName("");
      setEmail("");
      setRequirements("");
      setNotes("");
    }
  };

  return (
    <div className="min-h-screen bg-black pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation header line */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-neutral-400 hover:text-cyan-400 uppercase mb-8 transition-colors select-none group"
        >
          <ChevronLeft size={16} className="transform transition-transform group-hover:-translate-x-1" />
          Back to list
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: Industrial Specs & Checklists (7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Main Header Tag */}
            <div className="flex items-center gap-4">
              <GlowIcon name={category.iconName} size={28} glowColor="cyan" />
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {category.name} Bot
                </h1>
                <p className="text-xs text-cyan-400 font-mono uppercase tracking-widest mt-1">
                  INDUSTRY SOLUTION MODULE
                </p>
              </div>
            </div>

            {/* Industrial Description Block */}
            <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/60 leading-relaxed text-sm">
              <p className="text-neutral-300">
                {category.detailedDescription}
              </p>
              <div className="mt-4 p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/10 flex gap-3 text-xs">
                <Sparkles size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                <p className="text-cyan-300 font-mono">
                  <strong>Practical Example Case:</strong> {category.useCaseDescription}
                </p>
              </div>
            </div>

            {/* Feature Checklist Grid */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white tracking-wide border-b border-neutral-900 pb-2 font-sans select-none">
                Core Feature Checklist
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-lg border border-neutral-900 bg-neutral-950"
                  >
                    <CheckCircle2 size={16} className="text-emerald-400 filter drop-shadow-[0_0_5px_rgba(52,211,153,0.3)] shrink-0 mt-0.5" />
                    <span className="text-xs text-neutral-300 font-medium leading-tight">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Benefits checklist */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white tracking-wide border-b border-neutral-900 pb-2 font-sans select-none">
                Key Platform Integration Benefits
              </h3>
              <ul className="space-y-3">
                {category.keyBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex gap-2 text-xs text-neutral-400 leading-relaxed">
                    <span className="text-cyan-400 font-mono font-bold shrink-0">0{idx + (1)}:</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Supported profiles platforms matching visualization */}
            <div className="pt-4">
              <h3 className="text-xs font-bold font-mono tracking-widest text-neutral-500 uppercase mb-3 select-none">
                SUPPORTED INTEGRATION PROFILES
              </h3>
              <div className="flex flex-wrap gap-2 select-none">
                {category.platforms.map((plat, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono text-neutral-300 bg-neutral-900 border border-neutral-800 px-3.5 py-1.5 rounded-lg font-medium"
                  >
                    {plat}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Formal Submission Inquiry Form (5 columns) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:p-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              {/* Top accent glow line */}
              <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

              <h2 className="text-xl font-bold text-white tracking-tight">
                Submit Request
              </h2>
              <p className="text-xs text-neutral-500 tracking-wide mt-1 leading-normal select-none">
                Fill out the configuration details and our technical group will schedule a setup review.
              </p>

              {/* Form Segment */}
              <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs font-sans">
                
                {/* Full name input */}
                <div>
                  <label htmlFor="fullName" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="E.g., Sarah Jenkins"
                    className="w-full bg-black border border-neutral-800 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                {/* Business name input */}
                <div>
                  <label htmlFor="businessName" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Business Name
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="E.g., PizzaHub Inc."
                    className="w-full bg-black border border-neutral-800 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                {/* Email input */}
                <div>
                  <label htmlFor="email" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@pizzahub.co"
                    className="w-full bg-black border border-neutral-800 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                {/* Preselected Bot Category selection dropdown options */}
                <div>
                  <label htmlFor="botCategory" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Preselected Category
                  </label>
                  <select
                    id="botCategory"
                    value={botCategory}
                    onChange={(e) => setBotCategory(e.target.value)}
                    className="w-full bg-black border border-neutral-800 rounded-lg px-3.5 py-2.5 text-white outline-none focus:border-cyan-500 transition-colors"
                  >
                    {allCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} Bot
                      </option>
                    ))}
                  </select>
                </div>

                {/* Communication channels platform select options info */}
                <div>
                  <label htmlFor="platform" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Preferred Integration Platform
                  </label>
                  <select
                    id="platform"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full bg-black border border-neutral-800 rounded-lg px-3.5 py-2.5 text-white outline-none focus:border-cyan-500 transition-colors"
                  >
                    <option value="Website Widget">Website Chat Widget</option>
                    <option value="WhatsApp">WhatsApp Business</option>
                    <option value="Facebook Messenger">FB Messenger</option>
                    <option value="Instagram">Instagram DM</option>
                    <option value="Telegram">Telegram Bot</option>
                    <option value="Discord">Discord Server</option>
                  </select>
                </div>

                {/* Plan selections */}
                <div className="select-none">
                  <span className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Select Target Budget Plan
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {["Basic", "Standard", "Premium"].map((pOption) => {
                      const isSel = plan === pOption;
                      return (
                        <button
                          key={pOption}
                          type="button"
                          onClick={() => setPlan(pOption)}
                          className={`py-2 rounded-lg text-center border font-mono transition-all font-bold ${
                            isSel
                              ? "bg-cyan-950/30 border-cyan-400 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.15)]"
                              : "bg-black border-neutral-800 text-neutral-400 hover:border-neutral-700"
                          }`}
                        >
                          {pOption}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Specific requirements instructions for details */}
                <div>
                  <label htmlFor="requirements" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Specific Requirements
                  </label>
                  <textarea
                    id="requirements"
                    rows={3}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Explain what workflows you want automated..."
                    className="w-full bg-black border border-neutral-800 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500 transition-colors resize-none"
                  />
                </div>

                {/* Submit query button */}
                <button
                  type="submit"
                  className="w-full mt-4 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-semibold tracking-wider uppercase font-mono shadow-[0_0_15px_rgba(34,211,238,0.25)] flex items-center justify-center gap-1.5 transition-all select-none"
                >
                  <span>Submit Request</span>
                  <Send size={13} className="text-black" />
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
