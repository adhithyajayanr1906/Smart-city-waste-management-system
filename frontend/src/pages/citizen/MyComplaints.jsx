import React, { useState, useEffect } from "react";
import { ArrowLeft, Clock, MapPin, Award, CheckCircle2, ChevronRight, Inbox } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import EmptyState from "../../components/common/EmptyState";
import { dataService } from "../../services/dataService";

export const MyComplaints = ({ onBack, onSelectComplaint }) => {
  const [complaints, setComplaints] = useState(dataService.getComplaints());
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    return dataService.subscribe(() => {
      setComplaints(dataService.getComplaints());
    });
  }, []);

  const filtered = complaints.filter((c) => {
    if (filter === "ALL") return true;
    return c.status.toUpperCase() === filter;
  });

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
          <h2 className="text-base font-extrabold text-white">My Complaints History</h2>
          <p className="text-[11px] text-slate-400">Track resolution progress & verified Eco Points</p>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {["ALL", "PENDING", "VERIFIED", "RESOLVED"].map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              filter === st
                ? "bg-emerald-600 text-white shadow"
                : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No complaints found"
          description={`No filed complaints matching filter "${filter}".`}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectComplaint(item.id)}
              className="p-4 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 transition cursor-pointer space-y-3 shadow-md group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-emerald-400">{item.id}</span>
                    <StatusChip status={item.status} size="sm" />
                  </div>
                  <h3 className="text-sm font-bold text-white mt-1 group-hover:text-emerald-400 transition">
                    {item.type}
                  </h3>
                </div>
                {item.rewardPoints > 0 && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                    <Award size={12} /> +{item.rewardPoints} Points
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                {item.description}
              </p>

              <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="text-emerald-400" /> {item.ward} • {item.area}
                </span>
                <span className="flex items-center gap-1 text-slate-400 group-hover:text-white transition">
                  Details <ChevronRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyComplaints;
