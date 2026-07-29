import React from "react";
import {
  LayoutDashboard,
  MapPin,
  Trash2,
  Truck,
  Users,
  AlertCircle,
  Award,
  Trophy,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck,
  Building2
} from "lucide-react";

export const AdminSidebar = ({ activeTab, onSelectTab, onLogout }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "live-map", label: "Live City Map", icon: MapPin },
    { id: "bins", label: "Bin Monitoring", icon: Trash2 },
    { id: "vehicles", label: "Fleet Vehicles", icon: Truck },
    { id: "drivers", label: "Driver Roster", icon: Users },
    { id: "complaints", label: "Complaints Queue", icon: AlertCircle },
    { id: "citizen-rewards", label: "Citizen Rewards", icon: Award },
    { id: "driver-rewards", label: "Driver Rewards", icon: Trophy },
    { id: "analytics", label: "City Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800 flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-xl text-white shadow-md">
            <Building2 size={22} />
          </div>
          <div>
            <h1 className="font-extrabold text-sm text-white tracking-tight leading-none">Smart City Command</h1>
            <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">
              Urban Operations Center
            </span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-xs transition ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/40"
                    : "text-slate-400 hover:text-white hover:bg-slate-850"
                }`}
              >
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Logout Footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 mb-3 flex items-center gap-2">
          <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
          <div className="text-[10px] text-slate-400 leading-tight">
            Logged in as <strong className="text-white block">Super Admin (CMD-01)</strong>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-rose-950 hover:text-rose-300 text-slate-300 font-bold text-xs border border-slate-700 flex items-center justify-center gap-2 transition"
        >
          <LogOut size={16} /> Sign Out Admin
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
