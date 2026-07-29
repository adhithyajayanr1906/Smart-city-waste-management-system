import React, { useState } from "react";
import { Lock, Truck, ShieldCheck, ArrowRight, Info } from "lucide-react";

export const DriverAuth = ({ onLoginSuccess }) => {
  const [driverId, setDriverId] = useState("D102");
  const [password, setPassword] = useState("password123");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!driverId || !password) {
      alert("Please enter Driver ID and Password.");
      return;
    }
    onLoginSuccess();
  };

  return (
    <div className="min-h-full flex flex-col justify-center p-4 animate-fadeIn">
      {/* Top Header */}
      <div className="text-center mb-6">
        <div className="inline-flex p-3 bg-teal-950/80 border border-teal-800 text-teal-400 rounded-2xl mb-3">
          <Truck size={28} />
        </div>
        <h2 className="text-xl font-extrabold text-white">Driver Portal Login</h2>
        <p className="text-xs text-slate-400 mt-1">Smart Fleet & Priority Collection Terminal</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Driver ID / Username</label>
          <div className="relative">
            <Truck size={16} className="absolute left-3.5 top-3 text-slate-500" />
            <input
              type="text"
              value={driverId}
              onChange={(e) => setDriverId(e.target.value)}
              placeholder="e.g. D102"
              className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-3 text-slate-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-xs shadow-lg shadow-teal-950/50 flex items-center justify-center gap-2 transition"
        >
          Sign In to Driver Terminal <ArrowRight size={16} />
        </button>
      </form>

      {/* Driver Registration Restriction Notice */}
      <div className="mt-6 p-3 rounded-xl bg-slate-900 border border-slate-800 text-left space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-teal-400">
          <Info size={14} /> Authorization Notice
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Driver accounts are created & authorized exclusively by the City Administrator. Drivers cannot publicly self-register.
        </p>
      </div>
    </div>
  );
};

export default DriverAuth;
