import React from "react";
import { User, Truck, ShieldAlert, ArrowRight, Building2, CheckCircle2 } from "lucide-react";

export const RoleSelectionScreen = ({ onSelectRole }) => {
  return (
    <div className="min-h-full flex flex-col justify-between p-4 text-center animate-fadeIn">
      <div className="pt-6">
        <h2 className="text-xl font-extrabold text-white tracking-tight mb-1">
          Continue as
        </h2>
        <p className="text-xs text-slate-400 mb-8">
          Select your account role to enter the smart city portal
        </p>

        {/* Role Options Cards */}
        <div className="space-y-4 text-left">
          {/* Citizen Option */}
          <div
            onClick={() => onSelectRole("citizen")}
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer group shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-3 bg-emerald-950/80 border border-emerald-800 text-emerald-400 rounded-xl group-hover:scale-110 transition-transform">
                <User size={24} />
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-900/40 text-emerald-400 border border-emerald-800/40">
                Citizen Portal
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-1 group-hover:text-emerald-400 transition">
              Citizen / Resident
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Track live garbage trucks, report overflowing bins, earn Eco Points for verified complaints & redeem rewards.
            </p>
          </div>

          {/* Driver Option */}
          <div
            onClick={() => onSelectRole("driver")}
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-teal-500/50 transition-all cursor-pointer group shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-3 bg-teal-950/80 border border-teal-800 text-teal-400 rounded-xl group-hover:scale-110 transition-transform">
                <Truck size={24} />
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-900/40 text-teal-400 border border-teal-800/40">
                Driver Operations
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-1 group-hover:text-teal-400 transition">
              Garbage Truck Driver
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              View AI-recommended priority bins, smart route navigation, vehicle condition monitoring, and performance points.
            </p>
          </div>
        </div>
      </div>

      {/* Admin Web Link Option */}
      <div className="pt-6 pb-4 border-t border-slate-850">
        <div
          onClick={() => onSelectRole("admin")}
          className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition cursor-pointer flex items-center justify-between"
        >
          <div className="flex items-center gap-3 text-left">
            <Building2 size={18} className="text-slate-400" />
            <div>
              <div className="text-xs font-bold text-slate-200">Administrator?</div>
              <div className="text-[10px] text-slate-400">Open City Operations Admin Web Dashboard</div>
            </div>
          </div>
          <ArrowRight size={16} className="text-slate-400" />
        </div>
      </div>
    </div>
  );
};

export default RoleSelectionScreen;
