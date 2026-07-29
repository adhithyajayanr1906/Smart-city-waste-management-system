import React from "react";
import { ArrowRight, Leaf, ShieldCheck, Sparkles, Truck } from "lucide-react";

export const WelcomeScreen = ({ onGetStarted }) => {
  return (
    <div className="min-h-full flex flex-col justify-between p-4 text-center animate-fadeIn">
      {/* Top Branding Badge */}
      <div className="pt-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-semibold mb-6">
          <Sparkles size={14} />
          Smart Municipal Services
        </div>

        {/* Hero Illustration Graphic */}
        <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
          <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="relative z-10 w-40 h-40 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-3xl p-6 shadow-2xl flex flex-col items-center justify-center text-white border border-emerald-400/30">
            <Truck size={56} className="mb-2 text-emerald-100" />
            <div className="flex items-center gap-1 text-[11px] font-bold tracking-widest uppercase bg-black/20 px-2 py-0.5 rounded-full">
              <Leaf size={10} /> Eco City 2.0
            </div>
          </div>
        </div>

        {/* Main Headings */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
          Smart City Waste Management
        </h1>
        <p className="text-sm font-semibold text-emerald-400 mb-4">
          Smart Collection. Cleaner City. Smarter Future.
        </p>
        <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
          AI-driven smart-bin telemetry, real-time collection tracking, verified citizen complaint rewards, and optimized driver routes.
        </p>
      </div>

      {/* Action Footer */}
      <div className="pb-6 space-y-4">
        <button
          onClick={onGetStarted}
          className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          Get Started <ArrowRight size={18} />
        </button>

        <div className="flex items-center justify-center gap-1 text-[11px] text-slate-500 font-medium">
          <ShieldCheck size={14} className="text-emerald-500" /> Authorized Municipal Urban Portal
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
