import React from "react";
import { BarChart3, TrendingUp, PieChart, Layers, Calendar } from "lucide-react";

export const AdminAnalytics = () => {
  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      <div>
        <h2 className="text-base font-extrabold text-white">Smart City Operations Analytics</h2>
        <p className="text-xs text-slate-400">Waste collection trends, telemetry fill distribution, and vehicle efficiency metrics</p>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Waste Collected by Day Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <BarChart3 size={16} className="text-emerald-400" /> Waste Collected by Day (Tons)
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">July 2026</span>
          </div>

          <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 p-4 flex items-end justify-between gap-3">
            {[
              { day: "Mon", val: 42 },
              { day: "Tue", val: 58 },
              { day: "Wed", val: 65 },
              { day: "Thu", val: 51 },
              { day: "Fri", val: 74 },
              { day: "Sat", val: 82 },
              { day: "Sun", val: 49 }
            ].map((item) => (
              <div key={item.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[10px] font-bold text-emerald-400">{item.val}T</span>
                <div
                  className="w-full bg-gradient-to-t from-emerald-700 to-teal-500 rounded-t"
                  style={{ height: `${(item.val / 90) * 100}%` }}
                />
                <span className="text-[10px] text-slate-400 font-semibold">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bin Fill Level Distribution Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <PieChart size={16} className="text-teal-400" /> Bin Fill Level Distribution
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">250 Sensor Bins</span>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-bold">Normal Capacity (&lt;70%)</span>
                <span className="text-emerald-400 font-extrabold">200 Bins (80%)</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-emerald-500 w-[80%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-bold">High Capacity (71-89%)</span>
                <span className="text-amber-400 font-extrabold">32 Bins (12.8%)</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-amber-500 w-[12.8%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-bold">Critical Threshold (&gt;90%)</span>
                <span className="text-rose-400 font-extrabold">18 Bins (7.2%)</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-rose-500 w-[7.2%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
