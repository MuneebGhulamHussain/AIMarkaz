import React, { useState } from "react";
import { Send, ShieldCheck, Sparkles, Database, Code, Zap } from "lucide-react";

interface RequestAgentFormProps {
  initialBotName?: string;
  onSubmit: (formData: any) => void;
}

export default function RequestAgentForm({ initialBotName = "", onSubmit }: RequestAgentFormProps) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [industry, setIndustry] = useState("Hospitality & Food");
  const [platform, setPlatform] = useState("Website Widget");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState(
    initialBotName ? `Requesting setup details for the pre-designed: ${initialBotName}` : ""
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim() && email.trim()) {
      onSubmit({
        fullName: fullName.trim(),
        companyName: companyName.trim(),
        email: email.trim(),
        industry,
        platform,
        description: description.trim(),
        requirements: requirements.trim()
      });
      // Reset
      setFullName("");
      setCompanyName("");
      setEmail("");
      setDescription("");
      setRequirements("");
    }
  };

  const bullets = [
    { icon: Zap, title: "Optimized Prompt Routing", desc: "Custom dialogue models pre-tested for prompt injection safety." },
    { icon: Database, title: "Advanced Knowledge Vector Maps", desc: "Integrate complex enterprise PDFs and Sheets via semantic embeddings." },
    { icon: Code, title: "Frictionless Webhook Delivery", desc: "Sync data securely from conversational chats straight into target REST APIs." }
  ];

  return (
    <div className="min-h-screen bg-transparent pt-10 pb-20 grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2 select-none">
          <span className="text-[10px] text-cyan-400 font-mono tracking-widest font-bold bg-cyan-950/20 border border-cyan-400/20 px-3.5 py-1.5 rounded-full uppercase">
            TAILORED ENGINEERING
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Request Custom AI Agent
          </h1>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Configure specialized pipelines. Fill out our briefing dossier and we will formulate a deployment strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left specification bullets column (5 cols) */}
          <div className="lg:col-span-5 space-y-8 select-none">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl space-y-4">
              <h3 className="text-md font-bold text-white tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
                <Sparkles className="text-cyan-400" size={16} />
                Custom Deployment Perks
              </h3>
              
              <div className="space-y-6 pt-2">
                {bullets.map((b, idx) => {
                  const BIcon = b.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-sm">
                        <BIcon size={16} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-neutral-200 tracking-wide">
                          {b.title}
                        </h4>
                        <p className="text-[11px] text-neutral-400 mt-1 leading-normal">
                          {b.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick security notice widget */}
            <div className="p-6 rounded-2xl border border-dashed border-white/10 bg-white/5 backdrop-blur-sm flex gap-4 items-start">
              <ShieldCheck className="text-emerald-400 shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="text-xs font-bold text-neutral-300 font-sans">
                  Private Pipeline Guard
                </h4>
                <p className="text-[11px] text-neutral-500 mt-1 leading-relaxed">
                  Your submitted specs, brand documents, and onboarding chats are encrypted and never utilized for general foundational model training.
                </p>
              </div>
            </div>
          </div>

          {/* Right actual Request Form column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 shadow-2xl relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
              
              <h2 className="text-lg font-bold text-white tracking-tight">
                Briefing Form
              </h2>
              <p className="text-xs text-neutral-500 font-sans mt-0.5 select-none">
                Please provide accurate contact coordinates for deployment scoping.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs font-sans">
                
                {/* Visual Row name & company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      placeholder="Jane Doe"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="companyName" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                      Company / Organization
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="E.g., Nexus Retail"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-colors"
                    />
                  </div>
                </div>

                {/* Email address */}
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
                    placeholder="jane@nexusretail.com"
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-colors"
                  />
                </div>

                {/* Select boxes row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="industry" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                      Industry Focus
                    </label>
                    <select
                      id="industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full bg-[#020308]/90 border border-white/10 rounded-lg px-3.5 py-2.5 text-white outline-none focus:border-cyan-500/50 transition-colors"
                    >
                      <option value="Restaurants & Food" className="bg-[#020308]">Restaurants &amp; Food</option>
                      <option value="E-commerce" className="bg-[#020308]">E-commerce Marketplace</option>
                      <option value="Real Estate" className="bg-[#020308]">Real Estate Realty</option>
                      <option value="Healthcare" className="bg-[#020308]">Healthcare Clinics</option>
                      <option value="Education" className="bg-[#020308]">Education &amp; Academics</option>
                      <option value="Freelancing & Services" className="bg-[#020308]">Freelancing &amp; Professional Services</option>
                      <option value="Custom General" className="bg-[#020308]">Other / General Automation</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="platform" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                      Preferred Integration Platform
                    </label>
                    <select
                      id="platform"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="w-full bg-[#020308]/90 border border-white/10 rounded-lg px-3.5 py-2.5 text-white outline-none focus:border-cyan-500/50 transition-colors"
                    >
                      <option value="Website Widget" className="bg-[#020308]">Website Chat Widget</option>
                      <option value="WhatsApp" className="bg-[#020308]">WhatsApp Business</option>
                      <option value="Facebook Messenger" className="bg-[#020308]">FB Messenger</option>
                      <option value="Instagram" className="bg-[#020308]">Instagram DM</option>
                      <option value="Telegram" className="bg-[#020308]">Telegram Channel</option>
                      <option value="Discord" className="bg-[#020308]">Discord Agent</option>
                    </select>
                  </div>
                </div>

                {/* Business description */}
                <div>
                  <label htmlFor="description" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Describe Your Business
                  </label>
                  <textarea
                    id="description"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="E.g., We sell customizable athletic gear online and handle roughly 1,500 monthly chats..."
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-colors resize-none"
                  />
                </div>

                {/* Specific features/requirements */}
                <div>
                  <label htmlFor="requirements" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Detailed Bot Requirements
                  </label>
                  <textarea
                    id="requirements"
                    rows={3}
                    required
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="List requested specifications, dialog branches, database queries..."
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-colors resize-none"
                  />
                </div>

                {/* Submit briefing */}
                <button
                  type="submit"
                  className="w-full mt-4 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-semibold uppercase tracking-wider font-mono shadow-[0_0_20px_rgba(34,211,238,0.25)] flex items-center justify-center gap-2 transition-all select-none"
                >
                  Submit Custom briefing <Send size={14} />
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
