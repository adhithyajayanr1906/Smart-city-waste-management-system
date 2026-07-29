import React, { useState, useEffect } from "react";
import { Award, Trophy, CheckCircle2, User, Truck, ShieldCheck } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import { dataService } from "../../services/dataService";

export const AdminRewardsManagement = () => {
  const [citizen] = useState(dataService.getCitizen());
  const [driverRewards] = useState(dataService.driverRewards);

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Header */}
      <div>
        <h2 className="text-base font-extrabold text-white">Citizen & Driver Reward Governance</h2>
        <p className="text-xs text-slate-400">Review Eco Point disbursements & approve driver recognition awards</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Citizen Rewards Management */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Award size={18} className="text-emerald-400" /> Citizen Eco Point Audit
            </h3>
            <StatusChip status="Active" size="sm" />
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-200">{citizen.name} ({citizen.id})</span>
              <span className="font-extrabold text-emerald-400">{citizen.ecoPoints} Eco Points</span>
            </div>
            <p className="text-[11px] text-slate-400">• Registered Ward: {citizen.ward}</p>
            <p className="text-[11px] text-slate-400">• Verified Valid Complaints: {citizen.validComplaints}</p>
          </div>

          <button
            onClick={() => alert("Approved Eco Point audit log: All points backed by verified complaint ticket IDs.")}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Audit Citizen Point Ledger
          </button>
        </div>

        {/* Driver Performance Rewards Management */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Trophy size={18} className="text-amber-400" /> Driver Recognition Approval
            </h3>
            <StatusChip status="Review Pending" size="sm" />
          </div>

          <div className="space-y-2.5">
            {driverRewards.map((r) => (
              <div key={r.id} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-white">{r.title}</h4>
                  <p className="text-[10px] text-slate-400">{r.rewardText}</p>
                  <span className="text-[10px] text-teal-400 font-semibold mt-0.5 block">Eligible Driver: {r.eligibleDriver}</span>
                </div>
                <button
                  onClick={() => alert(`Recognition "${r.title}" approved by Admin!`)}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-extrabold rounded-lg shadow text-xs transition"
                >
                  Approve
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRewardsManagement;
