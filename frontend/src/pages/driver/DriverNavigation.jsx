import React, { useState } from "react";
import { Navigation, MapPin, CheckCircle2, XCircle, ArrowLeft, Truck, AlertTriangle } from "lucide-react";
import SimulatedMap from "../../components/mobile/SimulatedMap";
import StatusChip from "../../components/common/StatusChip";
import Modal from "../../components/common/Modal";
import { dataService } from "../../services/dataService";

export const DriverNavigation = ({ onBack, selectedBin }) => {
  const [bins] = useState(dataService.getBins());
  const [vehicles] = useState(dataService.getVehicles());
  const targetBin = selectedBin || bins.find((b) => b.id === "B08") || bins[0];

  const [navigating, setNavigating] = useState(false);
  const [showCollectModal, setShowCollectModal] = useState(false);
  const [showUnableModal, setShowUnableModal] = useState(false);
  const [unableReason, setUnableReason] = useState("Truck Full");

  const handleMarkCollected = () => {
    dataService.collectBin(targetBin.id);
    setShowCollectModal(false);
    alert(`Collection complete! Bin ${targetBin.id} reset to 5% capacity. Driver +15 pts.`);
    onBack();
  };

  const handleUnableSubmit = () => {
    alert(`Reported unable to collect Bin ${targetBin.id}. Reason: ${unableReason}`);
    setShowUnableModal(false);
    setShowCollectModal(false);
  };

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
          <h2 className="text-base font-extrabold text-white">Turn-by-Turn Bin Navigation</h2>
          <p className="text-[11px] text-slate-400">Destination: {targetBin.ward} • Bin {targetBin.id}</p>
        </div>
      </div>

      {/* Vector Simulated Map Route */}
      <SimulatedMap bins={bins} vehicles={vehicles} activeBinId={targetBin.id} showRoute={true} />

      {/* Destination Telemetry Card */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] uppercase font-extrabold text-teal-400 block">Target Bin Destination</span>
            <h3 className="text-base font-extrabold text-white">Bin {targetBin.id} ({targetBin.area})</h3>
          </div>
          <StatusChip status={targetBin.priority} size="sm" />
        </div>

        <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs text-center">
          <div>
            <span className="text-[10px] text-slate-500 block">Distance</span>
            <span className="font-extrabold text-teal-400">2.4 km</span>
          </div>
          <div className="border-x border-slate-800">
            <span className="text-[10px] text-slate-500 block">ETA</span>
            <span className="font-extrabold text-emerald-400">8 minutes</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">Fill Level</span>
            <span className="font-extrabold text-rose-400">{targetBin.fillLevel}%</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {!navigating ? (
            <button
              onClick={() => setNavigating(true)}
              className="py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-xs shadow flex items-center justify-center gap-2 transition"
            >
              <Navigation size={16} /> Start Navigation
            </button>
          ) : (
            <button
              onClick={() => setNavigating(false)}
              className="py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs shadow flex items-center justify-center gap-2 transition"
            >
              Pause Nav
            </button>
          )}

          <button
            onClick={() => setShowCollectModal(true)}
            className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow flex items-center justify-center gap-2 transition"
          >
            <CheckCircle2 size={16} /> Mark Arrived
          </button>
        </div>
      </div>

      {/* Collection Confirmation Modal */}
      <Modal isOpen={showCollectModal} onClose={() => setShowCollectModal(false)} title="Collection Confirmation">
        <div className="space-y-4 text-xs">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 space-y-1">
            <div>• Target Bin: <strong className="text-white">Bin {targetBin.id}</strong></div>
            <div>• Location: <strong>{targetBin.area} ({targetBin.ward})</strong></div>
            <div>• Current Fill Level: <strong className="text-rose-400">{targetBin.fillLevel}%</strong></div>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleMarkCollected}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow flex items-center justify-center gap-2 transition"
            >
              <CheckCircle2 size={18} /> Complete Waste Collection
            </button>

            <button
              onClick={() => setShowUnableModal(true)}
              className="w-full py-3 bg-rose-950/80 hover:bg-rose-900 text-rose-300 font-bold rounded-xl border border-rose-900/60 flex items-center justify-center gap-2 transition"
            >
              <XCircle size={18} /> Unable to Collect
            </button>
          </div>
        </div>
      </Modal>

      {/* Unable to Collect Reason Picker Modal */}
      <Modal isOpen={showUnableModal} onClose={() => setShowUnableModal(false)} title="Reason for Non-Collection">
        <div className="space-y-4 text-xs">
          <label className="block text-xs font-bold text-slate-300 mb-1">Select Exception Reason</label>
          <div className="space-y-2">
            {["Truck Full", "Vehicle Problem", "Road Blocked", "Bin Inaccessible", "Other"].map((r) => (
              <label
                key={r}
                onClick={() => setUnableReason(r)}
                className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition ${
                  unableReason === r
                    ? "bg-rose-950 border-rose-600 text-white"
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                <input
                  type="radio"
                  name="reason"
                  checked={unableReason === r}
                  onChange={() => setUnableReason(r)}
                  className="accent-rose-500"
                />
                <span className="font-semibold">{r}</span>
              </label>
            ))}
          </div>

          <button
            onClick={handleUnableSubmit}
            className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow transition"
          >
            Submit Non-Collection Alert
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default DriverNavigation;
