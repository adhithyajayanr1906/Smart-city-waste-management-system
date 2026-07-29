/**
 * ReportSuccess.jsx
 * Shown after a public user successfully submits a bin problem report.
 */
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";

function ReportSuccess() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // If a user lands here directly (no state), send them home instead of
  // showing a broken/empty success page.
  if (!state) {
    return (
      <div className="public-page">
        <Header />
        <div className="public-content">
          <div className="state-box">
            <p>No report information found.</p>
            <button className="btn btn-primary mt-2" onClick={() => navigate("/")}>
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="public-page">
      <Header />
      <div className="public-content">
        <div className="card success-box">
          <div className="success-icon" aria-hidden="true">
            ✓
          </div>
          <h2>Report Submitted Successfully</h2>
          <p className="text-muted">Thank you for reporting the waste-bin issue.</p>

          <div className="success-details">
            <div>
              <strong>Location:</strong> {state.locationName}
            </div>
            <div>
              <strong>Bin Number:</strong> {state.binNumber}
            </div>
          </div>

          <p className="text-muted">The maintenance team will review the reported issue.</p>
        </div>
      </div>
    </div>
  );
}

export default ReportSuccess;
