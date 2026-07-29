/**
 * ReportBin.jsx
 *
 * The most important page in the app — this is what opens when a user scans
 * the physical QR code stuck on a bin/location (route: /report/:locationCode).
 * Must be mobile-first and fully responsive.
 */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import LoadingSpinner from "../components/LoadingSpinner";
import { getBinsByLocation } from "../services/binService";
import { createReport } from "../services/reportService";
import { mockLocations, problemTypeOptions } from "../data/mockData";
import { formatDateTime } from "../utils/dateFormatter";

function ReportBin() {
  const { locationCode } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [locationInfo, setLocationInfo] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const [binNumber, setBinNumber] = useState("");
  const [problemType, setProblemType] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadLocation() {
      setLoading(true);
      setNotFound(false);
      setLoadError(false);

      const locationName = mockLocations[locationCode];

      if (!locationName) {
        if (isMounted) {
          setNotFound(true);
          setLoading(false);
        }
        return;
      }

      try {
        const bins = await getBinsByLocation(locationCode);

        // Derive the most recent cleaned/replaced timestamps for this location.
        const lastCleaned = bins
          .map((b) => b.lastCleaned)
          .filter(Boolean)
          .sort()
          .reverse()[0];

        const lastReplaced = bins
          .map((b) => b.lastReplaced)
          .filter(Boolean)
          .sort()
          .reverse()[0];

        if (isMounted) {
          setLocationInfo({ locationCode, locationName, lastCleaned, lastReplaced });
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setLoadError(true);
          setLoading(false);
        }
      }
    }

    loadLocation();
    return () => {
      isMounted = false;
    };
  }, [locationCode]);

  function validateForm() {
    const newErrors = {};
    if (!binNumber.trim()) {
      newErrors.binNumber = "Bin number is required.";
    }
    if (!problemType) {
      newErrors.problemType = "Problem type is required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);

    const reportData = {
      locationCode,
      locationName: locationInfo.locationName,
      binNumber: binNumber.trim(),
      problemType,
      description: description.trim(),
    };

    try {
      await createReport(reportData);
      navigate("/report-success", {
        state: {
          locationName: locationInfo.locationName,
          binNumber: reportData.binNumber,
        },
      });
    } catch (err) {
      setSubmitting(false);
      setErrors({ submit: "Something went wrong. Please try again." });
    }
  }

  return (
    <div className="public-page">
      <Header />
      <div className="public-content">
        {loading && <LoadingSpinner message="Loading bin information..." />}

        {!loading && notFound && (
          <div className="state-box error">
            <p>Unable to find this location. Please check the QR code and try again.</p>
          </div>
        )}

        {!loading && !notFound && loadError && (
          <div className="state-box error">
            <p>Unable to load bin information.</p>
          </div>
        )}

        {!loading && !notFound && !loadError && locationInfo && (
          <>
            <h2 className="text-center">Report Bin Problem</h2>

            <div className="card location-card">
              <h2>
                {locationInfo.locationName}
                <span className="location-code-pill">{locationInfo.locationCode}</span>
              </h2>
              <div className="location-meta">
                <span>
                  <strong>Last Cleaned:</strong> {formatDateTime(locationInfo.lastCleaned)}
                </span>
                <span>
                  <strong>Last Bin Replacement:</strong>{" "}
                  {formatDateTime(locationInfo.lastReplaced)}
                </span>
              </div>
            </div>

            <div className="card">
              <h3 className="report-form-title">Report Problem</h3>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="binNumber">
                    Bin Number
                  </label>
                  <input
                    id="binNumber"
                    type="text"
                    className={`form-control ${errors.binNumber ? "has-error" : ""}`}
                    placeholder="Enter bin number"
                    value={binNumber}
                    onChange={(e) => setBinNumber(e.target.value)}
                  />
                  {errors.binNumber && <div className="field-error">{errors.binNumber}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="problemType">
                    Problem Type
                  </label>
                  <select
                    id="problemType"
                    className={`form-control ${errors.problemType ? "has-error" : ""}`}
                    value={problemType}
                    onChange={(e) => setProblemType(e.target.value)}
                  >
                    <option value="">Select a problem</option>
                    {problemTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.problemType && (
                    <div className="field-error">{errors.problemType}</div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="description">
                    Description (optional)
                  </label>
                  <textarea
                    id="description"
                    className="form-control"
                    placeholder="Describe the problem briefly..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {errors.submit && <div className="field-error mb-2">{errors.submit}</div>}

                <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                  {submitting ? "Submitting..." : "Report Problem"}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ReportBin;
