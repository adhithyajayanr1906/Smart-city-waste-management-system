/**
 * ManageReports.jsx
 * Route: /admin/reports
 * Lists all submitted reports with filtering (All / Pending / Resolved)
 * and lets the admin mark pending reports as resolved.
 */
import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import ReportTable from "../../components/ReportTable";
import LoadingSpinner from "../../components/LoadingSpinner";
import { getAllReports, updateReportStatus } from "../../services/reportService";

const FILTERS = ["All", "Pending", "Resolved"];

function ManageReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    setLoading(true);
    setError(false);
    try {
      const data = await getAllReports();
      setReports(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleMarkResolved(report) {
    await updateReportStatus(report.id, "Resolved");
    loadReports();
  }

  const filteredReports =
    activeFilter === "All" ? reports : reports.filter((r) => r.status === activeFilter);

  return (
    <AdminLayout title="Manage Reports">
      <div className="filter-tabs">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            className={`filter-tab ${activeFilter === filter ? "active" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {loading && <LoadingSpinner message="Loading reports..." />}
      {!loading && error && <div className="state-box error">Unable to load reports.</div>}

      {!loading && !error && (
        <ReportTable reports={filteredReports} onMarkResolved={handleMarkResolved} />
      )}
    </AdminLayout>
  );
}

export default ManageReports;
