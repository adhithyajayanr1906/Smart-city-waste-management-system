import React, { useState, useEffect } from "react";
import {
  Bell,
  MapPin,
  Truck,
  AlertCircle,
  Award,
  Calendar,
  ChevronRight,
  Sparkles,
  Clock,
  Navigation,
  CheckCircle2
} from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import ProgressBar from "../../components/common/ProgressBar";
import { dataService } from "../../services/dataService";

export const CitizenDashboard = ({ onNavigate }) => {
  const [citizen, setCitizen] = useState(dataService.getCitizen());
  const [notifications, setNotifications] = useState(dataService.getNotifications("citizen"));
  const [complaints, setComplaints] = useState(dataService.getComplaints());

  useEffect(() => {
    return dataService.subscribe(() => {
      setCitizen(dataService.getCitizen());
      setNotifications(dataService.getNotifications("citizen"));
      setComplaints(dataService.getComplaints());
    });
  }, []);

  return (
    <div className="space-y-5 animate-fadeIn pb-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <MapPin size={12} className="text-emerald-400" />
            <select
              value={citizen.ward}
              onChange={(e) => {
                dataService.citizen.ward = e.target.value;
                dataService.notify();
              }}
              className="bg-transparent font-semibold text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="Ward 08" className="bg-slate-900">Ward 08 • Central Market</option>
              <option value="Ward 12" className="bg-slate-900">Ward 12 • Metro Gate</option>
              <option value="Ward 05" className="bg-slate-900">Ward 05 • Tech Park</option>
            </select>
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            Hello, {citizen.name.split(" ")[0]} 👋
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("notifications")}
            className="relative p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 hover:text-white"
          >
            <Bell size={18} />
            {notifications.some((n) => !n.read) && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            )}
          </button>

          <div
            onClick={() => onNavigate("profile")}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-extrabold text-sm shadow-md cursor-pointer border border-emerald-400/40"
          >
            AS
          </div>
        </div>
      </div>

      {/* Main Live Truck Card */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-850 border border-emerald-500/30 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl pointer-events-none"></div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2.5 bg-emerald-950/80 border border-emerald-700/60 rounded-xl text-emerald-400">
              <Truck size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-white">Waste Collection Vehicle</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-800 text-emerald-400 rounded-md border border-slate-700">
                  T05
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Daily Door-to-Door Collection</p>
            </div>
          </div>
          <StatusChip status="Approaching" size="sm" />
        </div>

        {/* Telemetry Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 mb-3 text-center">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Estimated Arrival</span>
            <span className="text-sm font-extrabold text-emerald-400 flex items-center justify-center gap-1">
              <Clock size={13} /> 12 mins
            </span>
          </div>
          <div className="border-x border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Distance</span>
            <span className="text-sm font-extrabold text-white flex items-center justify-center gap-1">
              <Navigation size={13} className="text-teal-400" /> 2.5 km
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Vehicle Status</span>
            <span className="text-xs font-bold text-teal-300 mt-0.5 block">Collecting</span>
          </div>
        </div>

        <ProgressBar value={65} label="Truck Waste Capacity" size="sm" />

        <button
          onClick={() => onNavigate("map")}
          className="w-full mt-3 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition"
        >
          Track Live on GIS Map <ChevronRight size={16} />
        </button>
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <div
            onClick={() => onNavigate("report")}
            className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 transition cursor-pointer flex items-center gap-3 shadow"
          >
            <div className="p-2.5 bg-rose-950/80 text-rose-400 rounded-xl border border-rose-900/50">
              <AlertCircle size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Raise Complaint</h4>
              <p className="text-[10px] text-slate-400">Report overflowing bins</p>
            </div>
          </div>

          <div
            onClick={() => onNavigate("my-complaints")}
            className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 transition cursor-pointer flex items-center gap-3 shadow"
          >
            <div className="p-2.5 bg-amber-950/80 text-amber-400 rounded-xl border border-amber-900/50">
              <Clock size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">My Complaints</h4>
              <p className="text-[10px] text-slate-400">{complaints.length} Filed Records</p>
            </div>
          </div>

          <div
            onClick={() => onNavigate("rewards")}
            className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 transition cursor-pointer flex items-center gap-3 shadow"
          >
            <div className="p-2.5 bg-emerald-950/80 text-emerald-400 rounded-xl border border-emerald-900/50">
              <Award size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">My Eco Rewards</h4>
              <p className="text-[10px] text-emerald-400 font-semibold">{citizen.ecoPoints} Points</p>
            </div>
          </div>

          <div
            onClick={() => alert("Schedule: Daily morning collection at 08:00 AM - 10:30 AM in Ward 08.")}
            className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 transition cursor-pointer flex items-center gap-3 shadow"
          >
            <div className="p-2.5 bg-teal-950/80 text-teal-400 rounded-xl border border-teal-900/50">
              <Calendar size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Schedule</h4>
              <p className="text-[10px] text-slate-400">View Collection Timings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Notifications Widget */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live City Alerts</h3>
          <span className="text-[10px] text-emerald-400 font-semibold cursor-pointer">View All</span>
        </div>

        <div className="space-y-2">
          {notifications.slice(0, 2).map((n) => (
            <div key={n.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3 text-xs">
              <div className="p-2 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 shrink-0 mt-0.5">
                <Bell size={14} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-200">{n.title}</h4>
                  <span className="text-[10px] text-slate-500">{n.time}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">{n.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
