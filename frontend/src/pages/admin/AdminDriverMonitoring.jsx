import React, { useState, useEffect } from "react";
import { Users, Search, Eye, Trophy, Star, ShieldCheck, Award } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import Modal from "../../components/common/Modal";
import { dataService } from "../../services/dataService";

export const AdminDriverMonitoring = () => {
  const [drivers, setDrivers] = useState(dataService.getDrivers());
  const [search, setSearch] = useState("");
  const [selectedDriver, setSelectedDriver] = useState(null);

  useEffect(() => {
    return dataService.subscribe(() => {
      setDrivers(dataService.getDrivers());
    });
  }, []);

  const filtered = drivers.filter((d) => {
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Controls Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-64">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search Driver Name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>

        <div className="text-xs text-slate-400">
          Total Active Drivers: <strong className="text-white">{drivers.length}</strong>
        </div>
      </div>

      {/* Roster Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
            <tr>
              <th className="p-4">Driver ID</th>
              <th className="p-4">Driver Name</th>
              <th className="p-4">Vehicle</th>
              <th className="p-4">Current Sector</th>
              <th className="p-4">Status</th>
              <th className="p-4">Collections</th>
              <th className="p-4">On-Time %</th>
              <th className="p-4">Points & Rank</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map((d) => (
              <tr key={d.id} className="hover:bg-slate-850 transition">
                <td className="p-4 font-extrabold text-white">{d.id}</td>
                <td className="p-4 font-bold text-slate-200">{d.name}</td>
                <td className="p-4 font-mono text-teal-400">{d.assignedVehicle}</td>
                <td className="p-4 text-slate-300">{d.currentArea}</td>
                <td className="p-4">
                  <StatusChip status={d.status} size="sm" />
                </td>
                <td className="p-4 font-extrabold text-white">{d.collectionsCompleted}</td>
                <td className="p-4 font-bold text-emerald-400">{d.onTimeRate}%</td>
                <td className="p-4">
                  <span className="font-extrabold text-amber-400 block">{d.performancePoints} PTS</span>
                  <span className="text-[10px] text-slate-400 font-semibold">Rank #{d.monthlyRank} ({d.level})</span>
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => setSelectedDriver(d)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center gap-1.5 ml-auto"
                  >
                    <Eye size={14} /> Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Driver Profile Modal */}
      <Modal isOpen={!!selectedDriver} onClose={() => setSelectedDriver(null)} title={`Driver Profile - ${selectedDriver?.name}`}>
        {selectedDriver && (
          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-extrabold text-white">{selectedDriver.name} ({selectedDriver.id})</h3>
                <p className="text-slate-400">Assigned Truck: {selectedDriver.assignedVehicle} • {selectedDriver.mobile}</p>
              </div>
              <StatusChip status={selectedDriver.level} />
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-300">
              <div>• Collections Completed: <strong className="text-white">{selectedDriver.collectionsCompleted}</strong></div>
              <div>• On-Time Rate: <strong className="text-emerald-400">{selectedDriver.onTimeRate}%</strong></div>
              <div>• Missed Collections: <strong className="text-slate-400">{selectedDriver.missedCollections}</strong></div>
              <div>• Verified Complaints: <strong className="text-rose-400">{selectedDriver.verifiedComplaintsAgainst}</strong></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminDriverMonitoring;
