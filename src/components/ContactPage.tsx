import React, { useState } from "react";
import { Mail, Phone, MessageSquare, MapPin, Send, HelpCircle, ShieldAlert } from "lucide-react";

interface ContactPageProps {
  onSubmitInquiry: (formData: any) => void;
}

export default function ContactPage({ onSubmitInquiry }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      onSubmitInquiry({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim()
      });
      // Clear fields
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }
  };

  const supportDetails = [
    { icon: Mail, label: "Official Email Address", val: "support@aimarkaz.co", desc: "Response window: under 4 hours." },
    { icon: Phone, label: "Direct Voice Line", val: "+1 (202) 555-0199", desc: "Mon-Fri / 9AM to 6PM EST." },
    { icon: MessageSquare, label: "Secure WhatsApp Desk", val: "+1 (202) 555-0199", desc: "Instant conversational diagnostic." },
    { icon: MapPin, label: "Corporate Office Address", val: "750 Silicon Avenue, Suite 400", desc: "San Francisco, CA 94103." }
  ];

  return (
    <div className="min-h-screen bg-transparent pt-10 pb-20 grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Header Tag */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2 select-none">
          <span className="text-[10px] text-purple-400 font-mono tracking-widest font-bold bg-purple-950/20 border border-purple-500/20 px-3.5 py-1.5 rounded-full uppercase">
            DIRECT COMMUNICATION
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Contact Onboarding Team
          </h1>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Have questions regarding bulk pricing, enterprise APIs, or conversational setups? Drop us a line below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quick Contacts details columns Left (5 cols) */}
          <div className="lg:col-span-5 space-y-6 select-none">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 space-y-6 shadow-sm">
              <h3 className="text-sm font-bold text-white tracking-wide border-b border-white/5 pb-2 uppercase font-mono text-[11px] text-cyan-400 font-bold">
                Support Channels
              </h3>

              <div className="space-y-5">
                {supportDetails.map((det, idx) => {
                  const SIcon = det.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start group">
                      <div className="p-2.5 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-neutral-400 group-hover:text-cyan-400 group-hover:border-cyan-400/50 transition-all shadow-sm shrink-0">
                        <SIcon size={16} />
                      </div>
                      
                      <div className="flex flex-col">
                        <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider leading-none">
                          {det.label}
                        </span>
                        <span className="text-xs font-semibold text-white tracking-tight mt-1 group-hover:text-cyan-400 transition-colors leading-normal font-mono">
                          {det.val}
                        </span>
                        <p className="text-[10px] text-neutral-400 leading-tight mt-0.5">
                          {det.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Minor Help FAQ notice block */}
            <div className="p-5 rounded-2xl border border-dashed border-white/10 bg-white/5 backdrop-blur-sm flex gap-3 text-xs leading-relaxed text-neutral-400">
              <HelpCircle className="text-purple-400 shrink-0 mt-0.5" size={16} />
              <div>
                <h4 className="text-xs font-bold text-neutral-300 font-sans leading-none mb-1">
                  Read our Onboarding Guides?
                </h4>
                <p className="text-[11px] text-neutral-500">
                  Most regular compliance guidelines, supported social account details, and diagnostic timelines are addressed inside our **Technical Docs Page**.
                </p>
              </div>
            </div>
          </div>

          {/* Contact form Column Right (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 shadow-2xl relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-purple-500/40" />
              
              <h2 className="text-lg font-bold text-white tracking-tight">
                Send a Message
              </h2>
              <p className="text-xs text-neutral-500 font-sans mt-0.5 select-none">
                We generally process all inbox queries within a few standard business hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs font-sans">
                
                {/* Visual Row name & email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sarah Smith"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-purple-500/50 backdrop-blur-sm transition-colors"
                    />
                  </div>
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
                      placeholder="sarah.smith@agency.io"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-purple-500/50 backdrop-blur-sm transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Subject Heading
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="E.g., Bulk Integration Options"
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-purple-500/50 backdrop-blur-sm transition-colors"
                  />
                </div>

                {/* Message body */}
                <div>
                  <label htmlFor="message" className="block text-neutral-400 font-medium mb-1.5 font-mono">
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Detail your questions or operational bottlenecks here..."
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3.5 py-2.5 text-white placeholder-neutral-600 outline-none focus:border-purple-500/50 backdrop-blur-sm transition-colors resize-none"
                  />
                </div>

                {/* Send button */}
                <button
                  type="submit"
                  className="w-full mt-4 py-3.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-semibold uppercase tracking-wider font-mono shadow-[0_0_20px_rgba(168,85,247,0.2)] flex items-center justify-center gap-1.5 transition-all select-none cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send size={13} className="text-white" />
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
