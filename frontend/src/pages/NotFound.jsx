/**
 * NotFound.jsx
 * Simple 404 page for invalid routes.
 */
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="public-page">
      <Header />
      <div className="public-content">
        <div className="notfound-box">
          <div className="code-404">404</div>
          <h2>Page Not Found</h2>
          <p className="text-muted">The page you are looking for does not exist.</p>
          <button className="btn btn-primary mt-2" onClick={() => navigate("/")}>
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
