import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Award, LogOut, Bell, Lock, HelpCircle, Info, Edit3, CheckCircle2 } from "lucide-react";
import { dataService } from "../../services/dataService";
import Modal from "../../components/common/Modal";

export const CitizenProfile = ({ onLogout }) => {
  const [citizen, setCitizen] = useState(dataService.getCitizen());
  const [showEditModal, setShowEditModal] = useState(false);
  const [name, setName] = useState(citizen.name);
  const [ward, setWard] = useState(citizen.ward);

  const handleSaveProfile = () => {
    dataService.citizen.name = name;
    dataService.citizen.ward = ward;
    dataService.notify();
    setShowEditModal(false);
  };

  return (
    <div className="space-y-4 animate-fadeIn pb-4">
      {/* Profile Header Card */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
        <div className="relative w-20 h-20 mx-auto">
          <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white text-2xl font-extrabold shadow-xl border-2 border-emerald-400">
            AS
          </div>
          <button
            onClick={() => setShowEditModal(true)}
            className="absolute -bottom-1 -right-1 p-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-lg border border-slate-700"
          >
            <Edit3 size={14} />
          </button>
        </div>

        <div>
          <h2 className="text-lg font-extrabold text-white">{citizen.name}</h2>
          <p className="text-xs text-slate-400">{citizen.email}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">Registered Ward</span>
            <span className="font-bold text-emerald-400">{citizen.ward}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">Eco Points Balance</span>
            <span className="font-bold text-teal-400">{citizen.ecoPoints} PTS</span>
          </div>
        </div>
      </div>

      {/* Account Settings Menu */}
      <div className="space-y-2">
        <div
          onClick={() => setShowEditModal(true)}
          className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-between text-xs cursor-pointer"
        >
          <div className="flex items-center gap-3 text-slate-200">
            <User size={16} className="text-emerald-400" /> Edit Profile & Ward
          </div>
          <span className="text-slate-500">→</span>
        </div>

        <div
          onClick={() => alert("Notifications: SMS & Push alerts enabled for Truck Arrival & Complaint Verification.")}
          className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-between text-xs cursor-pointer"
        >
          <div className="flex items-center gap-3 text-slate-200">
            <Bell size={16} className="text-teal-400" /> Notification Preferences
          </div>
          <span className="text-slate-500">→</span>
        </div>

        <div
          onClick={() => alert("Change Password: Password update form placeholder.")}
          className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-between text-xs cursor-pointer"
        >
          <div className="flex items-center gap-3 text-slate-200">
            <Lock size={16} className="text-amber-400" /> Change Password
          </div>
          <span className="text-slate-500">→</span>
        </div>

        <div
          onClick={() => alert("Smart City Help Line: 1800-SMART-WASTE (Toll Free)")}
          className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-between text-xs cursor-pointer"
        >
          <div className="flex items-center gap-3 text-slate-200">
            <HelpCircle size={16} className="text-sky-400" /> Help & Municipal Helpline
          </div>
          <span className="text-slate-500">→</span>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full py-3 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 font-extrabold text-xs border border-rose-900/60 flex items-center justify-center gap-2 transition"
      >
        <LogOut size={16} /> Sign Out of Account
      </button>

      {/* Edit Profile Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Profile Details">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Ward / Area</label>
            <select
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
            >
              <option value="Ward 08">Ward 08 (Central Market)</option>
              <option value="Ward 12">Ward 12 (Metro Gate)</option>
              <option value="Ward 05">Ward 05 (Tech Park)</option>
              <option value="Ward 01">Ward 01 (Civic Center)</option>
            </select>
          </div>

          <button
            onClick={handleSaveProfile}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Save Changes
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default CitizenProfile;
