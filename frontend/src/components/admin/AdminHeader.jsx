import React from "react";
import { Search, Bell, MapPin, User, Smartphone, RefreshCw } from "lucide-react";

export const AdminHeader = ({ title, subtitle, onSwitchToMobile, onSearch, searchValue }) => {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between shrink-0">
      <div>
        <h2 className="text-base font-extrabold text-white tracking-tight">{title}</h2>
        {subtitle && <p className="text-[11px] text-slate-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar */}
        {onSearch && (
          <div className="relative w-64">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search Bins, Vehicles, Drivers..."
              value={searchValue}
              onChange={(e) => onSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-1.5 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        )}

        {/* Prototype Switcher Button */}
        <button
          onClick={onSwitchToMobile}
          className="px-3 py-1.5 rounded-xl bg-emerald-950 border border-emerald-700/60 text-emerald-400 hover:bg-emerald-900 font-bold text-xs flex items-center gap-1.5 shadow transition"
        >
          <Smartphone size={14} /> Open Mobile App View
        </button>

        {/* Notifications */}
        <button className="relative p-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 hover:text-white">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
        </button>

        {/* Admin Avatar */}
        <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-extrabold text-xs shadow">
            AD
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold text-white leading-none">City Inspector</div>
            <span className="text-[10px] text-slate-400">Admin Clearance Level 5</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
