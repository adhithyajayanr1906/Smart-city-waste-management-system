import React from "react";
import { ArrowLeft, MapPin, Calendar, Clock, Award, CheckCircle2, AlertCircle, ShieldCheck } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import { dataService } from "../../services/dataService";

export const ComplaintDetails = ({ complaintId, onBack }) => {
  const complaint = dataService.getComplaintById(complaintId);

  if (!complaint) {
    return (
      <div className="p-6 text-center text-slate-400">
        Complaint record not found.
        <button onClick={onBack} className="block mx-auto mt-4 px-4 py-2 bg-slate-800 rounded-xl text-xs font-bold text-white">
          Back
        </button>
      </div>
    );
  }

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
          <div className="flex items-center gap-2">
            <h2 className="text-base font-extrabold text-white">{complaint.id}</h2>
            <StatusChip status={complaint.status} size="sm" />
          </div>
          <p className="text-[11px] text-slate-400">{complaint.type}</p>
        </div>
      </div>

      {/* Verified Reward Banner */}
      {complaint.rewardPoints > 0 && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-950 to-teal-950 border border-emerald-500/40 text-emerald-300 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-900 rounded-xl text-emerald-400">
              <Award size={20} />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-white">Verification Reward Granted</h4>
              <p className="text-[10px] text-emerald-400">You earned +{complaint.rewardPoints} Eco Points for this valid report!</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Info Card */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Report Description</h3>
        <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800/80">
          "{complaint.description}"
        </p>

        {/* Uploaded Evidence Image */}
        {complaint.evidenceImage && (
          <div>
            <span className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Uploaded Evidence</span>
            <div className="rounded-xl overflow-hidden border border-slate-800 h-40 bg-slate-950">
              <img src={complaint.evidenceImage} alt="Evidence" className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {/* Location & Timestamp Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs pt-1">
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-500 block flex items-center gap-1">
              <MapPin size={10} className="text-emerald-400" /> Location
            </span>
            <span className="font-bold text-slate-200">{complaint.area}</span>
          </div>

          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-500 block flex items-center gap-1">
              <Calendar size={10} className="text-teal-400" /> Date & Time
            </span>
            <span className="font-bold text-slate-200">{complaint.date} • {complaint.time}</span>
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Verification Timeline</h3>

        <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
          {complaint.timeline.map((item, idx) => (
            <div key={item.step} className="flex items-start gap-3 relative z-10">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  item.completed
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-950"
                    : "bg-slate-800 text-slate-500 border border-slate-700"
                }`}
              >
                {item.completed ? <CheckCircle2 size={14} /> : idx + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className={`text-xs font-bold ${item.completed ? "text-white" : "text-slate-500"}`}>
                    {item.step}
                  </h4>
                  <span className="text-[10px] text-slate-500">{item.date}</span>
                </div>
                {item.step === "Verified" && item.completed && (
                  <p className="text-[10px] text-emerald-400 mt-0.5 font-medium">
                    Verified genuine by Municipal Inspector. +20 Points added.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
