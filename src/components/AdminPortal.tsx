import React, { useState, useEffect } from "react";
import { 
  Briefcase, 
  Clock, 
  Layers, 
  CornerDownRight, 
  Database, 
  Trash2, 
  CheckCircle2, 
  FileText, 
  Search, 
  Filter, 
  MessageSquare, 
  BadgeCheck, 
  Mail, 
  X,
  Settings2,
  ListFilter
} from "lucide-react";

interface ServiceRequest {
  id: string;
  timestamp: string;
  fullName: string;
  email: string;
  companyName?: string;
  category: string;
  platform: string;
  type: "custom-agent" | "industry-inquiry";
  description: string;
  plan?: string;
  notes?: string;
  requirements?: string;
  status: "Pending" | "Reviewed" | "Approved" | "Contacted" | "Archived";
  adminNotes?: string;
}

export default function AdminPortal() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [editableAdminNotes, setEditableAdminNotes] = useState("");

  // Load and pre-populate request store with simulated baseline requests if empty
  const loadRequests = () => {
    const raw = localStorage.getItem("aimarkaz_requests");
    if (raw) {
      try {
        setRequests(JSON.parse(raw));
      } catch (e) {
        setRequests([]);
      }
    } else {
      // Baseline mock requests for an initial display
      const initialMocks: ServiceRequest[] = [
        {
          id: "req_001",
          timestamp: new Date(Date.now() - 36 * 3600 * 1000).toLocaleString(),
          fullName: "Emily Thorne",
          email: "emily@paradiserealty.com",
          companyName: "Paradise Realty Corp",
          category: "Real Estate",
          platform: "Website Widget",
          type: "custom-agent",
          description: "Seeking a conversational agent designed to qualify luxury home buyers and schedule weekend viewing slots directly. System needs synchronization into our shared real estate listing spreadsheets.",
          requirements: "Must support Google Calendar invites directly and prompt for budget categories.",
          status: "Pending",
          adminNotes: ""
        },
        {
          id: "req_002",
          timestamp: new Date(Date.now() - 12 * 3600 * 1000).toLocaleString(),
          fullName: "Michael Vance",
          email: "m.vance@retrogear.org",
          companyName: "RetroGear Apparel Ltd",
          category: "E-commerce",
          platform: "WhatsApp",
          type: "industry-inquiry",
          description: "Required support chatbot to answer basic FAQs about refunds, shipments, and inventory. Standard client packages.",
          plan: "standard",
          status: "Approved",
          adminNotes: "Pre-sales setup initialized. Handing over vector documents of client policies."
        },
        {
          id: "req_003",
          timestamp: new Date(Date.now() - 1 * 3600 * 1000).toLocaleString(),
          fullName: "Dr. Arthur Vance",
          email: "contact@clinicalvision.co",
          companyName: "Clinical Vision Partners",
          category: "Healthcare",
          platform: "Instagram",
          type: "custom-agent",
          description: "HIPAA compliant booking bot mapped for routine eye screenings and consultation routing.",
          requirements: "Integrates with patient database check. Instant referral updates.",
          status: "Contacted",
          adminNotes: "Contacted via email. Arthur was super responsive. Arranged zoom sync."
        }
      ];
      localStorage.setItem("aimarkaz_requests", JSON.stringify(initialMocks));
      setRequests(initialMocks);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  // Update localStorage helper
  const saveRequestsToStore = (updated: ServiceRequest[]) => {
    localStorage.setItem("aimarkaz_requests", JSON.stringify(updated));
    setRequests(updated);
  };

  // Status transition handler
  const handleUpdateStatus = (id: string, newStatus: ServiceRequest["status"]) => {
    const updated = requests.map((r) => {
      if (r.id === id) {
        const adminNotesToUse = r.id === selectedRequest?.id ? editableAdminNotes : r.adminNotes;
        const updatedReq = { ...r, status: newStatus, adminNotes: adminNotesToUse };
        if (selectedRequest?.id === id) {
          setSelectedRequest(updatedReq);
        }
        return updatedReq;
      }
      return r;
    });
    saveRequestsToStore(updated);
  };

  // Note save trigger
  const handleSaveNotes = (id: string) => {
    const updated = requests.map((r) => {
      if (r.id === id) {
        const updatedReq = { ...r, adminNotes: editableAdminNotes };
        setSelectedRequest(updatedReq);
        return updatedReq;
      }
      return r;
    });
    saveRequestsToStore(updated);
  };

  // Delete Request trigger
  const handleDeleteRequest = (id: string) => {
    const updated = requests.filter((r) => r.id !== id);
    saveRequestsToStore(updated);
    if (selectedRequest?.id === id) {
      setSelectedRequest(null);
    }
  };

  // Reset demo databases
  const handleResetData = () => {
    localStorage.removeItem("aimarkaz_requests");
    loadRequests();
    setSelectedRequest(null);
  };

  // Calculated Stats
  const totalInbound = requests.length;
  const pendingCount = requests.filter((r) => r.status === "Pending").length;
  const processedCount = requests.filter((r) => r.status === "Approved" || r.status === "Contacted").length;
  const successRatio = totalInbound ? Math.round((processedCount / totalInbound) * 100) : 100;

  // Filter & search implementation
  const filteredRequests = requests.filter((r) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = 
      r.fullName.toLowerCase().includes(query) ||
      r.email.toLowerCase().includes(query) ||
      (r.companyName || "").toLowerCase().includes(query) ||
      r.category.toLowerCase().includes(query) ||
      r.platform.toLowerCase().includes(query) ||
      r.description.toLowerCase().includes(query);

    const matchesStatus = statusFilter === "All" || r.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300">
      
      {/* Portal Top Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-rose-500/35 bg-rose-500/10 text-[10px] font-mono tracking-widest text-shadow-sm text-rose-400 font-bold uppercase select-none mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
            Agent Dispatch &amp; Broker Desk
          </div>
          <h1 className="text-3xl font-bold font-sans text-white tracking-tight">
            Admin Request Portal
          </h1>
          <p className="text-xs text-neutral-400 mt-1 max-w-xl">
            Audit custom system credentials, qualify client workloads, assign vector databases, and trigger operational agreements.
          </p>
        </div>

        {/* Restore baseline stats buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleResetData}
            className="px-4 py-2 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 rounded-xl text-neutral-400 hover:text-white text-xs font-mono select-none transition-all cursor-pointer"
          >
            Reset Mock Requests Database
          </button>
        </div>
      </div>

      {/* Statistics Cards Strip Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 select-none">
        
        <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Total Queries</span>
            <span className="text-2xl font-bold text-white mt-1 block">{totalInbound}</span>
          </div>
          <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Database size={18} />
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Pending Review</span>
            <span className="text-2xl font-bold text-rose-400 mt-1 block">{pendingCount}</span>
          </div>
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
            <Clock size={18} />
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Completed Tasks</span>
            <span className="text-2xl font-bold text-emerald-400 mt-1 block">{processedCount}</span>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <CheckCircle2 size={18} />
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Onboarding Ratio</span>
            <span className="text-2xl font-bold text-purple-400 mt-1 block">{successRatio}%</span>
          </div>
          <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
            <BadgeCheck size={18} />
          </div>
        </div>

      </div>

      {/* Main filter, search and list core layouts (split or normal grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left main directory section (7 columns or full) */}
        <div className={`space-y-4 ${selectedRequest ? "lg:col-span-7" : "lg:col-span-12"}`}>
          
          {/* Internal search toolbar */}
          <div className="p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder="Query name, industry, description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:border-cyan-500/50 transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")} 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-500 hover:text-white"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Status filtering filters */}
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto justify-end">
              <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 mr-1.5 flex items-center gap-1">
                <ListFilter size={11} />
                Filter:
              </span>
              {["All", "Pending", "Approved", "Contacted", "Archived"].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all uppercase tracking-wide select-none cursor-pointer border ${
                    statusFilter === st
                      ? "text-cyan-400 bg-cyan-950/30 border-cyan-500/30 font-bold"
                      : "text-neutral-500 border-transparent hover:text-slate-300"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* List items representation */}
          <div className="space-y-3">
            {filteredRequests.length === 0 ? (
              <div className="text-center py-16 rounded-2xl border border-dashed border-white/10 bg-white/5 p-6">
                <Settings2 size={32} className="mx-auto text-neutral-600 mb-3 animate-pulse" />
                <p className="font-mono text-xs text-neutral-400">No client service requests matched your filtering conditions.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setStatusFilter("All");
                  }}
                  className="text-xs text-cyan-400 hover:underline font-mono mt-2"
                >
                  Reset Filtering Parameters
                </button>
              </div>
            ) : (
              filteredRequests.map((req) => {
                const isSelected = selectedRequest?.id === req.id;
                
                // Colors representing various statuses
                const badgeStyleMap = {
                  Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
                  Approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                  Contacted: "bg-sky-500/10 text-sky-400 border-sky-500/20",
                  Archived: "bg-neutral-500/15 text-neutral-400 border-white/5"
                };
                const badgeStyle = badgeStyleMap[req.status] || "bg-neutral-500/10 text-neutral-400 border-transparent";

                return (
                  <div
                    key={req.id}
                    onClick={() => {
                      setSelectedRequest(req);
                      setEditableAdminNotes(req.adminNotes || "");
                    }}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer text-left relative overflow-hidden group ${
                      isSelected 
                        ? "bg-white/10 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.1)]"
                        : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/7 animate-in fade-in"
                    }`}
                  >
                    {/* Hover internal line highlight */}
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        {/* Status bar & Date */}
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono mb-2">
                          <span className={`px-2 py-0.5 rounded border ${badgeStyle} text-[9px] uppercase font-bold tracking-wider`}>
                            {req.status}
                          </span>
                          <span className="text-neutral-500">•</span>
                          <span className="text-neutral-400">{req.timestamp}</span>
                          <span className="text-neutral-500">•</span>
                          <span className="text-cyan-400 bg-cyan-950/20 px-1.5 py-0.5 rounded text-[8px] uppercase font-medium">
                            {req.type === "custom-agent" ? "Custom Dossier" : "Industry Blueprint Inquiry"}
                          </span>
                        </div>

                        {/* Broker Client details */}
                        <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                          {req.fullName}
                          {req.companyName && (
                            <span className="text-xs text-neutral-400 font-normal">
                              ({req.companyName})
                            </span>
                          )}
                        </h3>

                        {/* Mapping Platforms */}
                        <div className="text-[11px] font-mono text-neutral-400 mt-1 flex items-center gap-1.5">
                          <span className="text-neutral-500">Industry:</span> 
                          <span className="text-white font-semibold">{req.category}</span>
                          <span className="text-neutral-600">|</span>
                          <span className="text-neutral-500">Platform:</span> 
                          <span className="text-cyan-400 font-semibold">{req.platform}</span>
                          {req.plan && (
                            <>
                              <span className="text-neutral-600">|</span>
                              <span className="text-neutral-500">Plan:</span> 
                              <span className="text-purple-400 font-semibold capitalize">{req.plan}</span>
                            </>
                          )}
                        </div>

                        {/* Snippet message description */}
                        <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed line-clamp-2">
                          {req.description}
                        </p>
                      </div>

                      {/* Right Action trash deletes */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if(confirm("Confirm removal of this user request configuration?")) {
                            handleDeleteRequest(req.id);
                          }
                        }}
                        className="p-1.5 rounded-lg border border-white/5 bg-black/40 text-neutral-500 hover:text-rose-400 hover:border-rose-500/30 transition-all cursor-pointer self-start grow-0 shrink-0"
                        title="Delete request entry log"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                    {/* Small administrative review note alert */}
                    {req.adminNotes && (
                      <div className="mt-3 pt-2.5 border-t border-white/5 text-[11px] font-mono text-neutral-400 flex items-start gap-2 select-text bg-black/25 p-2 rounded-lg leading-relaxed">
                        <CornerDownRight size={11} className="text-cyan-400 shrink-0 mt-1" />
                        <div>
                          <span className="text-slate-400 uppercase text-[9px] font-bold block mb-0.5">Admin Dispatch Output log:</span>
                          <span className="text-neutral-300 italic">"{req.adminNotes}"</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Active request detailed inspect column (5 columns, loaded conditionally) */}
        {selectedRequest && (
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl relative space-y-6 lg:sticky lg:top-24 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
            
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block select-none">
                  ACTIVE DOSSIER INSPECTOR
                </span>
                <span className="text-xs font-mono text-cyan-400 tracking-wider font-bold mt-1 block">
                  REF_ID: #{selectedRequest.id}
                </span>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1.5 rounded-lg border border-white/10 text-neutral-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                title="Close inspector sidebar"
              >
                <X size={14} />
              </button>
            </div>

            {/* Core parameters summaries */}
            <div className="space-y-4">
              
              {/* Contact card */}
              <div className="p-4 bg-black/30 border border-white/5 rounded-xl space-y-2">
                <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">CLIENT PROFILE</span>
                <h4 className="text-lg font-bold text-white tracking-tight">{selectedRequest.fullName}</h4>
                {selectedRequest.companyName && (
                  <p className="text-xs text-neutral-400 leading-none">
                    Corporate: <span className="text-white">{selectedRequest.companyName}</span>
                  </p>
                )}
                <div className="flex items-center gap-1 text-xs text-cyan-400 font-mono pt-1">
                  <Mail size={12} className="shrink-0" />
                  <a href={`mailto:${selectedRequest.email}`} className="hover:underline select-all">
                    {selectedRequest.email}
                  </a>
                </div>
              </div>

              {/* Bot configuration parameters */}
              <div className="space-y-2.5">
                <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">SPECIFICATION ARTIFACTS</span>
                
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2.5 rounded-lg border border-white/5 bg-[#020308]/60">
                    <span className="text-[9px] text-neutral-400 block mb-0.5 select-none">Target Segment</span>
                    <span className="text-white font-bold">{selectedRequest.category}</span>
                  </div>
                  <div className="p-2.5 rounded-lg border border-white/5 bg-[#020308]/60">
                    <span className="text-[9px] text-neutral-400 block mb-0.5 select-none font-bold">Integration Outlet</span>
                    <span className="text-cyan-400 font-bold">{selectedRequest.platform}</span>
                  </div>
                </div>

                <div className="p-3 bg-black/10 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono text-neutral-400 block select-none">Workload Scope Brief</span>
                  <p className="text-xs text-neutral-300 leading-relaxed select-text font-serif">
                    "{selectedRequest.description}"
                  </p>
                </div>

                {selectedRequest.requirements && (
                  <div className="p-3 bg-black/10 border border-white/5 rounded-xl space-y-1">
                    <span className="text-[9px] font-mono text-neutral-400 block select-none">Additional Code requirements</span>
                    <p className="text-xs text-neutral-300 leading-relaxed select-text">
                      {selectedRequest.requirements}
                    </p>
                  </div>
                )}
              </div>

              {/* Administrative actions review */}
              <div className="space-y-3 pt-3 border-t border-white/5">
                <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">DISPATCH STATUS MUTATION</span>
                
                <div className="flex flex-wrap gap-1.5 select-none">
                  {(["Pending", "Approved", "Contacted", "Archived"] as ServiceRequest["status"][]).map((status) => (
                    <button
                      key={status}
                      onClick={() => handleUpdateStatus(selectedRequest.id, status)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all uppercase tracking-wide cursor-pointer text-[10px] border ${
                        selectedRequest.status === status
                          ? "text-rose-400 bg-rose-950/20 border-rose-500/40 font-bold"
                          : "text-neutral-400 border-white/5 hover:border-white/15 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                {/* Text logs notes review form submit */}
                <div className="space-y-2">
                  <label htmlFor="admin-notes" className="text-[9px] font-mono text-neutral-400 uppercase block select-none">
                    Review notes log
                  </label>
                  <textarea
                    id="admin-notes"
                    rows={3}
                    value={editableAdminNotes}
                    onChange={(e) => setEditableAdminNotes(e.target.value)}
                    placeholder="Enter dispatch assignment results, vector schemas mapped, or communications notes..."
                    className="w-full bg-black/30 border border-white/15 rounded-xl p-3 text-xs text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 transition-colors resize-none font-mono"
                  />
                  <button
                    onClick={() => handleSaveNotes(selectedRequest.id)}
                    className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-[10px] font-mono tracking-wider uppercase font-bold transition-all shadow-md active:scale-98 cursor-pointer"
                  >
                    Save log notes
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
