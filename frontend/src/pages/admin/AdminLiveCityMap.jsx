import React, { useState } from "react";
import { MapPin, Layers, RefreshCw, Filter, Trash2, Truck } from "lucide-react";
import SimulatedMap from "../../components/mobile/SimulatedMap";
import { dataService } from "../../services/dataService";

export const AdminLiveCityMap = () => {
  const [bins] = useState(dataService.getBins());
  const [vehicles] = useState(dataService.getVehicles());

  return (
    <div className="space-y-4 animate-fadeIn pb-8">
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <MapPin size={18} className="text-emerald-400" /> City-Wide GIS Control Map
          </h2>
          <p className="text-xs text-slate-400">Live position tracking for all Wards, Smart Bins, and Fleet Compactors</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => alert("GIS Telemetry feed refreshed.")}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5"
          >
            <RefreshCw size={14} /> Refresh Telemetry
          </button>
        </div>
      </div>

      <div className="h-[600px] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-2 shadow-2xl">
        <SimulatedMap bins={bins} vehicles={vehicles} showRoute={true} />
      </div>
    </div>
  );
};

export default AdminLiveCityMap;
