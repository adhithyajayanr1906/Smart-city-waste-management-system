import React, { useState, useEffect } from "react";
import { Gauge, Wrench, AlertTriangle, ShieldCheck, ArrowLeft, Fuel, Truck, Radio } from "lucide-react";
import ProgressBar from "../../components/common/ProgressBar";
import StatusChip from "../../components/common/StatusChip";
import Modal from "../../components/common/Modal";
import { dataService } from "../../services/dataService";

export const VehicleStatus = ({ onBack }) => {
  const [vehicle, setVehicle] = useState(dataService.getVehicleById("T01"));
  const [showReportModal, setShowReportModal] = useState(false);

  const [issueType, setIssueType] = useState("Engine Problem");
  const [description, setDescription] = useState("");

  useEffect(() => {
    return dataService.subscribe(() => {
      setVehicle(dataService.getVehicleById("T01"));
    });
  }, []);

  const handleReportProblem = (e) => {
    e.preventDefault();
    dataService.reportVehicleProblem(vehicle.id, issueType, description || "Reported via Driver Terminal");
    setShowReportModal(false);
    alert(`Vehicle issue reported to City Fleet Command! Status updated to BREAKDOWN.`);
  };

  const getCapacityState = (cap) => {
    if (cap >= 100) return { label: "FULL (Disposal Needed)", color: "CRITICAL" };
    if (cap >= 90) return { label: "Almost Full (90-99%)", color: "CRITICAL" };
    if (cap >= 71) return { label: "Moderate (71-89%)", color: "WARNING" };
    return { label: "Normal (0-70%)", color: "NORMAL" };
  };

  const capState = getCapacityState(vehicle.capacity);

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
          <h2 className="text-base font-extrabold text-white">Vehicle Diagnostics & Health</h2>
          <p className="text-[11px] text-slate-400">Truck T01 • {vehicle.registrationNumber}</p>
        </div>
      </div>

      {/* Truck Full Warning Banner */}
      {vehicle.capacity >= 100 && (
        <div className="p-3.5 rounded-2xl bg-rose-950 border border-rose-600 text-rose-200 space-y-1 shadow-lg">
          <h4 className="font-extrabold text-white flex items-center gap-2">
            <AlertTriangle size={16} className="text-rose-400" /> Truck Capacity 100% FULL
          </h4>
          <p className="text-[11px] text-rose-300 leading-relaxed">
            Further collection is unavailable. Proceed to the designated disposal facility immediately.
          </p>
        </div>
      )}

      {/* Diagnostic Gauges Card */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-lg">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-teal-950 text-teal-400 rounded-xl border border-teal-800">
              <Truck size={20} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Truck T01</h3>
              <p className="text-[11px] text-slate-400">EV Waste Compactor</p>
            </div>
          </div>
          <StatusChip status={vehicle.overallStatus} size="sm" />
        </div>

        {/* Capacity Visual States Bar */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-300">Waste Capacity Load</span>
            <span className="text-teal-400 font-bold">{vehicle.capacity}%</span>
          </div>
          <ProgressBar value={vehicle.capacity} size="lg" showValue={false} />
          <div className="flex justify-between items-center text-[10px] pt-1">
            <span className="text-slate-500">State: <strong className="text-white">{capState.label}</strong></span>
            <StatusChip status={capState.color} size="sm" />
          </div>
        </div>

        {/* Fuel & Subsystem Telemetry */}
        <div className="space-y-3">
          <ProgressBar value={vehicle.fuelLevel} label="Battery / Fuel Level (72%)" />

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Engine Condition</span>
              <span className="font-bold text-emerald-400">{vehicle.engineCondition}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Tyres Condition</span>
              <span className="font-bold text-emerald-400">{vehicle.tyreCondition}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 block">GPS Telemetry</span>
              <span className="font-bold text-teal-400">{vehicle.gpsStatus}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Current Area</span>
              <span className="font-bold text-slate-200">Ward 08</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowReportModal(true)}
          className="w-full py-3 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 font-extrabold text-xs border border-rose-900/60 flex items-center justify-center gap-2 transition"
        >
          <Wrench size={16} /> Report Vehicle Problem
        </button>
      </div>

      {/* Report Problem Modal */}
      <Modal isOpen={showReportModal} onClose={() => setShowReportModal(false)} title="Report Vehicle Breakdown/Issue">
        <form onSubmit={handleReportProblem} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Issue Category</label>
            <select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
            >
              <option value="Low Fuel">Low Fuel / Battery Low</option>
              <option value="Engine Problem">Engine / Hydraulic Fault</option>
              <option value="Tyre Problem">Tyre Flat / Damage</option>
              <option value="Breakdown">Complete Vehicle Breakdown</option>
              <option value="GPS Problem">GPS / Telemetry Offline</option>
              <option value="Other">Other Maintenance Issue</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe symptoms or breakdown location..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white placeholder-slate-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow transition"
          >
            Send Maintenance Report
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default VehicleStatus;
