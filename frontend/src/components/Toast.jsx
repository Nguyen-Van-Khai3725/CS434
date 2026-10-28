import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const typeConfig = {
    success: {
      bg: 'bg-emerald-600 text-white shadow-emerald-500/25',
      icon: CheckCircle2
    },
    error: {
      bg: 'bg-rose-600 text-white shadow-rose-500/25',
      icon: AlertCircle
    },
    info: {
      bg: 'bg-indigo-600 text-white shadow-indigo-500/25',
      icon: Info
    }
  }[type] || {
    bg: 'bg-slate-900 text-white shadow-slate-900/25',
    icon: Info
  };

  const Icon = typeConfig.icon;

  return (
    <div className="fixed top-5 right-5 z-50 animate-slide-right flex items-center gap-3 py-3 px-4 rounded-2xl shadow-xl backdrop-blur-md max-w-sm border border-white/20 text-xs font-semibold select-none leading-relaxed transition-all">
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${typeConfig.bg}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 text-slate-800 bg-white/95 px-3 py-2 rounded-xl border border-slate-100 shadow-sm">
        {message}
      </div>
      <button
        onClick={onClose}
        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

