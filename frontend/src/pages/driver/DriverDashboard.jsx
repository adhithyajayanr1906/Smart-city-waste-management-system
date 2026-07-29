import React, { useState, useEffect } from "react";
import {
  Truck,
  Zap,
  MapPin,
  ListOrdered,
  Navigation,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Gauge,
  Sparkles,
  Flame
} from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import ProgressBar from "../../components/common/ProgressBar";
import { dataService } from "../../services/dataService";

export const DriverDashboard = ({ onNavigate }) => {
  const [driver, setDriver] = useState(dataService.getDriverById("D102"));
  const [vehicle, setVehicle] = useState(dataService.getVehicleById("T01"));
  const [bins] = useState(dataService.getBins());

  useEffect(() => {
    return dataService.subscribe(() => {
      setDriver(dataService.getDriverById("D102"));
      setVehicle(dataService.getVehicleById("T01"));
    });
  }, []);

  const recommendedBin = bins.find((b) => b.id === "B08") || bins[0];
  const isFull = vehicle.capacity >= 100;

  return (
    <div className="space-y-4 animate-fadeIn pb-4">
      {/* Driver & Vehicle Header */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white font-extrabold text-sm shadow">
            RK
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-extrabold text-white">{driver.name}</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-800 text-teal-400 rounded border border-slate-700">
                {driver.id}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Assigned Truck: <strong className="text-white">{driver.assignedVehicle}</strong> ({vehicle.registrationNumber})</p>
          </div>
        </div>

        <StatusChip status={vehicle.status} size="sm" />
      </div>

      {/* Truck Full Warning Banner if Capacity == 100% */}
      {isFull && (
        <div className="p-3.5 rounded-2xl bg-rose-950 border border-rose-600 text-rose-200 flex items-start gap-3 shadow-lg animate-pulse">
          <AlertTriangle size={20} className="shrink-0 mt-0.5 text-rose-400" />
          <div className="text-xs">
            <h4 className="font-extrabold text-white">Truck Full (100% Capacity)</h4>
            <p className="mt-0.5 text-[11px] leading-relaxed">
              Further collection is unavailable. Please proceed immediately to the designated waste disposal & recycling facility.
            </p>
          </div>
        </div>
      )}

      {/* Vehicle Operational Gauges Card */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Gauge size={14} className="text-teal-400" /> Vehicle Telemetry
          </h3>
          <StatusChip status={vehicle.overallStatus} size="sm" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <ProgressBar value={vehicle.fuelLevel} label="Fuel Level" size="sm" />
          <ProgressBar value={vehicle.capacity} label="Waste Capacity" size="sm" />
        </div>

        <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 text-[11px] text-center">
          <div>
            <span className="text-[10px] text-slate-500 block">Engine</span>
            <span className="font-bold text-emerald-400">{vehicle.engineCondition}</span>
          </div>
          <div className="border-x border-slate-800">
            <span className="text-[10px] text-slate-500 block">Tyres</span>
            <span className="font-bold text-emerald-400">{vehicle.tyreCondition}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">GPS Telemetry</span>
            <span className="font-bold text-teal-400">{vehicle.gpsStatus}</span>
          </div>
        </div>
      </div>

      {/* Recommended Next Collection Card */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 border border-teal-500/40 shadow-xl space-y-3 relative overflow-hidden">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-rose-950 text-rose-400 rounded-xl border border-rose-800">
              <Flame size={20} />
            </div>
            <div>
              <span className="text-[10px] font-extrabold text-rose-400 tracking-wider uppercase block">
                Recommended Next Collection
              </span>
              <h3 className="text-base font-extrabold text-white">
                {recommendedBin.ward} • Bin {recommendedBin.id}
              </h3>
            </div>
          </div>
          <StatusChip status={recommendedBin.priority} size="sm" />
        </div>

        {/* AI Rationale Badge */}
        <div className="p-2.5 rounded-xl bg-teal-950/60 border border-teal-800/60 text-teal-300 text-xs flex items-start gap-2">
          <Sparkles size={16} className="shrink-0 mt-0.5 text-teal-400" />
          <p className="text-[11px] leading-tight">
            <strong>Why this bin?</strong> Recommended because this bin is expected to reach 100% capacity within {recommendedBin.predictedFullTime}.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-4 gap-1.5 text-center bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 text-xs">
          <div>
            <span className="text-[9px] text-slate-400 block">Fill Level</span>
            <span className="font-extrabold text-amber-400">{recommendedBin.fillLevel}%</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">Pred. Full</span>
            <span className="font-extrabold text-rose-400">{recommendedBin.predictedFullTime}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">Distance</span>
            <span className="font-extrabold text-white">2.4 km</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">ETA</span>
            <span className="font-extrabold text-emerald-400">8 mins</span>
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            onClick={() => onNavigate("route")}
            disabled={isFull}
            className={`flex-1 py-2.5 px-4 rounded-xl font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition ${
              isFull
                ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                : "bg-teal-600 hover:bg-teal-500 text-white"
            }`}
          >
            <Navigation size={16} /> Navigate to Bin
          </button>
          <button
            onClick={() => onNavigate("priority")}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700"
          >
            All Bins
          </button>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
