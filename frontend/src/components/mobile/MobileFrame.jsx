import React from "react";
import {
  Home,
  MapPin,
  AlertCircle,
  Award,
  User,
  Truck,
  ListOrdered,
  Navigation,
  Wrench,
  ShieldCheck,
  Smartphone,
  Monitor
} from "lucide-react";

export const MobileFrame = ({
  children,
  role = "citizen", // 'citizen' | 'driver'
  activeTab = "home",
  onTabChange,
  activeRoleView,
  onSwitchRoleView
}) => {
  const citizenTabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "map", label: "Track", icon: MapPin },
    { id: "report", label: "Report", icon: AlertCircle },
    { id: "rewards", label: "Rewards", icon: Award },
    { id: "profile", label: "Profile", icon: User }
  ];

  const driverTabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "priority", label: "Priority", icon: ListOrdered },
    { id: "route", label: "Route", icon: Navigation },
    { id: "vehicle", label: "Vehicle", icon: Wrench },
    { id: "profile", label: "Profile", icon: User }
  ];

  const tabs = role === "driver" ? driverTabs : citizenTabs;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-start p-2 sm:p-6 font-sans">
      {/* Prototype Navigation Top Bar */}
      <div className="w-full max-w-4xl bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-2xl mb-4 flex flex-wrap items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-600 rounded-xl text-white">
            <Smartphone size={18} />
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-white leading-none">Smart City Waste Management</h1>
            <span className="text-[11px] text-emerald-400 font-medium">
              Frontend Prototype • {role === "driver" ? "Driver App" : "Citizen App"}
            </span>
          </div>
        </div>

        {/* View Switcher Controls */}
        <div className="flex items-center gap-1.5 bg-slate-850 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => onSwitchRoleView("citizen")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
              activeRoleView === "citizen" ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <User size={14} /> Citizen Mobile
          </button>

          <button
            onClick={() => onSwitchRoleView("driver")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
              activeRoleView === "driver" ? "bg-teal-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Truck size={14} /> Driver Mobile
          </button>

          <button
            onClick={() => onSwitchRoleView("admin")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
              activeRoleView === "admin" ? "bg-slate-700 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Monitor size={14} /> Admin Web
          </button>

          <button
            onClick={() => onSwitchRoleView("roles")}
            className="px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-white transition text-[11px]"
          >
            Switch Role
          </button>
        </div>
      </div>

      {/* Phone Frame Device Container */}
      <div className="w-full max-w-[430px] h-[860px] bg-slate-900 rounded-[40px] border-[10px] border-slate-800 shadow-2xl overflow-hidden flex flex-col relative ring-1 ring-slate-700/50">
        {/* Status Bar */}
        <div className="h-7 bg-slate-900 text-slate-400 px-6 flex items-center justify-between text-xs font-semibold select-none border-b border-slate-800/50">
          <span>10:15</span>
          <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
          </div>
          <div className="flex items-center gap-1 text-[10px]">
            <span>5G</span>
            <span>98%</span>
          </div>
        </div>

        {/* Scrollable View Content */}
        <div className="flex-1 overflow-y-auto bg-slate-950 text-slate-100 p-4 scrollbar-thin scrollbar-thumb-slate-800">
          {children}
        </div>

        {/* Mobile Bottom Navigation Bar */}
        {onTabChange && (
          <div className="h-16 bg-slate-900/95 backdrop-blur-md border-t border-slate-800/80 px-3 flex items-center justify-around z-30">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
                    isActive ? (role === "driver" ? "text-teal-400" : "text-emerald-400") : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                  <span className="text-[10px] font-semibold mt-0.5">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileFrame;
