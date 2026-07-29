import React, { useState, useEffect } from "react";
import { AlertCircle, Filter, Search, Eye, CheckCircle2, XCircle, Award, Clock } from "lucide-react";
import StatusChip from "../../components/common/StatusChip";
import Modal from "../../components/common/Modal";
import { dataService } from "../../services/dataService";

export const AdminComplaintManagement = () => {
  const [complaints, setComplaints] = useState(dataService.getComplaints());
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  useEffect(() => {
    return dataService.subscribe(() => {
      setComplaints(dataService.getComplaints());
    });
  }, []);

  const filtered = complaints.filter((c) => {
    if (filterStatus !== "ALL" && c.status.toUpperCase() !== filterStatus) return false;
    if (
      search &&
      !c.id.toLowerCase().includes(search.toLowerCase()) &&
      !c.citizenName.toLowerCase().includes(search.toLowerCase()) &&
      !c.area.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const handleUpdateStatus = (status) => {
    if (!selectedComplaint) return;
    dataService.updateComplaintStatus(selectedComplaint.id, status);
    if (status === "VERIFIED") {
      alert(`Complaint ${selectedComplaint.id} verified successfully!\nCitizen ${selectedComplaint.citizenName} has been awarded +20 Eco Points.`);
    } else {
      alert(`Complaint status updated to ${status}.`);
    }
    setSelectedComplaint(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Controls Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search ID, Citizen, Area..."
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
              <option value="PENDING">Pending</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="VERIFIED">Verified</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-400">
          Showing <strong className="text-white">{filtered.length}</strong> of {complaints.length} Filed Tickets
        </div>
      </div>

      {/* Complaints Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
            <tr>
              <th className="p-4">Ticket ID</th>
              <th className="p-4">Citizen</th>
              <th className="p-4">Category</th>
              <th className="p-4">Ward / Area</th>
              <th className="p-4">Date & Time</th>
              <th className="p-4">Status</th>
              <th className="p-4">Reward</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-slate-850 transition">
                <td className="p-4 font-extrabold text-emerald-400">{c.id}</td>
                <td className="p-4 font-bold text-slate-200">{c.citizenName}</td>
                <td className="p-4 text-white font-semibold">{c.type}</td>
                <td className="p-4 text-slate-300">{c.ward} • {c.area}</td>
                <td className="p-4 text-slate-400">{c.date} {c.time}</td>
                <td className="p-4">
                  <StatusChip status={c.status} size="sm" />
                </td>
                <td className="p-4">
                  {c.rewardPoints > 0 ? (
                    <span className="text-emerald-400 font-bold">+{c.rewardPoints} PTS</span>
                  ) : (
                    <span className="text-slate-500">0 PTS</span>
                  )}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => setSelectedComplaint(c)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow flex items-center gap-1.5 ml-auto"
                  >
                    <Eye size={14} /> Review & Action
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review & Action Modal */}
      <Modal isOpen={!!selectedComplaint} onClose={() => setSelectedComplaint(null)} title={`Review Complaint ${selectedComplaint?.id}`}>
        {selectedComplaint && (
          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-extrabold text-white">{selectedComplaint.type}</h3>
                <p className="text-slate-400">Filed by <strong>{selectedComplaint.citizenName}</strong> on {selectedComplaint.date}</p>
              </div>
              <StatusChip status={selectedComplaint.status} />
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300">
              <span className="text-[10px] text-slate-500 block uppercase font-bold mb-1">Description</span>
              "{selectedComplaint.description}"
            </div>

            {selectedComplaint.evidenceImage && (
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold mb-1">Attached Photo Evidence</span>
                <div className="rounded-xl overflow-hidden border border-slate-800 h-40 bg-slate-950">
                  <img src={selectedComplaint.evidenceImage} alt="Evidence" className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Inspector Workflow Actions</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleUpdateStatus("VERIFIED")}
                  className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl shadow flex items-center justify-center gap-1.5 transition"
                >
                  <CheckCircle2 size={16} /> Verify Complaint (+20 PTS)
                </button>
                <button
                  onClick={() => handleUpdateStatus("RESOLVED")}
                  className="py-2.5 px-3 bg-teal-600 hover:bg-teal-500 text-white font-extrabold rounded-xl shadow flex items-center justify-center gap-1.5 transition"
                >
                  Mark Resolved
                </button>
              </div>
              <button
                onClick={() => handleUpdateStatus("REJECTED")}
                className="w-full py-2 bg-rose-950 hover:bg-rose-900 text-rose-300 font-bold rounded-xl border border-rose-800 transition"
              >
                Reject Invalid Report
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminComplaintManagement;
