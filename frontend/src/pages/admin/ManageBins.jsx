/**
 * ManageBins.jsx
 * Route: /admin/bins
 * Lists all bins and lets the admin add, edit, mark cleaned/replaced, and delete.
 */
import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import BinTable from "../../components/BinTable";
import LoadingSpinner from "../../components/LoadingSpinner";
import ConfirmModal from "../../components/ConfirmModal";
import {
  getAllBins,
  addBin,
  updateBin,
  deleteBin,
  markBinCleaned,
  markBinReplaced,
} from "../../services/binService";
import { mockLocations } from "../../data/mockData";

const emptyBinForm = {
  binNumber: "",
  locationCode: "",
  locationName: "",
  lastReplaced: "",
  status: "Active",
};

function ManageBins() {
  const [bins, setBins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [showFormModal, setShowFormModal] = useState(false);
  const [formMode, setFormMode] = useState("add"); // "add" | "edit"
  const [formData, setFormData] = useState(emptyBinForm);
  const [formErrors, setFormErrors] = useState({});
  const [editingBinId, setEditingBinId] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    loadBins();
  }, []);

  async function loadBins() {
    setLoading(true);
    setError(false);
    try {
      const data = await getAllBins();
      setBins(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  function openAddModal() {
    setFormMode("add");
    setFormData(emptyBinForm);
    setFormErrors({});
    setEditingBinId(null);
    setShowFormModal(true);
  }

  function openEditModal(bin) {
    setFormMode("edit");
    setFormData({
      binNumber: bin.binNumber,
      locationCode: bin.locationCode,
      locationName: bin.locationName,
      lastReplaced: bin.lastReplaced ? bin.lastReplaced.slice(0, 10) : "",
      status: bin.status,
    });
    setFormErrors({});
    setEditingBinId(bin.id);
    setShowFormModal(true);
  }

  function validateForm() {
    const errors = {};
    if (!formData.binNumber.trim()) errors.binNumber = "Bin number is required.";
    if (!formData.locationCode) errors.locationCode = "Location is required.";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleLocationChange(code) {
    setFormData((prev) => ({
      ...prev,
      locationCode: code,
      locationName: mockLocations[code] || "",
    }));
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    if (formMode === "add") {
      await addBin({
        binNumber: formData.binNumber.trim(),
        locationCode: formData.locationCode,
        locationName: formData.locationName,
        lastReplaced: formData.lastReplaced || null,
        status: formData.status,
      });
    } else {
      await updateBin(editingBinId, {
        binNumber: formData.binNumber.trim(),
        locationCode: formData.locationCode,
        locationName: formData.locationName,
        status: formData.status,
      });
    }

    setShowFormModal(false);
    loadBins();
  }

  async function handleMarkCleaned(bin) {
    await markBinCleaned(bin.id);
    loadBins();
  }

  async function handleMarkReplaced(bin) {
    await markBinReplaced(bin.id);
    loadBins();
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    await deleteBin(deleteTarget.id);
    setDeleteTarget(null);
    loadBins();
  }

  return (
    <AdminLayout title="Manage Bins">
      <div className="flex-between mb-3">
        <div />
        <button className="btn btn-primary" onClick={openAddModal}>
          + Add Bin
        </button>
      </div>

      {loading && <LoadingSpinner message="Loading bins..." />}
      {!loading && error && <div className="state-box error">Unable to load bins.</div>}

      {!loading && !error && (
        <BinTable
          bins={bins}
          onEdit={openEditModal}
          onMarkCleaned={handleMarkCleaned}
          onMarkReplaced={handleMarkReplaced}
          onDelete={setDeleteTarget}
        />
      )}

      {showFormModal && (
        <div className="modal-overlay" onClick={() => setShowFormModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">{formMode === "add" ? "Add Bin" : "Edit Bin"}</h3>

            <form onSubmit={handleFormSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Bin Number</label>
                <input
                  type="text"
                  className={`form-control ${formErrors.binNumber ? "has-error" : ""}`}
                  value={formData.binNumber}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, binNumber: e.target.value }))
                  }
                  placeholder="e.g. 15"
                />
                {formErrors.binNumber && (
                  <div className="field-error">{formErrors.binNumber}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Location</label>
                <select
                  className={`form-control ${formErrors.locationCode ? "has-error" : ""}`}
                  value={formData.locationCode}
                  onChange={(e) => handleLocationChange(e.target.value)}
                >
                  <option value="">Select location</option>
                  {Object.entries(mockLocations).map(([code, name]) => (
                    <option key={code} value={code}>
                      {name} ({code})
                    </option>
                  ))}
                </select>
                {formErrors.locationCode && (
                  <div className="field-error">{formErrors.locationCode}</div>
                )}
              </div>

              {formMode === "add" && (
                <div className="form-group">
                  <label className="form-label">Last Replaced Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.lastReplaced}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, lastReplaced: e.target.value }))
                    }
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-control"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, status: e.target.value }))
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowFormModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {formMode === "add" ? "Add Bin" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Bin"
          message={`Are you sure you want to delete bin ${deleteTarget.binNumber} at ${deleteTarget.locationName}? This action cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </AdminLayout>
  );
}

export default ManageBins;
