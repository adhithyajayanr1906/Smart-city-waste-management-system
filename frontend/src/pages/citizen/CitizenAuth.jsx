import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail, Phone, User, MapPin, ArrowRight, ShieldCheck } from "lucide-react";

export const CitizenAuth = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    emailOrPhone: "aanya.sharma@example.com",
    password: "password123",
    fullName: "",
    city: "Smart City One",
    ward: "Ward 08",
    agreeTerms: true
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (isRegister) {
      if (!formData.fullName) newErrors.fullName = "Full name is required";
      if (!formData.emailOrPhone) newErrors.emailOrPhone = "Email or phone is required";
      if (!formData.password) newErrors.password = "Password is required";
      if (!formData.agreeTerms) newErrors.agreeTerms = "You must agree to the Terms";
    } else {
      if (!formData.emailOrPhone) newErrors.emailOrPhone = "Please enter Email or Phone";
      if (!formData.password) newErrors.password = "Please enter Password";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Mock Login Success
    onLoginSuccess();
  };

  return (
    <div className="min-h-full flex flex-col justify-center p-4 animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex p-3 bg-emerald-950/80 border border-emerald-800 text-emerald-400 rounded-2xl mb-3">
          <User size={28} />
        </div>
        <h2 className="text-xl font-extrabold text-white">
          {isRegister ? "Create Citizen Account" : "Citizen Login"}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isRegister ? "Join the smart waste collection network" : "Access your municipal dashboard & rewards"}
        </p>
      </div>

      {/* Auth Toggle Tabs */}
      <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 mb-6">
        <button
          type="button"
          onClick={() => { setIsRegister(false); setErrors({}); }}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
            !isRegister ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-white"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => { setIsRegister(true); setErrors({}); }}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
            isRegister ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-white"
          }`}
        >
          Register
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3 text-slate-500" />
              <input
                type="text"
                placeholder="Aanya Sharma"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl py-2.5 stroke-none pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            {errors.fullName && <p className="text-[10px] text-rose-400 mt-1">{errors.fullName}</p>}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Email / Mobile Number</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="aanya.sharma@example.com"
              value={formData.emailOrPhone}
              onChange={(e) => setFormData({ ...formData, emailOrPhone: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
          {errors.emailOrPhone && <p className="text-[10px] text-rose-400 mt-1">{errors.emailOrPhone}</p>}
        </div>

        {isRegister && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">City</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Ward / Area</label>
              <select
                value={formData.ward}
                onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
              >
                <option value="Ward 08">Ward 08 (Central)</option>
                <option value="Ward 12">Ward 12 (Metro)</option>
                <option value="Ward 05">Ward 05 (Tech Park)</option>
                <option value="Ward 01">Ward 01 (Civic Center)</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-3 text-slate-500" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl py-2.5 pl-10 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-300"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-[10px] text-rose-400 mt-1">{errors.password}</p>}
        </div>

        {!isRegister ? (
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded accent-emerald-600" />
              Remember me
            </label>
            <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-emerald-400 hover:underline font-medium">
              Forgot password?
            </a>
          </div>
        ) : (
          <div className="flex items-start gap-2 pt-1">
            <input
              type="checkbox"
              id="terms"
              checked={formData.agreeTerms}
              onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
              className="mt-0.5 rounded accent-emerald-600"
            />
            <label htmlFor="terms" className="text-[11px] text-slate-400 leading-tight">
              I agree to the Municipal Waste Management Privacy Policy and Terms of Service.
            </label>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition mt-4"
        >
          {isRegister ? "Register Account" : "Sign In to Dashboard"} <ArrowRight size={16} />
        </button>
      </form>

      {/* Mock Note */}
      <div className="mt-6 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
        <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
          <ShieldCheck size={12} className="text-emerald-400" /> Frontend Mock Mode Active • Click Sign In with prefilled credentials
        </p>
      </div>
    </div>
  );
};

export default CitizenAuth;
