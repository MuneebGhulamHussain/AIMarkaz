import React, { useState, useMemo } from "react";
import {
  Sparkles,
  Zap,
  Globe,
  Star,
  Users,
  Terminal,
  Activity,
  ArrowRight,
  ShieldCheck,
  Cpu,
  MessageSquare,
  HelpCircle,
  Clock,
  Heart,
  BadgeCheck,
  Layers,
  ChevronRight,
  FileText
} from "lucide-react";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServiceCard from "./components/ServiceCard";
import BotPreviewCard from "./components/BotPreviewCard";
import Footer from "./components/Footer";
import ServiceDetail from "./components/ServiceDetail";
import BotDetail from "./components/BotDetail";
import DocsPage from "./components/DocsPage";
import RequestAgentForm from "./components/RequestAgentForm";
import ContactPage from "./components/ContactPage";
import Toast from "./components/Toast";
import AuthPage from "./components/AuthPage";
import AdminPortal from "./components/AdminPortal";

// Data & Types
import { SERVICE_CATEGORIES, BOT_PACKAGES } from "./data";
import { ServiceCategory, BotPackage } from "./types";

export default function App() {
  // Current user authentication state
  const [currentUser, setCurrentUser] = useState<{ email: string; role: "user" | "admin" } | null>(() => {
    const raw = localStorage.getItem("aimarkaz_current_user");
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Navigation: 'home' | 'services' | 'pricing' | 'docs' | 'contact' | 'service-detail' | 'bot-detail' | 'request-form' | 'login' | 'admin'
  const [currentPage, setCurrentPage] = useState<string>("home");
  
  // Filtering & Selection State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [selectedBotId, setSelectedBotId] = useState<string>("");
  
  // Custom prefilled parameters for briefing form
  const [prefilledBotName, setPrefilledBotName] = useState("");

  // Toast State
  const [toastVisible, setToastVisible] = useState(false);
  const [toastTitle, setToastTitle] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  // RAG Chat Simulator interactive state
  const [currentRagPrompt, setCurrentRagPrompt] = useState<string | null>(null);
  const [ragOutput, setRagOutput] = useState<string>(
    "Awaiting query... Select one of our sample knowledge base vectors below to see smart response outputs."
  );
  const [ragLoading, setRagLoading] = useState(false);

  // Filtered categories and packages listed on homepage dynamically based on query
  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return SERVICE_CATEGORIES;
    const query = searchQuery.toLowerCase();
    return SERVICE_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(query) ||
        cat.description.toLowerCase().includes(query) ||
        cat.features.some((f) => f.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const filteredBots = useMemo(() => {
    if (!searchQuery.trim()) return BOT_PACKAGES;
    const query = searchQuery.toLowerCase();
    return BOT_PACKAGES.filter(
      (bot) =>
        bot.name.toLowerCase().includes(query) ||
        bot.description.toLowerCase().includes(query) ||
        bot.badge.toLowerCase().includes(query) ||
        bot.features.some((f) => f.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  // Toast launcher helper
  const triggerToast = (title: string, msg: string) => {
    setToastTitle(title);
    setToastMessage(msg);
    setToastVisible(true);
  };

  // Auth Callbacks
  const handleAuthSuccess = (user: { email: string; role: "user" | "admin" }) => {
    setCurrentUser(user);
    localStorage.setItem("aimarkaz_current_user", JSON.stringify(user));
    
    triggerToast(
      user.role === "admin" ? "Admin Access Granted" : "Session Initialized",
      user.role === "admin" 
        ? "Unlocked full operational desk terminal. Navigating to requests." 
        : `Successfully locked into secure workspace context for: ${user.email}`
    );

    // Navigate to home for user, or admin workspace for admin
    if (user.role === "admin") {
      setCurrentPage("admin");
    } else {
      setCurrentPage("home");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("aimarkaz_current_user");
    triggerToast("Workspace Terminated", "Your session token was wiped successfully.");
    setCurrentPage("home");
  };

  // On-click Handlers for page navigation
  const handleServiceClick = (compId: string) => {
    setSelectedServiceId(compId);
    setCurrentPage("service-detail");
    setSelectedBotId("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBotClick = (botId: string) => {
    setSelectedBotId(botId);
    setCurrentPage("bot-detail");
    setSelectedServiceId("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRequestCustomAgent = () => {
    setPrefilledBotName("");
    setCurrentPage("request-form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRequestSpecificBot = (botName: string) => {
    setPrefilledBotName(botName);
    setCurrentPage("request-form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Submit Callback Triggers — Persists requests into Storage for immediate Admin review
  const handleServiceFormSubmit = (formData: any) => {
    const selectedCategoryName =
      SERVICE_CATEGORIES.find((c) => c.id === formData.category)?.name || formData.category || "AI";

    const savedRaw = localStorage.getItem("aimarkaz_requests");
    const activeList = savedRaw ? JSON.parse(savedRaw) : [];

    const newReq = {
      id: "req_" + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleString(),
      fullName: formData.fullName,
      email: formData.email,
      companyName: formData.businessName || "",
      category: selectedCategoryName,
      platform: formData.platform,
      type: "industry-inquiry" as const,
      description: formData.requirements || formData.notes || "Requested standard templates blueprint.",
      plan: formData.plan,
      status: "Pending" as const,
      adminNotes: ""
    };

    activeList.unshift(newReq);
    localStorage.setItem("aimarkaz_requests", JSON.stringify(activeList));

    triggerToast(
      "Industry Inquiry Received",
      `Thank you ${formData.fullName}! Your custom requirements for a ${selectedCategoryName} Bot on ${formData.platform} (${formData.plan} plan) have been successfully queued. Our specialists will contact you at ${formData.email}.`
    );
    setCurrentPage("home");
  };

  const handleCustomAgentFormSubmit = (formData: any) => {
    const savedRaw = localStorage.getItem("aimarkaz_requests");
    const activeList = savedRaw ? JSON.parse(savedRaw) : [];

    const newReq = {
      id: "req_" + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleString(),
      fullName: formData.fullName,
      email: formData.email,
      companyName: formData.companyName || "",
      category: formData.industry,
      platform: formData.platform,
      type: "custom-agent" as const,
      description: formData.description,
      requirements: formData.requirements,
      status: "Pending" as const,
      adminNotes: ""
    };

    activeList.unshift(newReq);
    localStorage.setItem("aimarkaz_requests", JSON.stringify(activeList));

    triggerToast(
      "Dossier Logged Successfully",
      `Excellent, ${formData.fullName}! Your briefing specs for the ${formData.industry} agent mapped over ${formData.platform} has been compiled. Our engineering team is reviewing the configuration.`
    );
    setCurrentPage("home");
  };

  const handleContactFormSubmit = (formData: any) => {
    triggerToast(
      "Message Dispatched",
      `Dear ${formData.name}, your email regarding "${formData.subject || "General Inquiry"}" has been delivered to support@aimarkaz.co. We will response shortly.`
    );
    setCurrentPage("home");
  };

  const handleNewsletterSubmit = (email: string) => {
    triggerToast(
      "Subscription Verified",
      `Success! ${email} was added to our distribution index. You will receive prompt release notifications.`
    );
  };

  // Search Submit fallback
  const handleSearchPresetSubmit = (queryValue: string) => {
    setSearchQuery(queryValue);
    triggerToast("Filtering Catalog", `Searching results for query: "${queryValue}"`);
  };

  // RAG Interactive simulation handler
  const handleRagPromptClick = (promptKey: string) => {
    if (ragLoading) return;
    setRagLoading(true);
    setCurrentRagPrompt(promptKey);
    setRagOutput("Querying semantic indices...");

    const outputs: Record<string, string> = {
      pdf: "PROMPT MATCH: 'Classify pdf attachment content'. [KNOWLEDGE-BASE ROOT]: 'RestaurantGenie_Policies.pdf' loaded. 'For the weekend, reservations lock at 6PM. Vegetarian alternatives are available via Section 3A.' RESULT: Smart AI responds: 'Yes, we have 4 vegetarian entrees, and reserving on Saturday takes less than 30s.'",
      database:
        "PROMPT MATCH: 'Sync property listing stock'. [KNOWLEDGE-BASE ROOT]: 'PropertyAssist_Catalog_Sheet' indexed. 'Unit 404 has 2 beds, is based in Pacific Heights, listed for $2,400/mo.' RESULT: Smart AI responds: 'Unit 404 is still vacant! We can book an inspection tomorrow morning at 10 AM.'",
      response:
        "PROMPT MATCH: 'Client communication templates'. [KNOWLEDGE-BASE ROOT]: 'Freelancer_Scope_Intake.docx' processed. System outputs professional onboarding brief summarizing: budget constraints, required design timelines, and invoice followups."
    };

    setTimeout(() => {
      setRagOutput(outputs[promptKey] || "No indices matched.");
      setRagLoading(false);
    }, 1200);
  };

  // Active views matching current state
  const activeService = SERVICE_CATEGORIES.find((c) => c.id === selectedServiceId);
  const activeBot = BOT_PACKAGES.find((b) => b.id === selectedBotId);

  return (
    <div className="bg-[#020308] text-white min-h-screen font-sans flex flex-col justify-between selection:bg-cyan-500/30 selection:text-white relative overflow-x-hidden">
      
      {/* Immersive Ambient Glow Orbs */}
      <div className="absolute top-[12%] left-[10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none select-none z-0" />
      <div className="absolute bottom-[22%] right-[15%] w-[600px] h-[600px] bg-blue-700/5 rounded-full blur-[160px] pointer-events-none select-none z-0" />
      <div className="absolute top-[55%] left-[45%] w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none select-none z-0" />

      {/* Top Header Navigation bar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={(page) => {
          setCurrentPage(page);
          // Reinstate defaults when jumping between menus
          if (page !== "service-detail") setSelectedServiceId("");
          if (page !== "bot-detail") setSelectedBotId("");
        }}
        onRequestClick={handleRequestCustomAgent}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Pages Router Switch rendering */}
      <main className="flex-grow">
        
        {/* HOMEPAGE VIEW */}
        {currentPage === "home" && (
          <div className="space-y-20 pb-20 animate-in fade-in duration-300">
            
            {/* 1. Hero billboard with search coordinates */}
            <Hero
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onExploreClick={() => {
                const element = document.getElementById("featured-bots-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                } else {
                  setCurrentPage("pricing");
                }
              }}
              onBrowseCategoriesClick={() => {
                const element = document.getElementById("services-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                } else {
                  setCurrentPage("services");
                }
              }}
              onSearchSubmitPreset={handleSearchPresetSubmit}
            />

            {/* 2. Grid Benefits: Why Choose AIMarkaz Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 max-w-2xl mx-auto mb-12 select-none">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
                  OUR CAPABILITY PARADIGM
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Why Businesses Partner with AIMarkaz
                </h2>
                <p className="text-xs text-neutral-400">
                  We specialize in production-tested logic layers that ensure high engagement, bulletproof security, and fast execution.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
                {/* Automation */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/15 text-cyan-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-cyan-400 transition-colors">
                    <Cpu size={18} className="animate-spin duration-10000" />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">AI Automation</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Offload repetitive reservations, FAQs, and product sizing queries completely. Maintain active schedules without manual intervention.
                  </p>
                </div>

                {/* Integration */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/15 text-purple-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-[#a855f7] transition-colors">
                    <Zap size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">Easy Integration</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Plugs seamlessly into Website bubbles, WhatsApp lines, FB pages, or Instagram story tags. Zero complex installations or proxy databases required.
                  </p>
                </div>

                {/* Growth */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/15 text-emerald-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-emerald-400 transition-colors">
                    <Users size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">Business Growth</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Double pipeline capture volume by answering warm buyer inquiries within 3 seconds. Pre-qualify budgets before booking physical advisor slots.
                  </p>
                </div>

                {/* Custom Solutions */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-pink-950/30 border border-pink-500/15 text-pink-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-pink-400 transition-colors">
                    <Globe size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">Custom Solutions</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Our team adjusts triggers, connects internal inventory tables, and locks conversational safety boundaries so you go live with total peace of mind.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Featured Services Section */}
            <section id="services-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 max-w-2xl mx-auto mb-12 select-none">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#a855f7]">
                  EXPLORE BLUEPRINTS
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Featured Services by Industry Focus
                </h2>
                <p className="text-xs text-neutral-400">
                  Choose the category that maps to your corporate business context.
                </p>
              </div>

              {filteredServices.length === 0 ? (
                <div className="p-12 rounded-2xl border border-dashed border-neutral-900 text-center text-xs text-neutral-500 font-mono select-none">
                  No industries matched your search parameters. Try searching for "Food", "Store", or "Real Estate".
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
                  {filteredServices.map((cat, index) => (
                    <ServiceCard
                      key={cat.id}
                      category={cat}
                      index={index}
                      onClick={() => handleServiceClick(cat.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 4. Pricing & Packages Preview (Featured Bots) */}
            <section id="featured-bots-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 max-w-2xl mx-auto mb-12 select-none">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
                  READY-TO-USE BUNDLES
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Pricing &amp; Packages Preview
                </h2>
                <p className="text-xs text-neutral-400">
                  Fully compiled, safety-tested solutions ready for integration. Click deploy to read spec details.
                </p>
              </div>

              {filteredBots.length === 0 ? (
                <div className="p-12 rounded-2xl border border-dashed border-neutral-900 text-center text-xs text-neutral-500 font-mono select-none">
                  No ready-made bots matched your criteria.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                  {filteredBots.map((bot, index) => (
                    <BotPreviewCard
                      key={bot.id}
                      bot={bot}
                      index={index}
                      onViewDetails={() => handleBotClick(bot.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 5. Interactive RAG Chatbot Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-10 shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  
                  {/* Left Column Chat description */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#a855f7]/30 bg-purple-950/20 text-[10px] font-mono tracking-widest text-[#a855f7] font-bold uppercase select-none">
                      SEMANTIC RETRIEVAL
                    </div>
                    
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      RAG Chatbot Capability
                    </h2>
                    
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                      Connect your business manuals and catalogs directly. Our agents use **Retrieval-Augmented Generation (RAG)** to parse PDF catalogs and live inventories, answering client inquiries with total accuracy without hallucination risk.
                    </p>

                    <div className="space-y-3 pt-2 font-sans select-none">
                      <div className="flex items-start gap-2.5">
                        <BadgeCheck size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-neutral-300">Smart PDF Knowledge Integration</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <BadgeCheck size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-neutral-300">Live Inventory Database Searching</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <BadgeCheck size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-neutral-300">Strict safety boundary compliance</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column Interactive Chat Simulator panel */}
                  <div className="lg:col-span-7">
                    <div className="rounded-xl border border-white/10 bg-[#020308]/60 backdrop-blur-md overflow-hidden shadow-2xl">
                      
                      {/* Top status header */}
                      <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between font-mono text-[9px] text-neutral-400 select-none">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                          <span>RAG_BRAIN_MODULE: active</span>
                        </div>
                        <span>LATENCY: 0.05ms</span>
                      </div>

                      {/* Interactive area */}
                      <div className="p-5 space-y-4">
                        
                        {/* Prompt Selector options */}
                        <div className="space-y-2 select-none">
                          <span className="text-[9px] text-neutral-500 font-mono tracking-widest uppercase block">
                            SELECT MOCK KNOWLEDGE QUERY TRIGGER:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => handleRagPromptClick("pdf")}
                              className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono transition-all ${
                                currentRagPrompt === "pdf"
                                  ? "bg-cyan-950/30 border-cyan-400 text-cyan-400"
                                  : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                              }`}
                            >
                              PDF Policy Match
                            </button>
                            <button
                              onClick={() => handleRagPromptClick("database")}
                              className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono transition-all ${
                                currentRagPrompt === "database"
                                  ? "bg-purple-950/30 border-[#a855f7] text-[#a855f7]"
                                  : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                              }`}
                            >
                              Inventory Stock Match
                            </button>
                            <button
                              onClick={() => handleRagPromptClick("response")}
                              className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono transition-all ${
                                currentRagPrompt === "response"
                                  ? "bg-emerald-950/30 border-emerald-400 text-emerald-400"
                                  : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                              }`}
                            >
                              Contract Draft Match
                            </button>
                          </div>
                        </div>

                        {/* Visual output log console display */}
                        <div className="bg-black/30 border border-white/5 rounded-lg p-4 font-mono text-[11px] leading-relaxed relative min-h-[120px] select-all">
                          <span className="text-[9px] text-slate-400 block mb-2 border-b border-white/5 pb-1">
                            VECTOR_PIPELINE_OUTPUT
                          </span>
                          {ragLoading ? (
                            <div className="text-cyan-400 flex items-center gap-2">
                              <span className="animate-spin h-3.5 w-3.5 border-t-2 border-cyan-400 rounded-full" />
                              <span>Searching multi-dimensional embedding space...</span>
                            </div>
                          ) : (
                            <p className="text-neutral-300 whitespace-pre-wrap">
                              {ragOutput}
                            </p>
                          )}
                        </div>

                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* 6. General call to action section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl bg-gradient-to-r from-cyan-950/20 via-neutral-950 to-indigo-950/20 border border-neutral-800 p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-1 bg-gradient-to-l from-cyan-400 to-transparent" />
                
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Take Your Onboarding Operations Auto-pilot
                </h2>
                
                <p className="text-xs text-neutral-400 max-w-lg mx-auto leading-relaxed font-sans">
                  Connect Turn-key templates instantly or build a secured agent tailored for your social tags.
                </p>

                <div className="flex justify-center items-center gap-4 pt-2">
                  <button
                    onClick={() => setCurrentPage("services")}
                    className="px-6 py-3 rounded-full hover:bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono font-bold tracking-widest uppercase transition-all"
                  >
                    View Industries
                  </button>
                  <button
                    onClick={handleRequestCustomAgent}
                    className="px-6 py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-mono font-bold tracking-widest uppercase transition-all shadow-md"
                  >
                    Request an AI Agent
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* SERVICES CATEGORIES LIST PAGE */}
        {currentPage === "services" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-200">
            <div className="text-center max-w-2xl mx-auto space-y-2 mb-12 select-none">
              <span className="text-[10px] text-cyan-400 font-mono tracking-widest font-bold bg-cyan-950/20 border border-cyan-400/20 px-3.5 py-1.5 rounded-full uppercase">
                Taxonomy Frameworks
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
                Industry Capabilities Catalog
              </h1>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Connect turnkey models tailored to offload specific peak hour call volumes and increase bookings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
              {SERVICE_CATEGORIES.map((cat, index) => (
                <ServiceCard
                  key={cat.id}
                  category={cat}
                  index={index}
                  onClick={() => handleServiceClick(cat.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* PRICING & BOT PACKAGES VIEW */}
        {currentPage === "pricing" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-200">
            <div className="text-center max-w-2xl mx-auto space-y-2 mb-12 select-none">
              <span className="text-[10px] text-purple-400 font-mono tracking-widest font-bold bg-purple-950/20 border border-purple-500/20 px-3.5 py-1.5 rounded-full uppercase">
                Price Blueprints
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
                Pre-Designed Bot Assemblies
              </h1>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Turnkey configurations mapped on premium micro-models. Deploys seamlessly in under 48 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
              {BOT_PACKAGES.map((bot, index) => (
                <BotPreviewCard
                  key={bot.id}
                  bot={bot}
                  index={index}
                  onViewDetails={() => handleBotClick(bot.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* DYNAMIC SERVICE DETAIL PAGE */}
        {currentPage === "service-detail" && activeService && (
          <ServiceDetail
            category={activeService}
            allCategories={SERVICE_CATEGORIES}
            onBack={() => {
              setCurrentPage("services");
              setSelectedServiceId("");
            }}
            onSubmitRequest={handleServiceFormSubmit}
          />
        )}

        {/* DYNAMIC BOT DETAIL PAGE */}
        {currentPage === "bot-detail" && activeBot && (
          <BotDetail
            bot={activeBot}
            onBack={() => {
              setCurrentPage("pricing");
              setSelectedBotId("");
            }}
            onRequestThisBot={handleRequestSpecificBot}
          />
        )}

        {/* TECHNICAL DOCUMENTATION PAGE */}
        {currentPage === "docs" && (
          <DocsPage
            onContactClick={() => {
              setCurrentPage("contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onRequestClick={handleRequestCustomAgent}
          />
        )}

        {/* SUBMIT CUSTOM AGENT FORM */}
        {currentPage === "request-form" && (
          <RequestAgentForm
            initialBotName={prefilledBotName}
            onSubmit={handleCustomAgentFormSubmit}
          />
        )}

        {/* CONTACT GENERAL INQUIRIES PAGE */}
        {currentPage === "contact" && (
          <ContactPage onSubmitInquiry={handleContactFormSubmit} />
        )}

        {/* LOGIN / ENROLLMENT AUTH PAGE */}
        {currentPage === "login" && (
          <AuthPage onAuthSuccess={handleAuthSuccess} />
        )}

        {/* SECURE ADMIN DESK CONTROLS */}
        {currentPage === "admin" && (
          <AdminPortal />
        )}

      </main>

      {/* Global consistent navigation footer */}
      <Footer
        setCurrentPage={(page) => {
          setCurrentPage(page);
          // Reinstate defaults
          if (page !== "service-detail") setSelectedServiceId("");
          if (page !== "bot-detail") setSelectedBotId("");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onSubscribe={handleNewsletterSubmit}
      />

      {/* On Screen Floating Success Confirmation Notification Toast */}
      <Toast
        visible={toastVisible}
        title={toastTitle}
        message={toastMessage}
        onClose={() => setToastVisible(false)}
      />

    </div>
  );
}
