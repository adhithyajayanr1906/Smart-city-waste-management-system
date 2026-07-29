/**
 * Home.jsx
 * Simple landing page. Public users normally arrive via QR code directly
 * on /report/:locationCode, so this page is intentionally minimal.
 */
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="public-page">
      <Header />
      <div className="public-content">
        <div className="home-hero">
          <h1>Smart Waste Management System</h1>
          <p className="subtitle">
            QR-Based Waste Bin Monitoring and Complaint Management for College Campus
          </p>

          <div className="home-actions">
            <button className="btn btn-primary" onClick={() => navigate("/admin/login")}>
              Admin Login
            </button>
          </div>

          <p className="home-instruction">
            Scan the QR code placed near a waste-bin location to report a problem.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
