import React, { useState, useEffect } from "react";
import { Trash2, Truck, Users, AlertCircle, Award, Trophy, MapPin, ArrowRight } from "lucide-react";
import MetricCard from "../../components/common/MetricCard";
import SimulatedMap from "../../components/mobile/SimulatedMap";
import { dataService } from "../../services/dataService";

export const AdminDashboard = ({ onNavigate }) => {
  const [bins] = useState(dataService.getBins());
  const [vehicles] = useState(dataService.getVehicles());
  const [complaints] = useState(dataService.getComplaints());

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Overview Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Bins Card */}
        <MetricCard
          title="Smart Bins"
          value="250"
          subtitle="18 Critical • 32 High"
          icon={Trash2}
          color="amber"
          onClick={() => onNavigate("bins")}
        />

        {/* Vehicles Card */}
        <MetricCard
          title="Fleet Vehicles"
          value="25"
          subtitle="20 Active • 1 Breakdown"
          icon={Truck}
          color="emerald"
          onClick={() => onNavigate("vehicles")}
        />

        {/* Drivers Card */}
        <MetricCard
          title="Driver Roster"
          value="27"
          subtitle="24 Active • 3 Offline"
          icon={Users}
          color="teal"
          onClick={() => onNavigate("drivers")}
        />

        {/* Complaints Card */}
        <MetricCard
          title="Citizen Complaints"
          value={complaints.length.toString()}
          subtitle="15 Pending Review"
          icon={AlertCircle}
          color="rose"
          onClick={() => onNavigate("complaints")}
        />

        {/* Rewards Card */}
        <MetricCard
          title="Pending Rewards"
          value="11"
          subtitle="8 Citizen • 3 Driver"
          icon={Award}
          color="slate"
          onClick={() => onNavigate("citizen-rewards")}
        />
      </div>

      {/* Large Live City Monitoring Map Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <MapPin size={20} className="text-emerald-400" /> Live City Monitoring GIS Telemetry
            </h3>
            <p className="text-xs text-slate-400">Real-time status of smart bins, active collection trucks, and ward routes</p>
          </div>

          <button
            onClick={() => onNavigate("live-map")}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-1.5 transition"
          >
            Expand Fullscreen Map <ArrowRight size={16} />
          </button>
        </div>

        {/* Integrated Interactive GIS Map */}
        <div className="h-[460px]">
          <SimulatedMap bins={bins} vehicles={vehicles} showRoute={true} />
        </div>
      </div>

      {/* Quick Action Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Critical Bins Watchlist */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Critical Bin Watchlist</h4>
            <button onClick={() => onNavigate("bins")} className="text-xs text-emerald-400 hover:underline">View All Bins</button>
          </div>

          <div className="space-y-2">
            {bins.filter((b) => b.fillLevel >= 80).map((b) => (
              <div key={b.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-extrabold text-white">Bin {b.id} ({b.ward})</span>
                  <span className="text-[10px] text-slate-400 block">{b.area}</span>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-rose-400 block">{b.fillLevel}% Full</span>
                  <span className="text-[10px] text-slate-500">Pred. {b.predictedFullTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Pending Complaints */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Recent Complaints</h4>
            <button onClick={() => onNavigate("complaints")} className="text-xs text-emerald-400 hover:underline">Manage Complaints</button>
          </div>

          <div className="space-y-2">
            {complaints.slice(0, 3).map((c) => (
              <div key={c.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-extrabold text-emerald-400">{c.id} • {c.type}</span>
                  <span className="text-[10px] text-slate-400 block">{c.citizenName} ({c.ward})</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-950 text-amber-400 font-extrabold text-[10px] border border-amber-800">
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
