import React, { useState } from "react";
import { Camera, Image as ImageIcon, MapPin, CheckCircle2, AlertCircle, ArrowLeft, Send } from "lucide-react";
import { dataService } from "../../services/dataService";
import Modal from "../../components/common/Modal";

export const RaiseComplaint = ({ onBack, onComplaintSubmitted }) => {
  const categories = [
    "Overflowing Public Bin",
    "Waste Not Collected",
    "Truck Skipped Area",
    "Garbage Scattered",
    "Improper Waste Disposal",
    "Illegal Dumping",
    "Driver Related Issue",
    "Other"
  ];

  const [type, setType] = useState(categories[0]);
  const [description, setDescription] = useState("");
  const [ward, setWard] = useState("Ward 08");
  const [area, setArea] = useState("Central Market Square");
  const [evidenceImage, setEvidenceImage] = useState("https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80");
  const [imagePreview, setImagePreview] = useState(true);
  const [submittedComplaint, setSubmittedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) {
      alert("Please enter a short description of the issue.");
      return;
    }

    const created = dataService.submitComplaint({
      type,
      description,
      ward,
      area,
      evidenceImage
    });

    setSubmittedComplaint(created);
    setShowModal(true);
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
          <h2 className="text-base font-extrabold text-white">Raise Civic Complaint</h2>
          <p className="text-[11px] text-slate-400">Report waste issues & earn Eco Points upon verification</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Complaint Type */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Complaint Category</label>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setType(cat)}
                className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition ${
                  type === cat
                    ? "bg-emerald-950 border-emerald-500 text-emerald-400"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Description & Details</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue clearly (e.g. Bin B08 has been overflowing for 2 days...)"
            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>

        {/* Evidence Photo Attachment */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Evidence Photo</label>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <button
              type="button"
              onClick={() => setImagePreview(true)}
              className="py-2.5 px-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Camera size={16} className="text-emerald-400" /> Take Photo
            </button>
            <button
              type="button"
              onClick={() => setImagePreview(true)}
              className="py-2.5 px-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <ImageIcon size={16} className="text-teal-400" /> From Gallery
            </button>
          </div>

          {imagePreview && (
            <div className="relative rounded-xl overflow-hidden border border-slate-800 h-32 bg-slate-900">
              <img src={evidenceImage} alt="Evidence Preview" className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2 bg-slate-900/90 px-2 py-0.5 rounded text-[10px] font-bold text-emerald-400 border border-slate-700">
                Photo Attached
              </div>
            </div>
          )}
        </div>

        {/* Location Picker Preview */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Location</label>
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <MapPin size={16} className="text-emerald-400" />
              <span className="font-semibold">{area}, {ward}</span>
            </div>
            <div className="h-16 bg-slate-950 rounded-lg border border-slate-800/80 flex items-center justify-center text-[11px] text-slate-500">
              GPS Coordinates: 28.6139° N, 77.2090° E (Auto-tagged)
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition"
        >
          <Send size={16} /> Submit Complaint
        </button>
      </form>

      {/* Success Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          if (onComplaintSubmitted) onComplaintSubmitted();
        }}
        title="Complaint Submitted Successfully"
      >
        {submittedComplaint && (
          <div className="text-center space-y-3">
            <div className="p-4 bg-emerald-950/80 text-emerald-400 rounded-full w-16 h-16 mx-auto flex items-center justify-center border border-emerald-800">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Complaint Ticket ID</span>
              <span className="text-2xl font-extrabold text-emerald-400 tracking-wider">
                {submittedComplaint.id}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Your report for <strong>{submittedComplaint.type}</strong> has been received. City Authorities will review the photo evidence and ward telemetry.
            </p>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-left text-xs text-slate-400 space-y-1">
              <div>• Status: <strong className="text-amber-400">PENDING REVIEW</strong></div>
              <div>• Eco Points Reward: <strong>+20 Points upon Admin Verification</strong></div>
            </div>

            <button
              onClick={() => {
                setShowModal(false);
                if (onComplaintSubmitted) onComplaintSubmitted();
              }}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition"
            >
              View My Complaints
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default RaiseComplaint;
