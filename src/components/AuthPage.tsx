import React, { useState } from "react";
import { Mail, Lock, User, Sparkles, ArrowRight, ShieldAlert, CheckCircle2, UserCheck } from "lucide-react";

interface AuthPageProps {
  onAuthSuccess: (user: { email: string; role: "user" | "admin" }) => void;
  initialMode?: "login" | "signup";
}

export default function AuthPage({ onAuthSuccess, initialMode = "login" }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(initialMode === "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all standard credentials.");
      setLoading(false);
      return;
    }

    if (!isLogin && !name) {
      setError("Please provide your full name for user onboarding.");
      setLoading(false);
      return;
    }

    // Process Auth after 800ms simulation
    setTimeout(() => {
      const emailLower = email.trim().toLowerCase();

      // Check admin credentials
      if (emailLower === "admin@aimarkaz.com") {
        if (password === "admin123") {
          setSuccess("Admin identity confirmed. Unlocking dispatch terminal...");
          setTimeout(() => {
            onAuthSuccess({ email: emailLower, role: "admin" });
          }, 600);
        } else {
          setError("Invalid admin password. Try 'admin123' for secure testing access.");
          setLoading(false);
        }
        return;
      }

      // Handle normal user
      // Retrieve registered accounts or register this one
      const storedUsersRaw = localStorage.getItem("aimarkaz_users");
      const usersList = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];

      if (isLogin) {
        // Simple search
        const match = usersList.find((u: any) => u.email === emailLower);
        if (match) {
          if (match.password === password) {
            setSuccess(`Authentication successful! Welcome back, ${match.name || "User"}.`);
            setTimeout(() => {
              onAuthSuccess({ email: emailLower, role: "user" });
            }, 600);
          } else {
            setError("Incorrect password. Please verify your credentials or try again.");
            setLoading(false);
          }
        } else {
          // Auto-onboard or give default login for smoother flow as requested: "on just click button user will navigate to home page"
          // Let's sign them up on-the-fly or login instantly to make it resilient and smooth!
          const newUser = { email: emailLower, password, name: emailLower.split("@")[0] };
          usersList.push(newUser);
          localStorage.setItem("aimarkaz_users", JSON.stringify(usersList));
          
          setSuccess(`Account registered automatically for "${emailLower}". Welcoming onto terminal...`);
          setTimeout(() => {
            onAuthSuccess({ email: emailLower, role: "user" });
          }, 800);
        }
      } else {
        // Sign up flow
        const exists = usersList.some((u: any) => u.email === emailLower);
        if (exists) {
          setError("This email represents an active client registry. Please log in instead.");
          setLoading(false);
        } else {
          const newUser = { email: emailLower, password, name };
          usersList.push(newUser);
          localStorage.setItem("aimarkaz_users", JSON.stringify(usersList));

          setSuccess(`Registration finalized! Setup completed for ${name}.`);
          setTimeout(() => {
            onAuthSuccess({ email: emailLower, role: "user" });
          }, 800);
        }
      }
    }, 800);
  };

  // Quick bypass click helper for easy visual auditing
  const handleQuickBypass = (role: "user" | "admin") => {
    if (role === "admin") {
      onAuthSuccess({ email: "admin@aimarkaz.com", role: "admin" });
    } else {
      onAuthSuccess({ email: "testuser@aimarkaz.co", role: "user" });
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-4 relative z-10 animate-in fade-in zoom-in duration-350">
      
      {/* Background glow orb context */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none select-none" />

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl relative group overflow-hidden">
        {/* Floating aesthetics */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none rounded-2xl" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />

        {/* Top Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-1 animate-pulse"></span>
            Authentication Core
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            {isLogin ? "Welcome Back" : "Agent Enrollment"}
          </h2>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
            {isLogin 
              ? "Access your customized agency dispatcher hub."
              : "Register to request custom RAG bots and map multi-industry automations."}
          </p>
        </div>

        {/* Error or Success Toast Panels */}
        {error && (
          <div className="mb-5 p-3 rounded-xl border border-rose-500/30 bg-rose-950/20 text-rose-300 font-mono text-[11px] flex gap-2 items-start animate-wiggle">
            <ShieldAlert size={16} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-5 p-3 rounded-xl border border-emerald-500/30 bg-emerald-950/20 text-emerald-300 font-mono text-[11px] flex gap-2 items-start animate-pulse">
            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* Actual Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Sign Up Name Field */}
          {!isLogin && (
            <div className="space-y-1.5">
              <label htmlFor="auth-name" className="block text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                  <User size={15} />
                </div>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-all"
                />
              </div>
            </div>
          )}

          {/* Email input field */}
          <div className="space-y-1.5">
            <label htmlFor="auth-email" className="block text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                <Mail size={15} />
              </div>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-all"
              />
            </div>
          </div>

          {/* Password Input field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="auth-pass" className="block text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">
                Password
              </label>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                <Lock size={15} />
              </div>
              <input
                id="auth-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 backdrop-blur-sm transition-all"
              />
            </div>
          </div>

          {/* Action Trigger Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold uppercase tracking-wider text-xs shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all font-mono flex items-center justify-center gap-1.5 select-none cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="animate-spin h-3.5 w-3.5 border-t-2 border-black rounded-full" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>{isLogin ? "Unlock Workspace" : "Begin Enlisting"}</span>
                <ArrowRight size={13} />
              </>
            )}
          </button>
        </form>

        {/* Tab Toggle switch links */}
        <div className="mt-6 pt-4 border-t border-white/5 text-center">
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setSuccess("");
            }}
            className="text-[11px] font-mono tracking-wider text-cyan-400 hover:text-cyan-300 transition-all"
          >
            {isLogin 
              ? "Need an account? Enlist here." 
              : "Already have account space? Lock in here."}
          </button>
        </div>

        {/* Admin and Normal Credentials Panel Info Box helper */}
        

      </div>
    </div>
  );
}
