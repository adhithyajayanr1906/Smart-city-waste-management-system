import React, { useState, useEffect } from "react";
import { Truck, Trash2, MapPin, Navigation, Info, AlertTriangle, CheckCircle2 } from "lucide-react";
import StatusChip from "../common/StatusChip";

export const SimulatedMap = ({
  bins = [],
  vehicles = [],
  activeBinId,
  onSelectBin,
  onSelectVehicle,
  showRoute = true,
  userLocation = { name: "Citizen Location (Ward 08)", x: 260, y: 190 }
}) => {
  const [selectedPin, setSelectedPin] = useState(null);
  const [truckPos, setTruckPos] = useState({ x: 120, y: 140 });

  // Simulate subtle truck movement along route
  useEffect(() => {
    const interval = setInterval(() => {
      setTruckPos((prev) => {
        const targetX = 250;
        const targetY = 180;
        const dx = (targetX - prev.x) * 0.05;
        const dy = (targetY - prev.y) * 0.05;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
          return { x: 120, y: 140 }; // Reset loop for continuous demo
        }
        return { x: prev.x + dx, y: prev.y + dy };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Preset node coordinates for bins in our SVG map
  const binCoords = {
    B08: { x: 280, y: 180, name: "Central Market Sq" },
    B14: { x: 420, y: 110, name: "Metro Gate 2" },
    B03: { x: 160, y: 260, name: "Tech Park Block C" },
    B22: { x: 310, y: 240, name: "Sunset Blvd" },
    B19: { x: 450, y: 220, name: "City Hospital" },
    B05: { x: 110, y: 90, name: "Civic Center South" },
    B11: { x: 490, y: 150, name: "Riverside Promenade" },
    B30: { x: 220, y: 80, name: "High Street Plaza" }
  };

  return (
    <div className="relative w-full h-[420px] bg-slate-900 rounded-2xl overflow-hidden shadow-inner border border-slate-800 flex flex-col justify-between">
      {/* Top Map Controls Overlay */}
      <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-center pointer-events-none">
        <div className="bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/60 text-xs font-semibold text-emerald-400 flex items-center gap-1.5 shadow-md pointer-events-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
          Smart City GIS Telemetry (Ward 08 & 12)
        </div>
        <div className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700/60 text-[10px] font-mono text-slate-300 pointer-events-auto">
          GPS: LIVE SIMULATION
        </div>
      </div>

      {/* SVG Vector Map Canvas */}
      <svg className="w-full h-full text-slate-700" viewBox="0 0 600 350" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
          <radialGradient id="pulseRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Map Background Grid */}
        <rect width="100%" height="100%" fill="#0b1329" />
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* River & Parks */}
        <path d="M 520 0 C 500 100, 540 200, 510 350 L 600 350 L 600 0 Z" fill="#032b45" opacity="0.6" />
        <rect x="70" y="50" width="90" height="70" rx="12" fill="#04382c" opacity="0.4" />
        <text x="85" y="90" fill="#10b981" fontSize="10" fontWeight="bold" opacity="0.5">CITY PARK</text>

        {/* Road Network Lines */}
        <g stroke="#1e293b" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M 50 140 L 550 140" />
          <path d="M 280 20 L 280 330" />
          <path d="M 120 280 L 450 110" />
          <path d="M 420 30 L 420 320" />
        </g>
        <g stroke="#334155" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M 50 140 L 550 140" />
          <path d="M 280 20 L 280 330" />
          <path d="M 120 280 L 450 110" />
          <path d="M 420 30 L 420 320" />
        </g>

        {/* Animated Dispatch Route Line */}
        {showRoute && (
          <g stroke="#10b981" strokeWidth="4" strokeDasharray="6 6" fill="none">
            <path d={`M ${truckPos.x} ${truckPos.y} Q 200 150 ${binCoords.B08.x} ${binCoords.B08.y}`} className="animate-pulse" />
          </g>
        )}

        {/* Citizen Location Marker */}
        {userLocation && (
          <g transform={`translate(${userLocation.x}, ${userLocation.y})`}>
            <circle r="12" fill="#0284c7" opacity="0.3" className="animate-ping" />
            <circle r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
            <text x="12" y="4" fill="#38bdf8" fontSize="10" fontWeight="bold">You (Ward 08)</text>
          </g>
        )}

        {/* Waste Bin Markers */}
        {bins.map((bin) => {
          const pos = binCoords[bin.id] || { x: 200, y: 200 };
          const isCritical = bin.fillLevel >= 90;
          const isHigh = bin.fillLevel >= 75 && bin.fillLevel < 90;
          const color = isCritical ? "#ef4444" : isHigh ? "#f59e0b" : "#10b981";
          const isSelected = selectedPin?.id === bin.id || activeBinId === bin.id;

          return (
            <g
              key={bin.id}
              transform={`translate(${pos.x}, ${pos.y})`}
              className="cursor-pointer transition-transform hover:scale-125"
              onClick={() => {
                setSelectedPin({ type: "bin", data: bin, pos });
                if (onSelectBin) onSelectBin(bin);
              }}
            >
              {isCritical && <circle r="18" fill="url(#pulseRed)" className="animate-ping" />}
              <circle
                r={isSelected ? "11" : "8"}
                fill={color}
                stroke="#ffffff"
                strokeWidth={isSelected ? "3" : "1.5"}
              />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="8"
                fontWeight="bold"
              >
                {bin.fillLevel}%
              </text>
              <text x="12" y="-10" fill="#94a3b8" fontSize="9" fontWeight="medium">
                {bin.id}
              </text>
            </g>
          );
        })}

        {/* Truck Marker (T05 / T01) */}
        <g
          transform={`translate(${truckPos.x}, ${truckPos.y})`}
          className="cursor-pointer"
          onClick={() => {
            const t = vehicles.find((v) => v.id === "T05") || vehicles[0];
            setSelectedPin({ type: "vehicle", data: t, pos: truckPos });
            if (onSelectVehicle) onSelectVehicle(t);
          }}
        >
          <circle r="14" fill="#10b981" opacity="0.3" className="animate-pulse" />
          <rect x="-10" y="-10" width="20" height="20" rx="6" fill="#059669" stroke="#ffffff" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">T05</text>
          <text x="14" y="3" fill="#34d399" fontSize="10" fontWeight="bold">Truck T05 (12 min ETA)</text>
        </g>
      </svg>

      {/* Interactive Popup Card Overlay when pin clicked */}
      {selectedPin && (
        <div className="absolute bottom-3 left-3 right-3 z-20 bg-slate-900/95 backdrop-blur-md p-3.5 rounded-xl border border-slate-700 shadow-2xl text-white animate-fadeIn">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-emerald-400">
                  {selectedPin.type === "bin" ? `Smart Bin ${selectedPin.data.id}` : `Waste Vehicle ${selectedPin.data.id}`}
                </span>
                <StatusChip status={selectedPin.data.priority || selectedPin.data.status} size="sm" />
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {selectedPin.data.area || selectedPin.data.currentArea} ({selectedPin.data.ward || "Ward 08"})
              </p>
            </div>
            <button
              onClick={() => setSelectedPin(null)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1 bg-slate-800 rounded-lg"
            >
              ✕
            </button>
          </div>

          {selectedPin.type === "bin" ? (
            <div className="grid grid-cols-3 gap-2 text-xs bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <div>
                <span className="text-[10px] text-slate-400 block">Fill Level</span>
                <span className="font-bold text-amber-400">{selectedPin.data.fillLevel}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Pred. Full</span>
                <span className="font-bold text-rose-400">{selectedPin.data.predictedFullTime}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Capacity</span>
                <span className="font-bold text-teal-300">{selectedPin.data.capacityLiters}L</span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 text-xs bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <div>
                <span className="text-[10px] text-slate-400 block">Driver</span>
                <span className="font-bold text-slate-200">{selectedPin.data.driverName || "D108"}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Waste Cap.</span>
                <span className="font-bold text-emerald-400">{selectedPin.data.capacity}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Fuel Level</span>
                <span className="font-bold text-teal-400">{selectedPin.data.fuelLevel}%</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Map Footer Legend */}
      <div className="bg-slate-950/80 backdrop-blur-md px-4 py-2 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-800">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Normal Bin
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> High (&gt;75%)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Critical (&gt;90%)
          </span>
        </div>
        <span className="flex items-center gap-1 text-emerald-400 font-semibold">
          <Truck size={12} /> Truck T05 Live
        </span>
      </div>
    </div>
  );
};

export default SimulatedMap;
