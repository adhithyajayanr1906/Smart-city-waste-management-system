import React, { useState } from "react";
import { Lock, ShieldAlert, Building2, ArrowRight, User } from "lucide-react";

export const AdminAuth = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Please enter Username and Password.");
      return;
    }
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex p-4 bg-emerald-950 border border-emerald-800 text-emerald-400 rounded-2xl mb-2">
            <Building2 size={36} />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Smart City Administration</h2>
          <p className="text-xs text-slate-400">Urban Waste Management Operations Control Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Admin Username</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3.5 text-slate-500" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3.5 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 transition"
          >
            Secure Login to Command Center <ArrowRight size={16} />
          </button>
        </form>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-400 space-y-1">
          <div className="flex items-center justify-center gap-1.5 font-bold text-rose-400">
            <ShieldAlert size={14} /> Authorized Personnel Only
          </div>
          <p className="text-[11px] text-slate-500">Public registration is prohibited. All actions are logged and audited.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminAuth;
