/**
 * AdminLogin.jsx
 * Admin login page (route: /admin/login).
 * Authentication logic lives in adminService.js, not here.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../../services/adminService";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loginError, setLoginError] = useState("");

  function validateForm() {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required.";
    if (!password.trim()) newErrors.password = "Password is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoginError("");
    if (!validateForm()) return;

    setSubmitting(true);
    const result = await loginAdmin({ username: username.trim(), password });
    setSubmitting(false);

    if (result.success) {
      navigate("/admin/dashboard");
    } else {
      setLoginError(result.message);
    }
  }

  return (
    <div className="admin-login-page">
      <div className="card admin-login-card">
        <h2>Admin Login</h2>
        <p className="login-subtitle">Smart Waste Management System</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className={`form-control ${errors.username ? "has-error" : ""}`}
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {errors.username && <div className="field-error">{errors.username}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className={`form-control ${errors.password ? "has-error" : ""}`}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>

          {loginError && <div className="field-error mb-2">{loginError}</div>}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="login-hint">
          Demo credentials — Username: <strong>admin</strong> / Password: <strong>admin123</strong>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
