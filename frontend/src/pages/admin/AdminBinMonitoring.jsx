import React, { useState, useEffect } from "react";
import { Trash2, Filter, Search, Eye, MapPin, Clock, ArrowUpDown, Sparkles } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import ProgressBar from "../../components/common/ProgressBar";
import Modal from "../../components/common/Modal";
import { dataService } from "../../services/dataService";

export const AdminBinMonitoring = () => {
  const [bins, setBins] = useState(dataService.getBins());
  const [filterPriority, setFilterPriority] = useState("ALL");
  const [filterWard, setFilterWard] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedBin, setSelectedBin] = useState(null);

  useEffect(() => {
    return dataService.subscribe(() => {
      setBins(dataService.getBins());
    });
  }, []);

  const filtered = bins.filter((b) => {
    if (filterPriority !== "ALL" && b.priority !== filterPriority) return false;
    if (filterWard !== "ALL" && b.ward !== filterWard) return false;
    if (search && !b.id.toLowerCase().includes(search.toLowerCase()) && !b.area.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Controls Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search Bin ID or Area..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical (&gt;90%)</option>
              <option value="HIGH">High (75-89%)</option>
              <option value="NORMAL">Normal (&lt;75%)</option>
            </select>

            <select
              value={filterWard}
              onChange={(e) => setFilterWard(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            >
              <option value="ALL">All Wards</option>
              <option value="Ward 08">Ward 08</option>
              <option value="Ward 12">Ward 12</option>
              <option value="Ward 05">Ward 05</option>
              <option value="Ward 01">Ward 01</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-400">
          Showing <strong className="text-white">{filtered.length}</strong> of {bins.length} Smart Bins
        </div>
      </div>

      {/* Bins Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
            <tr>
              <th className="p-4">Bin ID</th>
              <th className="p-4">Ward / Area</th>
              <th className="p-4">Fill Level</th>
              <th className="p-4">Pred. Full Time</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Last Collection</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map((bin) => (
              <tr key={bin.id} className="hover:bg-slate-850 transition">
                <td className="p-4 font-extrabold text-white">{bin.id}</td>
                <td className="p-4">
                  <div className="font-bold text-slate-200">{bin.area}</div>
                  <span className="text-[10px] text-slate-500">{bin.ward}</span>
                </td>
                <td className="p-4 w-44">
                  <ProgressBar value={bin.fillLevel} size="sm" />
                </td>
                <td className="p-4 font-bold text-rose-400">{bin.predictedFullTime}</td>
                <td className="p-4">
                  <StatusChip status={bin.priority} size="sm" />
                </td>
                <td className="p-4 text-slate-400">{bin.lastCollected}</td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => setSelectedBin(bin)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center gap-1.5 ml-auto"
                  >
                    <Eye size={14} /> Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bin Details Modal Drawer */}
      <Modal isOpen={!!selectedBin} onClose={() => setSelectedBin(null)} title={`Smart Bin ${selectedBin?.id} Telemetry`}>
        {selectedBin && (
          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-extrabold text-white">{selectedBin.area}</h3>
                <p className="text-slate-400">{selectedBin.ward} • {selectedBin.type}</p>
              </div>
              <StatusChip status={selectedBin.priority} />
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between font-bold text-slate-300">
                <span>Current Fill Level</span>
                <span className="text-amber-400">{selectedBin.fillLevel}%</span>
              </div>
              <ProgressBar value={selectedBin.fillLevel} size="md" showValue={false} />
            </div>

            {/* Smart Recommendation AI Rationale Box */}
            <div className="p-3 rounded-xl bg-teal-950/60 border border-teal-800 text-teal-300 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <Sparkles size={14} className="text-teal-400" /> Smart Dispatch Rationale
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Predicted to become 100% full in <strong>{selectedBin.predictedFullTime}</strong>. Assigned to driver route <strong>T01 (Rajesh Kumar)</strong>.
              </p>
            </div>

            {/* Mock Fill History Chart Placeholder */}
            <div>
              <span className="font-bold text-slate-400 block mb-2 uppercase text-[10px]">24-Hour Sensor Telemetry Curve</span>
              <div className="h-28 bg-slate-950 rounded-xl border border-slate-800 flex items-end p-3 gap-2">
                {[20, 35, 45, 60, 75, 88, selectedBin.fillLevel].map((val, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-emerald-500 rounded-t"
                      style={{ height: `${val}%` }}
                    />
                    <span className="text-[9px] text-slate-500">{idx * 4}h</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-slate-400 pt-1">
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] block">Capacity</span>
                <strong className="text-white">{selectedBin.capacityLiters} Liters</strong>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] block">Last Collection</span>
                <strong className="text-white">{selectedBin.lastCollected}</strong>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminBinMonitoring;
