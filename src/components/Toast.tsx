import React, { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ToastProps {
  message: string;
  title?: string;
  visible: boolean;
  onClose: () => void;
}

export default function Toast({ message, title = "Request Received Successfully", visible, onClose }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full mx-auto sm:mx-0 p-4 rounded-xl border border-emerald-500/30 bg-neutral-950/95 backdrop-blur-md shadow-[0_0_25px_rgba(16,185,129,0.25)] flex items-start gap-3.5 transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <CheckCircle2 size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-white tracking-wide">{title}</h4>
        <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="p-1 rounded-md text-neutral-500 hover:text-white hover:bg-white/5 transition-colors"
        aria-label="Close message"
      >
        <X size={16} />
      </button>
    </div>
  );
}
