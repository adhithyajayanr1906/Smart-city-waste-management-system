/**
 * ReportTable.jsx
 * Reusable table for displaying user-submitted reports.
 * `showDescription`/`showAction` let the same table be reused on the
 * Dashboard (compact) and the full Manage Reports page.
 */
import { formatDateTime } from "../utils/dateFormatter";

function ReportTable({ reports, showDescription = true, showAction = true, onMarkResolved }) {
  if (!reports || reports.length === 0) {
    return <div className="state-box">No reports found.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Bin Number</th>
            <th>Location</th>
            <th>Problem</th>
            {showDescription && <th>Description</th>}
            <th>Reported Time</th>
            <th>Status</th>
            {showAction && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td>{report.binNumber}</td>
              <td>{report.locationName}</td>
              <td>{report.problemType}</td>
              {showDescription && <td>{report.description || "—"}</td>}
              <td>{formatDateTime(report.reportedTime)}</td>
              <td>
                <span
                  className={`badge ${
                    report.status === "Resolved" ? "badge-resolved" : "badge-pending"
                  }`}
                >
                  {report.status}
                </span>
              </td>
              {showAction && (
                <td>
                  {report.status === "Pending" ? (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => onMarkResolved(report)}
                    >
                      Mark Resolved
                    </button>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReportTable;
