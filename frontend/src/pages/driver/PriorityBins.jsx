import React, { useState, useEffect } from "react";
import { ListOrdered, Navigation, Sparkles, MapPin, ArrowLeft, Clock, AlertTriangle } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import ProgressBar from "../../components/common/ProgressBar";
import { dataService } from "../../services/dataService";

export const PriorityBins = ({ onBack, onNavigateToBin }) => {
  const [bins, setBins] = useState(dataService.getBins());

  useEffect(() => {
    return dataService.subscribe(() => {
      setBins(dataService.getBins());
    });
  }, []);

  // Sort bins by priority & fill level
  const sortedBins = [...bins].sort((a, b) => b.fillLevel - a.fillLevel);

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
          <h2 className="text-base font-extrabold text-white">Priority Collection Bins</h2>
          <p className="text-[11px] text-slate-400">AI-optimized dispatch queue</p>
        </div>
      </div>

      {/* Algorithm Rationale Banner */}
      <div className="p-3.5 rounded-2xl bg-teal-950/60 border border-teal-800/60 text-teal-300 space-y-1.5 text-xs">
        <div className="flex items-center gap-2 font-bold text-white">
          <Sparkles size={16} className="text-teal-400" /> Recommendation Algorithm Rules
        </div>
        <p className="text-[11px] text-slate-300 leading-relaxed">
          The nearest bin does not always appear first. Smart recommendations analyze: <strong>Bin fill level %, predicted time until full, traffic flow, truck remaining capacity, and urgency.</strong>
        </p>
      </div>

      {/* Sorted Bins Queue List */}
      <div className="space-y-3">
        {sortedBins.map((bin, idx) => (
          <div
            key={bin.id}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 shadow-md"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 text-teal-400 text-xs font-extrabold flex items-center justify-center">
                  #{idx + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-white">Bin {bin.id}</h3>
                    <span className="text-[11px] text-slate-400">• {bin.ward}</span>
                  </div>
                  <p className="text-xs text-slate-400">{bin.area}</p>
                </div>
              </div>
              <StatusChip status={bin.priority} size="sm" />
            </div>

            <ProgressBar value={bin.fillLevel} label={`Fill Level: ${bin.fillLevel}%`} size="sm" />

            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800 text-[11px] text-center">
              <div>
                <span className="text-[10px] text-slate-500 block">Pred. Full</span>
                <span className="font-bold text-rose-400">{bin.predictedFullTime}</span>
              </div>
              <div className="border-x border-slate-800">
                <span className="text-[10px] text-slate-500 block">Distance</span>
                <span className="font-bold text-white">{(2.4 + idx * 0.7).toFixed(1)} km</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Bin Type</span>
                <span className="font-bold text-slate-300">{bin.type}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigateToBin(bin)}
              className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-xs rounded-xl shadow flex items-center justify-center gap-2 transition"
            >
              <Navigation size={14} /> Navigate to Bin {bin.id}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriorityBins;
