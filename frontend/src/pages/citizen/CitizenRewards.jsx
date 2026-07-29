import React, { useState, useEffect } from "react";
import { Award, Gift, CheckCircle2, ShieldCheck, ArrowLeft, Droplets, Train, ShoppingBag, AlertCircle } from "lucide-react";
import ProgressBar from "../../components/common/ProgressBar";
import { dataService } from "../../services/dataService";

export const CitizenRewards = ({ onBack }) => {
  const [citizen, setCitizen] = useState(dataService.getCitizen());
  const [rewards, setRewards] = useState(dataService.getCitizenRewards());
  const [complaints] = useState(dataService.getComplaints());

  useEffect(() => {
    return dataService.subscribe(() => {
      setCitizen(dataService.getCitizen());
      setRewards(dataService.getCitizenRewards());
    });
  }, []);

  const handleClaim = (rewardId) => {
    const res = dataService.claimReward(rewardId);
    alert(res.message);
  };

  const getRewardIcon = (iconName) => {
    if (iconName === "Droplets") return Droplets;
    if (iconName === "Train") return Train;
    return ShoppingBag;
  };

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
          <h2 className="text-base font-extrabold text-white">My Eco Rewards</h2>
          <p className="text-[11px] text-slate-400">Earn points for valid waste reporting & redeem municipal perks</p>
        </div>
      </div>

      {/* Main Points Wallet Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/40 shadow-xl space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 block">
              Available Eco Points
            </span>
            <div className="text-3xl font-extrabold text-white tracking-tight mt-0.5">
              {citizen.ecoPoints} <span className="text-sm font-semibold text-emerald-400">PTS</span>
            </div>
          </div>
          <div className="p-3 bg-emerald-900/60 text-emerald-300 rounded-2xl border border-emerald-700/50">
            <Award size={28} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
          <div>
            <span className="text-[10px] text-slate-400 block">Verified Reports</span>
            <span className="font-extrabold text-white">{citizen.validComplaints} Complaints</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Reward Tier</span>
            <span className="font-extrabold text-emerald-400">Green Champion</span>
          </div>
        </div>

        <div>
          <ProgressBar value={citizen.ecoPoints} max={500} label="Progress to Next Tier (500 PTS)" showValue={true} />
        </div>
      </div>

      {/* Verification Rule Notice */}
      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300">
        <ShieldCheck size={18} className="text-emerald-400 shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          <strong className="text-slate-200">Verification Policy:</strong> Eco Points are credited only when a complaint is verified as genuine by the City Administrator. Submitting false reports will not generate points.
        </p>
      </div>

      {/* Available Reward Vouchers */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Available Municipal Rewards</h3>
        <div className="space-y-2.5">
          {rewards.map((r) => {
            const Icon = getRewardIcon(r.icon);
            return (
              <div
                key={r.id}
                className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-950 text-emerald-400 rounded-xl border border-emerald-800">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{r.title}</h4>
                    <span className="text-[10px] text-slate-400 block">{r.category}</span>
                    <span className="text-[11px] font-extrabold text-emerald-400 mt-0.5 block">
                      {r.pointsRequired} Points
                    </span>
                  </div>
                </div>

                {r.claimed ? (
                  <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-400 text-xs font-bold border border-slate-700">
                    Claimed
                  </span>
                ) : (
                  <button
                    onClick={() => handleClaim(r.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow transition"
                  >
                    Redeem
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Point History Breakdown */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Points History</h3>
        <div className="space-y-2">
          {complaints.filter((c) => c.rewardPoints > 0).map((c) => (
            <div key={c.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-white block">{c.type}</span>
                <span className="text-[10px] text-slate-500">{c.id} • Verified on {c.date}</span>
              </div>
              <span className="font-extrabold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800">
                +{c.rewardPoints} PTS
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CitizenRewards;
