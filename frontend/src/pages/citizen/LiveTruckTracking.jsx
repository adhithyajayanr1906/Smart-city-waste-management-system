import React, { useState } from "react";
import { Truck, MapPin, Navigation, Clock, AlertTriangle, CheckCircle2, ShieldAlert, ArrowLeft } from "lucide-react";
import SimulatedMap from "../../components/mobile/SimulatedMap";
import StatusChip from "../../components/common/StatusChip";
import ProgressBar from "../../components/common/ProgressBar";
import { dataService } from "../../services/dataService";

export const LiveTruckTracking = ({ onBack }) => {
  const [bins] = useState(dataService.getBins());
  const [vehicles] = useState(dataService.getVehicles());
  const [selectedState, setSelectedState] = useState("Approaching");

  const statusStates = [
    { label: "Scheduled", color: "NORMAL" },
    { label: "On the Way", color: "COLLECTING" },
    { label: "Approaching", color: "WARNING" },
    { label: "Arrived", color: "VERIFIED" },
    { label: "Completed", color: "NORMAL" },
    { label: "Delayed", color: "WARNING" },
    { label: "Truck Full", color: "CRITICAL" }
  ];

  return (
    <div className="space-y-4 animate-fadeIn pb-4">
      {/* Top Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-base font-extrabold text-white">Live Truck Telemetry</h2>
          <p className="text-[11px] text-slate-400">Ward 08 • Waste Vehicle T05 Tracking</p>
        </div>
      </div>

      {/* Vector GIS Map Component */}
      <SimulatedMap bins={bins} vehicles={vehicles} showRoute={true} />

      {/* Simulated UI State Switcher Pills */}
      <div>
        <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Preview Arrival Status States</span>
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {statusStates.map((st) => (
            <button
              key={st.label}
              onClick={() => setSelectedState(st.label)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap border transition ${
                selectedState === st.label
                  ? "bg-emerald-600 border-emerald-500 text-white"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Status Alert Banner */}
      <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
        <div className="p-2.5 bg-emerald-950 text-emerald-400 rounded-xl border border-emerald-800 shrink-0">
          <Truck size={20} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-extrabold text-white">Waste Truck {selectedState}</h4>
            <StatusChip status={selectedState} size="sm" />
          </div>
          <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
            {selectedState === "Approaching" && "The waste collection vehicle T05 is approaching Ward 08. Please keep your waste bins ready."}
            {selectedState === "Scheduled" && "Routine waste collection is scheduled for Ward 08 today between 10:00 AM - 11:30 AM."}
            {selectedState === "On the Way" && "Vehicle T05 has departed Depot 1 and is en route to Ward 08 residential sector."}
            {selectedState === "Arrived" && "Vehicle T05 has arrived at Central Market Square (Ward 08). Collection in progress."}
            {selectedState === "Completed" && "Waste collection completed for Ward 08. Next collection scheduled tomorrow."}
            {selectedState === "Delayed" && "Vehicle T05 is delayed by 15 mins due to heavy traffic on Main Arterial Road."}
            {selectedState === "Truck Full" && "Vehicle T05 capacity reached 100%. Rerouting to processing facility."}
          </p>
        </div>
      </div>

      {/* Detailed Truck Specs Card */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-sm font-extrabold text-white">Vehicle T05 (DL-01-EV-9921)</h3>
            <p className="text-[11px] text-slate-400">Driver: Vikram Singh (D108)</p>
          </div>
          <StatusChip status="Active" size="sm" />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Distance to Location</span>
            <span className="font-bold text-teal-400">2.5 km</span>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Estimated Arrival (ETA)</span>
            <span className="font-bold text-emerald-400">12 minutes</span>
          </div>
        </div>

        <ProgressBar value={65} label="Truck Waste Load" />

        <button
          onClick={() => alert("Collection Details:\n- Ward 08 Residential & Commercial Bins\n- Expected Bins: 14\n- Driver Contact: +91 98123 45678")}
          className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 transition"
        >
          View Collection Route Details
        </button>
      </div>
    </div>
  );
};

export default LiveTruckTracking;
