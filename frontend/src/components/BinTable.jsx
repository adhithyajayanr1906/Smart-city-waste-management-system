/**
 * BinTable.jsx
 * Reusable table for displaying bins with admin actions
 * (Edit, Mark Cleaned, Mark Replaced, Delete).
 */
import { formatDateTime } from "../utils/dateFormatter";

function BinTable({ bins, onEdit, onMarkCleaned, onMarkReplaced, onDelete }) {
  if (!bins || bins.length === 0) {
    return <div className="state-box">No bins found.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Bin Number</th>
            <th>Location</th>
            <th>Last Cleaned</th>
            <th>Last Replaced</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bins.map((bin) => (
            <tr key={bin.id}>
              <td>{bin.binNumber}</td>
              <td>{bin.locationName}</td>
              <td>{formatDateTime(bin.lastCleaned)}</td>
              <td>{formatDateTime(bin.lastReplaced)}</td>
              <td>
                <span
                  className={`badge ${
                    bin.status === "Active" ? "badge-active" : "badge-inactive"
                  }`}
                >
                  {bin.status}
                </span>
              </td>
              <td>
                <div className="table-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => onEdit(bin)}>
                    Edit
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onMarkCleaned(bin)}
                  >
                    Mark Cleaned
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onMarkReplaced(bin)}
                  >
                    Mark Replaced
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => onDelete(bin)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BinTable;
