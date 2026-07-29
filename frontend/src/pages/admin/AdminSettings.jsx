import React from "react";
import { Settings, Sliders, Bell, Shield, Database, Radio } from "lucide-react";

export const AdminSettings = () => {
  return (
    <div className="space-y-6 animate-fadeIn pb-8 max-w-3xl">
      <div>
        <h2 className="text-base font-extrabold text-white">System Settings & Algorithm Parameters</h2>
        <p className="text-xs text-slate-400">Configure telemetry thresholds, automated dispatch triggers, and notification rules</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Sliders size={16} className="text-emerald-400" /> Smart Bin Telemetry Thresholds
        </h3>

        <div className="space-y-3 text-xs">
          <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div>
              <span className="font-bold text-white block">Critical Fill Level Trigger</span>
              <span className="text-[10px] text-slate-400">Auto-assigns highest dispatch priority to drivers</span>
            </div>
            <span className="font-extrabold text-rose-400 text-sm">90%</span>
          </div>

          <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div>
              <span className="font-bold text-white block">High Warning Trigger</span>
              <span className="text-[10px] text-slate-400">Generates warning badge on city map</span>
            </div>
            <span className="font-extrabold text-amber-400 text-sm">75%</span>
          </div>

          <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div>
              <span className="font-bold text-white block">Citizen Verified Reward Default</span>
              <span className="text-[10px] text-slate-400">Eco Points credited per verified genuine complaint</span>
            </div>
            <span className="font-extrabold text-emerald-400 text-sm">+20 PTS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
