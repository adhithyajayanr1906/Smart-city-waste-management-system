/**
 * AdminSidebar.jsx
 * Reusable sidebar navigation for all admin pages.
 * On mobile it becomes a collapsible off-canvas menu controlled by `isOpen`.
 */
import { NavLink, useNavigate } from "react-router-dom";
import { logoutAdmin } from "../services/adminService";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/admin/dashboard", icon: "📊" },
  { label: "Manage Bins", path: "/admin/bins", icon: "🗑️" },
  { label: "Reports", path: "/admin/reports", icon: "📋" },
];

function AdminSidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  return (
    <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-brand">
        <span role="img" aria-label="leaf">🌿</span>
        Smart Waste
      </div>

      <nav>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
            onClick={onClose}
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-logout">
        <button className="btn btn-secondary btn-block" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
