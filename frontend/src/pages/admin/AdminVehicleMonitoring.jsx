import React, { useState, useEffect } from "react";
import { Truck, Filter, Search, Eye, Gauge, Wrench, ShieldAlert } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import ProgressBar from "../../components/common/ProgressBar";
import Modal from "../../components/common/Modal";
import { dataService } from "../../services/dataService";

export const AdminVehicleMonitoring = () => {
  const [vehicles, setVehicles] = useState(dataService.getVehicles());
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    return dataService.subscribe(() => {
      setVehicles(dataService.getVehicles());
    });
  }, []);

  const filtered = vehicles.filter((v) => {
    if (filterStatus !== "ALL" && v.status.toUpperCase() !== filterStatus) return false;
    if (search && !v.id.toLowerCase().includes(search.toLowerCase()) && !v.registrationNumber.toLowerCase().includes(search.toLowerCase())) return false;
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
              placeholder="Search Vehicle ID or Registration..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="COLLECTING">Collecting</option>
              <option value="FULL">Full</option>
              <option value="DISPOSAL TRIP">Disposal Trip</option>
              <option value="BREAKDOWN">Breakdown</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-400">
          Showing <strong className="text-white">{filtered.length}</strong> of {vehicles.length} Fleet Trucks
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
            <tr>
              <th className="p-4">Vehicle ID</th>
              <th className="p-4">Reg Number</th>
              <th className="p-4">Assigned Driver</th>
              <th className="p-4">Fuel Level</th>
              <th className="p-4">Waste Capacity</th>
              <th className="p-4">Area Sector</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map((v) => (
              <tr key={v.id} className="hover:bg-slate-850 transition">
                <td className="p-4 font-extrabold text-white">{v.id}</td>
                <td className="p-4 font-mono text-slate-300">{v.registrationNumber}</td>
                <td className="p-4 font-bold text-teal-400">{v.driverName} ({v.driverId})</td>
                <td className="p-4 w-36">
                  <ProgressBar value={v.fuelLevel} size="sm" />
                </td>
                <td className="p-4 w-36">
                  <ProgressBar value={v.capacity} size="sm" />
                </td>
                <td className="p-4 text-slate-300">{v.currentArea}</td>
                <td className="p-4">
                  <StatusChip status={v.status} size="sm" />
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => setSelectedVehicle(v)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center gap-1.5 ml-auto"
                  >
                    <Eye size={14} /> Telemetry
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Vehicle Telemetry Details Modal */}
      <Modal isOpen={!!selectedVehicle} onClose={() => setSelectedVehicle(null)} title={`Vehicle ${selectedVehicle?.id} Diagnostics`}>
        {selectedVehicle && (
          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-extrabold text-white">{selectedVehicle.id} • {selectedVehicle.registrationNumber}</h3>
                <p className="text-slate-400">Assigned Driver: <strong>{selectedVehicle.driverName}</strong></p>
              </div>
              <StatusChip status={selectedVehicle.overallStatus} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <ProgressBar value={selectedVehicle.fuelLevel} label="Fuel / Battery Level" />
              <ProgressBar value={selectedVehicle.capacity} label="Waste Load Capacity" />
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-300">
              <div>• Engine: <strong className="text-emerald-400">{selectedVehicle.engineCondition}</strong></div>
              <div>• Tyres: <strong className="text-emerald-400">{selectedVehicle.tyreCondition}</strong></div>
              <div>• GPS Signal: <strong className="text-teal-400">{selectedVehicle.gpsStatus}</strong></div>
              <div>• Last Update: <strong>{selectedVehicle.lastUpdate}</strong></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminVehicleMonitoring;
