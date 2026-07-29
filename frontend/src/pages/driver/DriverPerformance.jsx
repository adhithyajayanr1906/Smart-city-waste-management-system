import React, { useState } from "react";
import { Award, CheckCircle2, Trophy, ArrowLeft, Star, TrendingUp, ShieldCheck, User, LogOut } from "lucide-react";
import MetricCard from "../../components/common/MetricCard";
import ProgressBar from "../../components/common/ProgressBar";
import { dataService } from "../../services/dataService";

export const DriverPerformance = ({ onBack, onLogout }) => {
  const [driver] = useState(dataService.getDriverById("D102"));
  const [rewards] = useState(dataService.driverRewards);

  return (
    <div className="space-y-4 animate-fadeIn pb-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-base font-extrabold text-white">My Performance & Driver Rewards</h2>
          <p className="text-[11px] text-slate-400">Driver {driver.id} • {driver.name}</p>
        </div>
      </div>

      {/* Hero Performance Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950 via-slate-900 to-slate-900 border border-amber-500/40 shadow-xl space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 block">
              Driver Recognition Rank
            </span>
            <div className="text-3xl font-extrabold text-white tracking-tight mt-0.5">
              Rank #{driver.monthlyRank} <span className="text-sm font-semibold text-amber-400">({driver.level})</span>
            </div>
          </div>
          <div className="p-3 bg-amber-900/60 text-amber-300 rounded-2xl border border-amber-700/50">
            <Trophy size={28} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
          <div>
            <span className="text-[10px] text-slate-400 block">Performance Points</span>
            <span className="font-extrabold text-amber-400">{driver.performancePoints} PTS</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">On-Time Rate</span>
            <span className="font-extrabold text-emerald-400">{driver.onTimeRate}%</span>
          </div>
        </div>

        <ProgressBar value={driver.onTimeRate} label="Monthly Target Collection Score" />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Collections Done</span>
          <span className="text-2xl font-extrabold text-white">{driver.collectionsCompleted}</span>
          <span className="text-[10px] text-emerald-400 block font-semibold">+15 pts per bin</span>
        </div>

        <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Missed Bins</span>
          <span className="text-2xl font-extrabold text-emerald-400">{driver.missedCollections}</span>
          <span className="text-[10px] text-slate-400 block">Zero Penalty</span>
        </div>
      </div>

      {/* Driver Rewards List */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Driver Recognition Awards</h3>
        <div className="space-y-2.5">
          {rewards.map((r) => (
            <div key={r.id} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-950 text-amber-400 rounded-xl border border-amber-800">
                  <Star size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{r.title}</h4>
                  <p className="text-[10px] text-slate-400">{r.rewardText}</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 text-[10px] font-bold border border-emerald-800">
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={onLogout}
        className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 font-extrabold text-xs border border-slate-800 flex items-center justify-center gap-2 transition"
      >
        <LogOut size={16} /> Sign Out of Driver Terminal
      </button>
    </div>
  );
};

export default DriverPerformance;
